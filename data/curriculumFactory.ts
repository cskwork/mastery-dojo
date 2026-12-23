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
  const normalized = answer.toLowerCase();
  return Array.from(new Set([normalized, firstThreeWords(normalized)]));
}

// The answer plus the three neighbours that follow it in the same track. The order here is
// not the order on screen: lib/question.ts shuffles the options for every showing.
function choicesFor(answer: string, trackPool: string[], start: number): string[] {
  const rotated = [...trackPool.slice(start), ...trackPool.slice(0, start)];
  return [answer, ...Array.from(new Set(rotated)).filter((item) => item !== answer).slice(0, 3)];
}

export function buildCurriculumDrills(prefix: string, topics: CurriculumTopic[]): LearningDrill[] {
  return topics.flatMap((topic) => {
    const trackTopics = topics.filter((item) => item.trackId === topic.trackId);
    const position = trackTopics.indexOf(topic);
    const answerPool = trackTopics.map((item) => item.answer);
    const conceptPool = trackTopics.map((item) => item.concept);

    return [
      {
        id: `${prefix}-${topic.id}-pick`,
        trackId: topic.trackId,
        mode: "pick",
        level: topic.level,
        concept: topic.concept,
        prompt: `Choose the best answer for ${topic.concept}.`,
        answer: topic.answer,
        acceptedAnswers: compactAcceptedAnswer(topic.answer),
        choices: choicesFor(topic.answer, answerPool, position + 1),
        code: topic.code,
        hint: topic.hint,
        explanation: topic.explanation
      },
      {
        id: `${prefix}-${topic.id}-reverse`,
        trackId: topic.trackId,
        mode: "reverse",
        level: topic.level,
        concept: topic.concept,
        prompt: `Which concept does this describe? ${topic.hint}`,
        answer: topic.concept,
        acceptedAnswers: compactAcceptedAnswer(topic.concept),
        choices: choicesFor(topic.concept, conceptPool, position + 1),
        hint: `Its key answer: ${topic.answer}.`,
        explanation: `${topic.concept}: ${topic.explanation}`
      },
      {
        id: `${prefix}-${topic.id}-input`,
        trackId: topic.trackId,
        mode: "input",
        level: topic.level,
        concept: topic.concept,
        prompt: `Type the key answer for ${topic.concept}.`,
        answer: topic.answer,
        acceptedAnswers: compactAcceptedAnswer(topic.answer),
        choices: choicesFor(topic.answer, answerPool, position + 2),
        code: topic.code,
        scenario: topic.code ? undefined : topic.hint,
        hint: topic.hint,
        explanation: topic.explanation
      },
      {
        id: `${prefix}-${topic.id}-debug`,
        trackId: topic.trackId,
        mode: "debug",
        level: topic.level,
        concept: topic.concept,
        prompt: `What is the safest move in this ${topic.concept} scenario?`,
        answer: topic.answer,
        acceptedAnswers: compactAcceptedAnswer(topic.answer),
        choices: choicesFor(topic.answer, answerPool, position + 3),
        code: topic.code,
        scenario: topic.code ? undefined : topic.hint,
        hint: "Name the practice or tool that addresses the situation.",
        explanation: topic.explanation
      }
    ];
  });
}
