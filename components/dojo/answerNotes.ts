import { fillText } from "@/data/i18n/uiStrings";
import type { useT } from "@/lib/i18n";
import type { Question } from "@/lib/question";
import { normalizeAnswer, onlyCaseDiffers, typedMiss } from "@/lib/training";

type Translate = ReturnType<typeof useT>;

// What differs between a typed answer and the right one, or undefined when only a hint can help.
export function typedNote(t: Translate, { drill }: Question, value: string): string | undefined {
  const miss = typedMiss(drill, value);
  if (miss === "case") return t("caseMiss");
  if (miss === "quotes") return t("quotesMiss");
  if (miss === "missing") {
    const letters = Array.from(drill.missing!);
    return fillText(t("missingMiss"), { first: letters[0], count: letters.length });
  }
  return undefined;
}

// A right answer can still be shorter or written differently than usual.
export function solvedNote(t: Translate, { drill, answerLabel }: Question, value: string): string | undefined {
  if (drill.missing && normalizeAnswer(value) !== normalizeAnswer(answerLabel)) return fillText(t("fullPhrase"), { answer: answerLabel });
  return onlyCaseDiffers(drill, value) ? fillText(t("usualForm"), { answer: answerLabel }) : undefined;
}
