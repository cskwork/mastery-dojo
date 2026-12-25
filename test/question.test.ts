import { describe, expect, it } from "vitest";
import { ANSWER_IS_RIGHT } from "@/data/curriculumFactory";
import { learningDomains } from "@/data/dojoDomain";
import type { Language } from "@/lib/i18n";
import { localizeDomain } from "@/lib/localize";
import { BLANK, answerShape, conceal, pairParts, presentDrill } from "@/lib/question";
import { evaluateAnswer, typedMiss } from "@/lib/training";

const languages: Language[] = ["ko", "en"];

// Checks for a term without using conceal(): compares runs of words with spaces, hyphens, and
// a plural ending removed. "entity" is found in "Entities", "큐" in "큐는", "top n" in "Top-N".
function namesTerm(text: string, term: string): boolean {
  const words = (value: string) => value.toLowerCase().match(/[a-z0-9]+|[가-힣]+/g) ?? [];
  const singular = (word: string) => word.replace(/ies$/, "y").replace(/(?<=[a-z]{2}[^su])s$/, "");
  const wanted = words(term).map(singular).join("");
  const found = words(text);
  return found.some((_, start) =>
    [1, 2, 3, 4, 5].some((length) => {
      const run = found.slice(start, start + length).map(singular).join("");
      return run === wanted || (/^[가-힣]+$/.test(wanted) && run.startsWith(wanted));
    })
  );
}

describe("question fairness", () => {
  it("puts the right option in every position about equally often", () => {
    const positions = [0, 0, 0, 0];
    for (const domain of learningDomains) {
      for (const drill of domain.drills) {
        if (drill.mode === "input") continue;
        const { options } = presentDrill(drill, "fairness");
        positions[options.findIndex((option) => option.value === drill.answer)] += 1;
      }
    }

    const total = positions.reduce((sum, count) => sum + count, 0);
    for (const count of positions) {
      expect(count / total).toBeGreaterThan(0.2);
      expect(count / total).toBeLessThan(0.3);
    }
  });

  it("offers four different options with four different labels and one right answer", () => {
    for (const lang of languages) {
      for (const source of learningDomains) {
        for (const drill of localizeDomain(source, lang).drills) {
          if (drill.mode === "input") continue;
          const { options } = presentDrill(drill, "labels");
          expect(options, drill.id).toHaveLength(4);
          expect(new Set(options.map((option) => option.label)).size, `${lang} ${drill.id}`).toBe(4);
          expect(options.filter((option) => evaluateAnswer(drill, option.value)), drill.id).toHaveLength(1);
        }
      }
    }
  });

  it("does not repeat the same wrong options through a whole track", () => {
    const kafka = learningDomains.find((domain) => domain.id === "kafka")!;
    const lastTrack = kafka.tracks.at(-1)!;
    const wrong = kafka.drills
      .filter((drill) => drill.trackId === lastTrack.id && drill.mode === "pick")
      .map((drill) => drill.choices.filter((choice) => choice !== drill.answer).join("|"));
    expect(new Set(wrong).size).toBe(wrong.length);
  });

  // A hint may not carry the command, setting, or flag of a wrong option: "python -m" pointed to
  // "python -m app.py", and "statement_timeout, lock_timeout" to two wrong settings.
  it("never points to a wrong option with the hint of a Pick or Debug drill", () => {
    const codeWords = (text: string) =>
      (text.match(/--?[A-Za-z][\w.-]*|[A-Za-z]\w*(?:[._][A-Za-z]\w*)+/g) ?? []).map((word) => word.toLowerCase());
    for (const lang of languages) {
      const misleading = learningDomains
        .flatMap((source) => localizeDomain(source, lang).drills)
        .filter((drill) => /-(\d+|full-.+)-(pick|debug)$/.test(drill.id))
        .flatMap((drill) => {
          const { hint, options, answerLabel } = presentDrill(drill, "hint");
          const inHint = new Set(codeWords(hint));
          const inAnswer = new Set(codeWords(answerLabel));
          const wrong = options.filter(({ value }) => value !== drill.answer).map(({ label }) => label);
          // The answer that a Debug drill shows is wrong too, unless "it is right" is the right option.
          if (drill.mode === "debug" && drill.answer !== ANSWER_IS_RIGHT) wrong.push(drill.scenario!.split("\n").at(-1)!);
          return wrong
            .filter((label) => codeWords(label).some((word) => inHint.has(word) && !inAnswer.has(word)))
            .map((label) => `${drill.id}: ${hint} -> ${label}`);
        });
      expect(misleading, lang).toEqual([]);
    }
  });

  it("never names the answer of a reverse drill before it is answered", () => {
    for (const lang of languages) {
      for (const source of learningDomains) {
        for (const drill of localizeDomain(source, lang).drills) {
          if (drill.mode !== "reverse" || !drill.id.match(/-\d+-reverse$|-full-/)) continue;
          const question = presentDrill(drill, "leak");
          expect(question.concept).toBeNull();
          for (const secret of [question.answerLabel, drill.answer].flatMap((name) => [name, ...pairParts(name)])) {
            expect(namesTerm(`${question.prompt} ${question.hint}`, secret), `${lang} ${drill.id}: ${secret}`).toBe(false);
          }
        }
      }
    }
  });
});

