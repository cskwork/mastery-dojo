import { describe, expect, it } from "vitest";
import { learningDomains } from "@/data/dojoDomain";
import type { Language } from "@/lib/i18n";
import { localizeDomain } from "@/lib/localize";
import { BLANK, answerShape, conceal, pairParts, presentDrill } from "@/lib/question";
import { evaluateAnswer } from "@/lib/training";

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

  it("accepts a typed answer in Korean or English, but not its first word alone", () => {
    const kafka = localizeDomain(learningDomains.find((domain) => domain.id === "kafka")!, "ko");
    const drill = kafka.drills.find((item) => item.mode === "input" && item.answer === "Kafka server process")!;
    expect(evaluateAnswer(drill, "Kafka 서버 프로세스")).toBe(true);
    expect(evaluateAnswer(drill, "kafka 서버프로세스")).toBe(true);
    expect(evaluateAnswer(drill, " kafka  server process ")).toBe(true);
    expect(evaluateAnswer(drill, "kafka")).toBe(false);
    expect(evaluateAnswer(drill, ", .")).toBe(false);
  });

  it("accepts the first three words of every longer answer in both languages, but not two", () => {
    for (const lang of languages) {
      for (const source of learningDomains) {
        for (const drill of localizeDomain(source, lang).drills) {
          if (drill.mode !== "input" || !/-(\d+-input)$|-full-/.test(drill.id)) continue;
          const label = presentDrill(drill, "typed").answerLabel;
          const words = label.split(" ");
          if (words.length <= 3) continue;
          expect(evaluateAnswer(drill, words.slice(0, 3).join(" ")), `${lang} ${drill.id}: ${label}`).toBe(true);
          expect(evaluateAnswer(drill, words.slice(0, 2).join(" ")), `${lang} ${drill.id}: ${label}`).toBe(false);
        }
      }
    }
  });
});
