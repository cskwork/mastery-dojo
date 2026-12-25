// A hand-written question of one topic. Its Pick and Debug drills are made from it.
// "한국어 ¦ English" holds both languages; text without ¦ is the same in both (code, output).
export type Bilingual = string;

export type WrongOption = readonly [option: Bilingual, whyItIsWrong: Bilingual];

export type QuestionRow = readonly [
  concept: string,
  code: Bilingual,
  ask: Bilingual,
  answer: Bilingual,
  explanation: Bilingual,
  wrong1: WrongOption,
  wrong2: WrongOption,
  wrong3: WrongOption,
  // Needed when the description of the topic would point to a wrong option of this question.
  hint?: Bilingual
];

export function ko(text: Bilingual): string {
  return text.split(" ¦ ")[0];
}

export function en(text: Bilingual): string {
  return text.split(" ¦ ").at(-1)!;
}