describe("answer text", () => {
  it("blanks whole terms but not letters inside other words", () => {
    expect(conceal("Brokers store partitions", ["broker"])).toBe(`${BLANK} store partitions`);
    expect(conceal("브로커는 파티션을 저장한다", ["broker", "브로커"])).toBe(`${BLANK}는 파티션을 저장한다`);
    expect(conceal("scatter and cat", ["cat"])).toBe(`scatter and ${BLANK}`);
    expect(conceal("Entities have an identity", ["entity"])).toBe(`${BLANK} have an identity`);
    expect(conceal("one consumer name, Top-N, @RestController", ["consumer names", "TOP N", "controllers"])).toBe(
      `one ${BLANK}, ${BLANK}, @${BLANK}`
    );
    expect(conceal("뷰는 리뷰가 아니다", ["뷰"])).toBe(`${BLANK}는 리뷰가 아니다`);
    expect(conceal("ss shows processes", ["ss"])).toBe(`${BLANK} shows processes`);
    expect(conceal("it is set", ["is"])).toBe("it is set");
    expect(conceal("7 of 7", ["7"])).toBe("7 of 7");
    expect(conceal("call f(x)* now", ["f(x)*"])).toBe(`call ${BLANK} now`);
  });

  it("splits a paired concept into the names that would give it away", () => {
    expect(pairParts("tar and gzip")).toEqual(["tar", "gzip"]);
    expect(pairParts("클래스와 객체")).toEqual(["클래스", "객체"]);
    expect(pairParts("결과 집합")).toEqual(["결과 집합"]);
  });

  it("shows the shape of a typed answer and adds first letters with the hint", () => {
    expect(answerShape("Kafka server", false)).toBe("_____ ______");
    expect(answerShape("Kafka server", true)).toBe("K____ s_____");
    expect(answerShape("[1, 2]", true)).toBe("[_, _]");
  });

  it("keeps the option order for one showing and changes it for another", () => {
    const drill = learningDomains[8].drills[0];
    const order = (seed: string) => presentDrill(drill, seed).options.map((option) => option.value).join("|");
    expect(order("a")).toBe(order("a"));
    expect(new Set(["a", "b", "c", "d", "e"].map(order)).size).toBeGreaterThan(1);
  });
});

