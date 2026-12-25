import { phraseWithGap } from "@/data/blanks";
import type { LearningDrill } from "@/data/dojoTypes";
import { shuffle } from "@/lib/random";

// Turns a stored drill into what the learner may see before answering: options in a
// random order, and no text that gives the answer away.
export type QuestionOption = {
  // Canonical English value. Grading and storage use this, never the label.
  value: string;
  label: string;
};

export type Question = {
  drill: LearningDrill;
  prompt: string;
  scenario?: string;
  hint: string;
  // Null when naming the concept would name the answer.
  concept: string | null;
  options: QuestionOption[];
  answerLabel: string;
  // The key idea of a typed question with one word left out, or null when all of it is typed.
  phrase: string | null;
};

export const BLANK = "____";

function escapeRegExp(text: string): string {
  return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

const COMMON_WORDS = new Set(["is", "in", "or", "as", "if", "on", "to", "by", "not", "and", "for"]);
const LATIN_WORD = /^[A-Za-z]+$/;
const PARTICLE = "은|는|이|가|을|를|의|에|로|와|과|도|란";

// The part of an English word that its singular and plural share, and the endings that
// complete it: "entity" gives "entit" with y or ies, "queues" gives "queue".
function splitEnding(word: string): { stem: string; endings: string } {
  if (/[a-z]{2}ies$/i.test(word)) return { stem: word.slice(0, -3), endings: "(?:y|ies)" };
  if (/[^aeiou]y$/i.test(word)) return { stem: word.slice(0, -1), endings: "(?:y|ies)" };
  if (/(?:ss|x|ch|sh)es$/i.test(word)) return { stem: word.slice(0, -2), endings: "(?:e?s)?" };
  if (/[a-z][^aius]s$/i.test(word)) return { stem: word.slice(0, -1), endings: "(?:e?s)?" };
  return { stem: word, endings: "(?:e?s)?" };
}

// Matches a term in the forms a sentence gives it: "top N" also as "Top-N", "consumer names"
// as "consumer name", "application properties" as "application.properties", "hashCode" as
// "hash code", "controllers" inside "RestController", and "큐" in "큐는".
function termPattern(term: string): RegExp {
  // One syllable is also part of longer words ("뷰" in "리뷰"), so only the whole word counts.
  if (/^[가-힣]$/.test(term)) return new RegExp(`(?<![가-힣])${term}(?=$|[^가-힣]|${PARTICLE})`, "g");

  const words = term.split(/(?<=[\p{L}\p{N}])[\s_./-]+(?=[\p{L}\p{N}])|(?<=[a-z])(?=[A-Z])/u);
  const last = words[words.length - 1];
  const head = words.slice(0, -1).map((word) => `${escapeRegExp(word)}(?:[\\s_-]*|[./])`).join("");
  const { stem, endings } = LATIN_WORD.test(last) ? splitEnding(last) : { stem: last, endings: "" };

  // Long terms also count inside a longer word. Short ones do not: "cat" must not blank a part
  // of "scatter", nor "entity" a part of "identity".
  const length = words.slice(0, -1).join("").length + stem.length;
  const before = !/^\w/.test(term) ? "" : length >= 6 ? "[A-Za-z]*" : "(?<![A-Za-z0-9])";
  const after = !endings ? "" : stem.length >= 4 ? "[A-Za-z]*" : "(?![A-Za-z0-9])";
  return new RegExp(before + head + escapeRegExp(stem) + endings + after, "gi");
}

// Replaces every occurrence of the terms. Terms such as "7" or "is" are left alone:
// blanking them would damage ordinary text and hides nothing useful.
export function conceal(text: string, terms: readonly string[]): string {
  return Array.from(new Set(terms))
    .filter((term) => /[가-힣]/.test(term) || (term.length >= 2 && !/^\W*\d*$/.test(term) && !COMMON_WORDS.has(term.toLowerCase())))
    .sort((a, b) => b.length - a.length)
    .reduce((current, term) => current.replace(termPattern(term), BLANK), text);
}

// A concept such as "tar and gzip" is also given away by a text that names "tar" or "gzip".
export function pairParts(term: string): string[] {
  return term.split(/ and | vs | 및 |(?<=[A-Za-z가-힣])(?<!결)[와과] /);
}

export function labelFor(drill: LearningDrill, value: string): string {
  return drill.labels?.[value] ?? value;
}

export function gapPhrase(drill: LearningDrill): string | null {
  return drill.missing ? phraseWithGap(labelFor(drill, drill.answer), drill.missing) : null;
}

export function presentDrill(drill: LearningDrill, seed: string): Question {
  const answerLabel = labelFor(drill, drill.answer);
  const isReverse = drill.mode === "reverse";
  const names = [drill.answer, answerLabel, ...(drill.missing ? [drill.missing] : [])];
  const secret = isReverse ? [...names, ...names.flatMap(pairParts)] : names;

  return {
    drill,
    prompt: isReverse ? conceal(drill.prompt, secret) : drill.prompt,
    // The scenario of a Debug drill is a question with somebody's answer. Both must stay readable.
    scenario: drill.scenario && drill.mode !== "debug" ? conceal(drill.scenario, secret) : drill.scenario,
    hint: conceal(drill.hint, secret),
    concept: isReverse || conceal(drill.concept, secret) !== drill.concept ? null : drill.concept,
    options: shuffle(drill.choices, `${seed}:${drill.id}`).map((value) => ({ value, label: labelFor(drill, value) })),
    answerLabel,
    phrase: gapPhrase(drill)
  };
}

// The shape of a typed answer: "Kafka server" becomes "_____ ______", or "K____ s_____"
// once the learner asks for a hint. Punctuation stays visible because it must be typed.
export function answerShape(answer: string, showInitials: boolean): string {
  return answer.replace(/[\p{L}\p{N}]+/gu, (word) => {
    const characters = Array.from(word);
    return characters.map((character, index) => (showInitials && index === 0 && characters.length > 1 ? character : "_")).join("");
  });
}
