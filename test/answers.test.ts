import { describe, expect, it } from "vitest";
import { choiceNotes } from "@/data/choiceNotes";
import { learningDomains } from "@/data/dojoDomain";
import { ANSWER_IS_RIGHT } from "@/data/curriculumFactory";
import { questionRows } from "@/data/questions";
import { en } from "@/data/questions/types";
import { languageForBrowser, type Language } from "@/lib/i18n";
import { localizeDomain } from "@/lib/localize";
import { labelFor } from "@/lib/question";
import { resumePlace, serializePlace } from "@/lib/place";
import { emptyProgress, evaluateAnswer, getTrackDrills, onlyCaseDiffers, recordAttempt, typedMiss } from "@/lib/training";

const languages: Language[] = ["ko", "en"];
const python = learningDomains[0];
const drill = (id: string) => python.drills.find((item) => item.id === id)!;

describe("typed answers", () => {
  it("rejects program output in the wrong case and says why", () => {
    for (const typed of ["ready", "READY"]) {
      expect(evaluateAnswer(drill("foundations-print"), typed)).toBe(false);
      expect(onlyCaseDiffers(drill("foundations-print"), typed)).toBe(true);
    }
    expect(evaluateAnswer(drill("foundations-print"), " Ready ")).toBe(true);
    expect(evaluateAnswer(drill("foundations-print"), '"Ready"')).toBe(false);
    expect(typedMiss(drill("foundations-print"), '"Ready"')).toBe("quotes");
    expect(evaluateAnswer(drill("foundations-fstring"), "ada: 3")).toBe(false);
    expect(evaluateAnswer(drill("mastery-generator"), "Yield")).toBe(false);
    expect(evaluateAnswer(drill("data-slice"), "['B', 'C', 'D']")).toBe(false);
  });

  it("compares identifiers exactly in every subject", () => {
    const identifiers = learningDomains.flatMap((domain) => domain.drills).filter((item) => item.exactCase && /[a-z]/.test(item.answer));
    expect(identifiers.map((item) => item.answer)).toEqual(expect.arrayContaining(["pathlib.Path", "@RestController", "SpringApplication.run"]));
    for (const item of identifiers) {
      expect(evaluateAnswer(item, item.answer), item.id).toBe(true);
      expect(evaluateAnswer(item, item.answer.toUpperCase()), item.id).toBe(item.answer === item.answer.toUpperCase());
    }
  });

  it("still accepts SQL and prose in any case, with the usual form as a note", () => {
    const limit = learningDomains[1].drills.find((item) => item.id === "pg-foundations-limit")!;
    expect(evaluateAnswer(limit, "Limit 10")).toBe(true);
    expect(onlyCaseDiffers(limit, "Limit 10")).toBe(true);
    expect(onlyCaseDiffers(limit, "LIMIT 10")).toBe(false);
  });
});

