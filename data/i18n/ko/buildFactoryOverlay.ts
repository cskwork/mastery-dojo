import { missingWord } from "@/data/blanks";
import { notesByChoice, ANSWER_IS_RIGHT, type CurriculumTopic } from "@/data/curriculumFactory";
import type { DomainTextKo, DrillTextKo } from "@/data/i18n/types";
import { checkedAnswer, writtenQuestion } from "@/data/questions";
import { en, ko } from "@/data/questions/types";

// Korean prose for one curriculum topic: [conceptKo, answerKo, hintKo?].
// answer/code values stay language-neutral; conceptKo/answerKo are their display labels.
// hintKo is optional so a topic without a translated hint still compiles and falls
// back to the canonical English hint (surfaced as the trailing `// hint:` comment).
export type TopicKo = readonly [conceptKo: string, answerKo: string, hintKo?: string];

// Chrome (non-drill) Korean copy for a factory-generated domain.
export type FactoryChromeKo = Omit<DomainTextKo, "drills">;

type TopicLabels = { answers: Record<string, string>; concepts: Record<string, string> };

// Korean display text for every option of a domain. The options of one drill are answers
// or concepts of sibling topics, so one shared table per kind covers them all.
function labelsForTopics(topics: readonly CurriculumTopic[], topicsKo: Record<string, TopicKo>): TopicLabels {
  const labels: TopicLabels = { answers: {}, concepts: {} };
  for (const topic of topics) {
    const ko = topicsKo[topic.concept];
    if (!ko) continue;
    labels.concepts[topic.concept] = ko[0];
    labels.answers[topic.answer] = ko[1];
  }
  return labels;
}

const labelsByChoice = (canonical: readonly string[], shown: readonly string[]) =>
  Object.fromEntries(canonical.map((value, index) => [value, shown[index]]));

// buildCurriculumDrills emits 4 drills per topic with ids `${prefix}-${topic.id}-${mode}`.
// This mirrors that id scheme and the English wording, so every generated drill has a
// matching Korean entry.
function drillsForTopic(
  prefix: string,
  topic: CurriculumTopic,
  topics: readonly CurriculumTopic[],
  topicsKo: Record<string, TopicKo>,
  labels: TopicLabels
): Record<string, DrillTextKo> {
  const textOf = (item: CurriculumTopic): TopicKo => topicsKo[item.concept] ?? [item.concept, item.answer];
  const [concept, answer, hintKo] = textOf(topic);
  const hint = hintKo ?? topic.hint;
  const base = `${prefix}-${topic.id}`;
  const index = topics.indexOf(topic);
  const missing = missingWord(answer, concept);

  const written = writtenQuestion(prefix, topic, ko);
  const canonical = writtenQuestion(prefix, topic, en);
  const checked = checkedAnswer(written, index, "이 답이 맞다");
  const canonicalChecked = checkedAnswer(canonical, index, ANSWER_IS_RIGHT);

  return {
    [`${base}-pick`]: {
      concept,
      prompt: written.prompt,
      code: written.code,
      hint: written.hint ?? hint,
      explanation: written.explanation,
      labels: labelsByChoice(canonical.choices, written.choices),
      choiceNotes: notesByChoice(canonical.choices, written.notes)
    },
    [`${base}-reverse`]: {
      concept,
      prompt: `다음 설명이 가리키는 개념은 무엇입니까? ${hint}`,
      hint: `핵심: ${answer}.`,
      explanation: `${concept}: ${answer}. ${hint}`,
      labels: labels.concepts,
      choiceNotes: Object.fromEntries(
        topics
          .filter((item) => item.trackId === topic.trackId)
          .map((item) => {
            const [name, idea, about] = textOf(item);
            return [item.concept, `‘${name}’의 핵심은 ‘${idea}’입니다. ${about ?? item.hint}`];
          })
      )
    },
    [`${base}-input`]: {
      concept,
      prompt: missing ? `${concept}의 핵심에서 빠진 낱말은 무엇입니까?` : `${concept}의 핵심을 입력하십시오.`,
      hint,
      explanation: `${concept}: ${answer}. ${hint}`,
      scenario: hint,
      missing,
      labels: labels.answers
    },
    [`${base}-debug`]: {
      concept,
      prompt: "이 답이 맞습니까? 틀렸다면 맞는 답을 고르십시오.",
      hint: written.hint ?? hint,
      explanation: written.explanation,
      code: written.code,
      scenario: `질문: ${written.prompt}\n동료의 답: ${checked.given}`,
      labels: labelsByChoice(canonicalChecked.choices, checked.choices),
      choiceNotes: notesByChoice(canonicalChecked.choices, checked.notes)
    }
  };
}

// Assembles a full Korean overlay for a factory domain from its canonical topics,
// translated chrome, and per-topic Korean keyed by the English concept.
// baseDrills lets hybrid domains (python, postgres, redis) supply hand-written
// overlay entries for their non-factory drills.
export function buildFactoryOverlay(input: {
  prefix: string;
  topics: readonly CurriculumTopic[];
  chrome: FactoryChromeKo;
  topicsKo: Record<string, TopicKo>;
  baseDrills?: Record<string, DrillTextKo>;
}): DomainTextKo {
  const drills: Record<string, DrillTextKo> = { ...(input.baseDrills ?? {}) };

  const labels = labelsForTopics(input.topics, input.topicsKo);

  for (const topic of input.topics) {
    Object.assign(drills, drillsForTopic(input.prefix, topic, input.topics, input.topicsKo, labels));
  }

  return { ...input.chrome, drills };
}