describe("grading", () => {
  it('tells the option 42 from "42"', () => {
    const drill = learningDomains[0].drills.find((item) => item.id === "foundations-string-type")!;
    expect(evaluateAnswer(drill, '"42"')).toBe(true);
    expect(evaluateAnswer(drill, "42")).toBe(false);
  });

  it("accepts a typed answer in Korean or English, but not the words it shows", () => {
    const kafka = localizeDomain(learningDomains.find((domain) => domain.id === "kafka")!, "ko");
    const drill = kafka.drills.find((item) => item.mode === "input" && item.answer === "Kafka server process")!;
    expect(evaluateAnswer(drill, "Kafka 서버 프로세스")).toBe(true);
    expect(evaluateAnswer(drill, "kafka 서버프로세스")).toBe(true);
    expect(evaluateAnswer(drill, " kafka  server process ")).toBe(true);
    expect(evaluateAnswer(drill, "kafka")).toBe(false);
    expect(evaluateAnswer(drill, ", .")).toBe(false);
  });

  // The words on screen are never enough, and the words around the gap never decide.
  it("asks every phrase for one word that is not on screen, in both languages", () => {
    for (const lang of languages) {
      for (const source of learningDomains) {
        for (const drill of localizeDomain(source, lang).drills) {
          if (!drill.missing) continue;
          const { answerLabel, phrase, scenario, hint } = presentDrill(drill, "gap");
          const name = `${lang} ${drill.id}: ${phrase}`;
          const visible = phrase!.split(" ").filter((word) => !word.includes("__"));
          expect(phrase, name).toContain(`${drill.missing[0]}_`);
          expect(evaluateAnswer(drill, drill.missing), name).toBe(true);
          expect(evaluateAnswer(drill, answerLabel), name).toBe(true);
          expect(evaluateAnswer(drill, drill.answer), name).toBe(true);
          expect(evaluateAnswer(drill, visible.join(" ")), name).toBe(false);
          for (const word of visible) expect(evaluateAnswer(drill, word), `${name} <- ${word}`).toBe(false);
          expect(namesTerm(`${scenario} ${hint}`, drill.missing), `${name}: ${scenario}`).toBe(false);
        }
      }
    }
  });

  it("leaves no typed question that needs the exact words of a phrase without showing it", () => {
    for (const lang of languages) {
      const open = learningDomains
        .flatMap((source) => localizeDomain(source, lang).drills)
        .filter((drill) => drill.mode === "input" && /-(\d+-input)$|-full-/.test(drill.id) && !drill.missing)
        .map((drill) => presentDrill(drill, "open").answerLabel)
        // A phrase of code, symbols, or one-syllable words has nothing to leave out.
        .filter((label) => label.includes(" ") && label.split(" ").some((word) => /^[a-z]{3,}$|^[가-힣]{3,}$/.test(word)));
      expect(open).toEqual([]);
    }
  });

  it("accepts the missing word alone or in the learner's own phrase", () => {
    const linux = learningDomains.find((domain) => domain.id === "linux")!;
    const find = (lang: Language) => localizeDomain(linux, lang).drills.find((item) => item.mode === "input" && item.answer === "inspect network addresses")!;
    const drill = find("en");
    expect(presentDrill(drill, "a").phrase).toBe("inspect network a________");
    for (const typed of ["addresses", "Address", "show network addresses", "network addresses", "inspect network addresses"]) {
      expect(evaluateAnswer(drill, typed), typed).toBe(true);
    }
    for (const typed of ["show", "inspect network", "inspect network routes", "one two three four addresses", "add", ", ."]) {
      expect(evaluateAnswer(drill, typed), typed).toBe(false);
      expect(typedMiss(drill, typed), typed).toBe("missing");
    }
    const korean = find("ko");
    expect(presentDrill(korean, "a").phrase).toBe("네___ 주소 확인");
    for (const typed of ["네트워크", "네트워크의 주소", "네트워크 주소 보기", "네트워크주소확인", "inspect network addresses"]) {
      expect(evaluateAnswer(korean, typed), typed).toBe(true);
    }
    expect(evaluateAnswer(korean, "주소 확인")).toBe(false);
  });
});