describe("questions", () => {
  it("explains every wrong option in the learner's language", () => {
    for (const lang of languages) {
      for (const source of learningDomains) {
        for (const item of localizeDomain(source, lang).drills) {
          if (item.mode === "input") continue;
          for (const choice of item.choices) {
            if (choice === item.answer) continue;
            const note = item.choiceNotes?.[choice];
            expect(note, `${lang} ${item.id}: ${choice}`).toBeTruthy();
            expect(/[가-힣]/.test(note!), `${lang} ${item.id}: ${note}`).toBe(lang === "ko");
          }
        }
      }
    }
  });

  // Wording alone cannot prove a question is real, so this counts hand-written ones: every
  // topic has its own row, and Pick and Debug are made from it.
  it("asks a hand-written question for every topic of every track", () => {
    for (const source of learningDomains) {
      const prefix = Object.keys(questionRows).find((key) => source.drills.some((item) => item.id.startsWith(`${key}-`) && item.id.endsWith("-reverse")))!;
      const rows = questionRows[prefix];
      expect(new Set(rows.map(([concept]) => concept)).size, source.id).toBe(rows.length);

      const topics = source.drills.filter((item) => item.id.startsWith(`${prefix}-`) && item.id.endsWith("-reverse"));
      expect(topics, source.id).toHaveLength(rows.length);
      for (const topic of topics) {
        const row = rows.find(([concept]) => concept === topic.answer)!;
        const [ask, answer, why] = [row[2], row[3], row[4]].map(en);
        const [pick, debug] = ["pick", "debug"].map((mode) => source.drills.find((item) => item.id === topic.id.replace(/reverse$/, mode))!);
        expect(pick).toMatchObject({ prompt: ask, answer, explanation: why });
        expect(debug.scenario).toContain(`Question: ${ask}\nA colleague's answer: `);
      }
    }
  });

  it("never asks to name the key idea of a term or gives a template as the reason", () => {
    const template =
      /best answer for|key answer|safest move|대한 최선의 답|핵심 답|가장 안전한 조치|key idea of|바르게 설명한 것|matches this note|설명과 맞는 답/;
    for (const lang of languages) {
      for (const source of learningDomains) {
        for (const item of localizeDomain(source, lang).drills) {
          if (item.mode === "input") continue;
          expect(item.prompt, item.id).not.toMatch(template);
          expect(item.explanation, item.id).not.toMatch(/is the key move for|의 핵심 — /);
          for (const note of Object.values(item.choiceNotes ?? {})) expect(note, item.id).not.toMatch(/key idea of|대한 설명입니다/);
        }
      }
    }
  });

  it("gives every Debug drill made from a question something to check", () => {
    for (const lang of languages) {
      const drills = learningDomains.flatMap((source) => localizeDomain(source, lang).drills).filter((item) => item.mode === "debug" && item.scenario?.includes("\n"));
      const right = drills.filter((item) => item.answer === ANSWER_IS_RIGHT);
      expect(right.length / drills.length).toBeGreaterThan(0.2);
      expect(right.length / drills.length).toBeLessThan(0.3);
      for (const item of drills) {
        const given = item.scenario!.split("\n").at(-1)!.replace(/^.*?: /, "");
        const answer = labelFor(item, item.answer);
        // A wrong answer is not offered again, and a right one appears only as "it is right".
        expect(item.choices.map((choice) => labelFor(item, choice)), item.id).not.toContain(given);
        expect(item.choices, item.id).toContain(ANSWER_IS_RIGHT);
        expect(given === answer, item.id).toBe(false);
      }
    }
  });

  it("has no reasons for a drill that does not exist", () => {
    const ids = new Set(learningDomains.flatMap((domain) => domain.drills.map((item) => item.id)));
    for (const id of Object.keys(choiceNotes)) expect(ids.has(id), id).toBe(true);
  });

  it("keeps Korean out of the English subject names", () => {
    for (const source of learningDomains) {
      const text = [source.brand, source.subject, source.home, source.metadata, source.tracks, source.drills.map((item) => item.prompt)];
      expect(JSON.stringify(text), source.id).not.toMatch(/[가-힣]/);
    }
  });
});

describe("where the learner continues", () => {
  const [first, second, third] = getTrackDrills("foundations", "pick", python);
  const place = (drillId: string) => serializePlace(null, "foundations", "pick", { drillId, seed: "7" });
  const resume = (raw: string | null, progress = emptyProgress) => resumePlace(raw, "foundations", "pick", progress, python, "new");

  it("returns to the question on screen, not to an earlier skipped one", () => {
    expect(resume(place(third.id))).toEqual({ drillId: third.id, seed: "7" });
  });

  it("goes on after a solved question and starts at the first open one without a record", () => {
    const solved = recordAttempt(emptyProgress, second, true, { now: 0 });
    expect(resume(place(second.id), solved).drillId).toBe(third.id);
    expect(resume(null).drillId).toBe(first.id);
  });

  it("ignores damaged or outdated records and keeps other modes", () => {
    for (const raw of ["{", "null", "[]", '{"foundations:pick":null}', place("gone")]) expect(resume(raw).drillId).toBe(first.id);
    const both = serializePlace(place(third.id), "data", "debug", { drillId: "x", seed: "1" });
    expect(resume(both).drillId).toBe(third.id);
  });
});

describe("first language", () => {
  it("follows the browser", () => {
    expect(["ko", "ko-KR", "en-US", "fr", "kok"].map(languageForBrowser)).toEqual(["ko", "ko", "en", "en", "en"]);
  });
});
