import { missingWord } from "@/data/blanks";
import { checkedAnswer, writtenQuestion } from "@/data/questions";
import { en } from "@/data/questions/types";
import type { LearningDrill, TrackId } from "@/data/dojoTypes";

export type CurriculumTopic = {
  id: string;
  trackId: TrackId;
  level: number;
  concept: string;
  answer: string;
  hint: string;
  explanation: string;
  code?: string;
};

// Long answers may stop after three words. A single leading word is not enough:
// "one" must not pass for "one public class per file".
export function firstThreeWords(answer: string): string {
  return answer.split(/\s+/).filter(Boolean).slice(0, 3).join(" ");
}

function compactAcceptedAnswer(answer: string): string[] {
  return Array.from(new Set([answer, firstThreeWords(answer)]));
}

// Code such as pathlib.Path or @RestController only works in its exact case.
function isIdentifier(answer: string): boolean {
  return !/\s/.test(answer) && /[@(._]|[a-z][A-Z]/.test(answer);
}

// The answer plus the three neighbours that follow it in the same track. The order here is
// not the order on screen: lib/question.ts shuffles the options for every showing.
function choicesFor(answer: string, trackPool: string[], start: number): string[] {
  const rotated = [...trackPool.slice(start), ...trackPool.slice(0, start)];
  return [answer, ...Array.from(new Set(rotated)).filter((item) => item !== answer).slice(0, 3)];
}

// Options and their reasons, keyed by the canonical English option. The first option is the answer.
export function notesByChoice(choices: readonly string[], notes: readonly string[]): Record<string, string> {
  return Object.fromEntries(notes.map((note, index) => [choices[index + 1], note]));
}

export const ANSWER_IS_RIGHT = "The answer is right";

export function buildCurriculumDrills(prefix: string, topics: CurriculumTopic[]): LearningDrill[] {
  return topics.flatMap((topic, index) => {
    const trackTopics = topics.filter((item) => item.trackId === topic.trackId);
    const position = trackTopics.indexOf(topic);
    const written = writtenQuestion(prefix, topic, en);
    const checked = checkedAnswer(written, index, ANSWER_IS_RIGHT);
    const missing = missingWord(topic.answer, topic.concept);
    const base = { trackId: topic.trackId, level: topic.level, concept: topic.concept };

    return [
      {
        ...base,
        id: `${prefix}-${topic.id}-pick`,
        mode: "pick",
        prompt: written.prompt,
        answer: written.answer,
        choices: written.choices,
        code: written.code,
        hint: written.hint ?? topic.hint,
        explanation: written.explanation,
        choiceNotes: notesByChoice(written.choices, written.notes)
      },
      {
        ...base,
        id: `${prefix}-${topic.id}-reverse`,
        mode: "reverse",
        prompt: `Which concept does this describe? ${topic.hint}`,
        answer: topic.concept,
        choices: choicesFor(topic.concept, trackTopics.map((item) => item.concept), position + 1),
        hint: `Its key idea: ${topic.answer}.`,
        explanation: topic.explanation.startsWith(topic.concept) ? topic.explanation : `${topic.concept}: ${topic.explanation}`,
        choiceNotes: Object.fromEntries(trackTopics.map((item) => [item.concept, `“${item.concept}” means: ${item.answer}. ${item.hint}`]))
      },
      {
        ...base,
        id: `${prefix}-${topic.id}-input`,
        mode: "input",
        prompt: missing ? `Which word is missing from the key idea of ${topic.concept}?` : `Type the key idea of ${topic.concept}.`,
        answer: topic.answer,
        missing,
        acceptedAnswers: missing ? undefined : compactAcceptedAnswer(topic.answer),
        exactCase: isIdentifier(topic.answer) || undefined,
        choices: choicesFor(topic.answer, trackTopics.map((item) => item.answer), position + 2),
        code: topic.code,
        scenario: topic.hint,
        hint: topic.hint,
        explanation: topic.explanation
      },
      {
        ...base,
        id: `${prefix}-${topic.id}-debug`,
        mode: "debug",
        prompt: "Is this answer right? If not, choose the right one.",
        answer: checked.choices[0],
        choices: checked.choices,
        code: written.code,
        scenario: `Question: ${written.prompt}\nA colleague's answer: ${checked.given}`,
        hint: written.hint ?? topic.hint,
        explanation: written.explanation,
        choiceNotes: notesByChoice(checked.choices, checked.notes)
      }
    ];
  });
}
