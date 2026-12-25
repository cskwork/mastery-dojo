import type { CurriculumTopic } from "@/data/curriculumFactory";
import { dsaQuestions } from "@/data/questions/dsa";
import { flinkQuestions } from "@/data/questions/flink";
import { informationProcessingPracticalQuestions } from "@/data/questions/informationProcessingPractical";
import { javaQuestions } from "@/data/questions/java";
import { kafkaQuestions } from "@/data/questions/kafka";
import { linuxQuestions } from "@/data/questions/linux";
import { postgresqlQuestions } from "@/data/questions/postgresql";
import { pythonQuestions } from "@/data/questions/python";
import { redisStreamsQuestions } from "@/data/questions/redisStreams";
import { sparkQuestions } from "@/data/questions/spark";
import { springBootQuestions } from "@/data/questions/springBoot";
import { sqldQuestions } from "@/data/questions/sqld";
import { dsaLaterQuestions } from "@/data/questions/later/dsa";
import { flinkLaterQuestions } from "@/data/questions/later/flink";
import { informationProcessingPracticalLaterQuestions } from "@/data/questions/later/informationProcessingPractical";
import { javaLaterQuestions } from "@/data/questions/later/java";
import { kafkaLaterQuestions } from "@/data/questions/later/kafka";
import { linuxLaterQuestions } from "@/data/questions/later/linux";
import { postgresqlLaterQuestions } from "@/data/questions/later/postgresql";
import { pythonLaterQuestions } from "@/data/questions/later/python";
import { redisStreamsLaterQuestions } from "@/data/questions/later/redisStreams";
import { sparkLaterQuestions } from "@/data/questions/later/spark";
import { springBootLaterQuestions } from "@/data/questions/later/springBoot";
import { sqldLaterQuestions } from "@/data/questions/later/sqld";
import type { Bilingual, QuestionRow } from "@/data/questions/types";

// One hand-written question for every topic of every domain, by the id prefix that
// buildCurriculumDrills receives. Files in later/ hold the tracks after the first.
export const questionRows: Record<string, readonly QuestionRow[]> = {
  "python-full": [...pythonQuestions, ...pythonLaterQuestions],
  "postgres-full": [...postgresqlQuestions, ...postgresqlLaterQuestions],
  "redis-full": [...redisStreamsQuestions, ...redisStreamsLaterQuestions],
  spring: [...springBootQuestions, ...springBootLaterQuestions],
  java: [...javaQuestions, ...javaLaterQuestions],
  sqld: [...sqldQuestions, ...sqldLaterQuestions],
  ip: [...informationProcessingPracticalQuestions, ...informationProcessingPracticalLaterQuestions],
  linux: [...linuxQuestions, ...linuxLaterQuestions],
  kafka: [...kafkaQuestions, ...kafkaLaterQuestions],
  spark: [...sparkQuestions, ...sparkLaterQuestions],
  flink: [...flinkQuestions, ...flinkLaterQuestions],
  dsa: [...dsaQuestions, ...dsaLaterQuestions]
};

export type WrittenQuestion = {
  code?: string;
  prompt: string;
  answer: string;
  explanation: string;
  // The row's own hint, or undefined when the description of the topic serves as the hint.
  hint?: string;
  // The answer first, then the wrong options.
  choices: string[];
  // Why each wrong option is wrong, in the order of the wrong options.
  notes: string[];
};

// The hand-written question of a topic in one language.
export function writtenQuestion(prefix: string, topic: CurriculumTopic, read: (text: Bilingual) => string): WrittenQuestion {
  const row = questionRows[prefix]?.find(([concept]) => concept === topic.concept);
  if (!row) throw new Error(`Topic "${topic.concept}" (${prefix}) has no question in data/questions.`);

  const [, code, prompt, answer, explanation, wrong1, wrong2, wrong3, hint] = row;
  const wrong = [wrong1, wrong2, wrong3];
  return {
    code: read(code) || undefined,
    prompt: read(prompt),
    answer: read(answer),
    explanation: read(explanation),
    hint: hint && read(hint),
    choices: [answer, ...wrong.map(([option]) => option)].map(read),
    notes: wrong.map(([, why]) => read(why))
  };
}

export type CheckedAnswer = {
  given: string;
  // The right option first, as in WrittenQuestion.
  choices: string[];
  notes: string[];
};

// The Debug drill of a topic: somebody answered its question, and the learner decides whether
// that is right and what the answer should be. One answer in four is right, so "it is right"
// is a real option. `position` keeps both languages on the same variant.
export function checkedAnswer(written: WrittenQuestion, position: number, itIsRight: string): CheckedAnswer {
  if (position % 4 === 3) return { given: written.answer, choices: [itIsRight, ...written.choices.slice(1)], notes: written.notes };

  const mistake = position % 3;
  const others = [0, 1, 2].filter((index) => index !== mistake);
  return {
    given: written.choices[mistake + 1],
    choices: [written.answer, itIsRight, ...others.map((index) => written.choices[index + 1])],
    notes: [written.notes[mistake], ...others.map((index) => written.notes[index])]
  };
}
