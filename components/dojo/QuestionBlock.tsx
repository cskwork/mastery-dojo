"use client";

import { Check, X } from "lucide-react";
import type { FormEvent, ReactNode, RefObject } from "react";
import { renderInline } from "@/components/dojo/shared";
import { useLanguage, useT } from "@/lib/i18n";
import { answerShape, type Question } from "@/lib/question";

export type Feedback = {
  tone: "idle" | "correct" | "miss" | "empty" | "hint";
  label: string;
  text: string;
};

export type OptionState = "" | "chosen" | "correct" | "miss";

export const noFeedback: Feedback = { tone: "idle", label: "", text: "" };

// One question as the learner sees it. Drills, reviews, and tests share it; what an answer
// means is decided by the screen that renders it.
export function QuestionBlock({
  question,
  facts,
  answer,
  locked,
  showInitials,
  showAnswer,
  optionState,
  isOptionSpent,
  feedback,
  inputRef,
  onAnswer,
  onChoose,
  onSubmit,
  children
}: {
  question: Question;
  facts: Array<[name: string, value: string | number]>;
  answer: string;
  locked: boolean;
  showInitials: boolean;
  // Prints the right answer under a typed question; options mark it in place.
  showAnswer: boolean;
  optionState: (value: string) => OptionState;
  isOptionSpent?: (value: string) => boolean;
  feedback: Feedback;
  inputRef: RefObject<HTMLInputElement | null>;
  onAnswer: (value: string) => void;
  onChoose: (value: string) => void;
  onSubmit: () => void;
  children?: ReactNode;
}) {
  const t = useT();
  const { lang } = useLanguage();
  const { drill, answerLabel } = question;
  const translated = answerLabel !== drill.answer;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onSubmit();
  }

  return (
    <article className="md-drill" aria-labelledby="drill-title">
      <div className="md-drill-tag">
        <dl>
          {facts.map(([name, value]) => (
            <div key={name}>
              <dt>{name}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
        {question.concept ? <p className="md-drill-concept">{question.concept}</p> : null}
      </div>
      <div className="md-drill-body">
        <h2 id="drill-title">{renderInline(question.prompt)}</h2>
        {question.scenario ? <p className="md-scenario">{renderInline(question.scenario)}</p> : null}
        {drill.code ? (
          <pre className="md-code" tabIndex={0}>
            {drill.code}
          </pre>
        ) : null}
        {drill.mode === "input" ? (
          <form onSubmit={handleSubmit}>
            <div className="md-prompt-line">
              <label htmlFor="md-answer" className="md-visually-hidden">
                {t("typeAnswer")}
              </label>
              <span aria-hidden="true">$</span>
              <input
                id="md-answer"
                ref={inputRef}
                value={answer}
                disabled={locked}
                maxLength={200}
                autoComplete="off"
                autoCapitalize="off"
                autoCorrect="off"
                spellCheck={false}
                enterKeyHint="done"
                aria-describedby="md-answer-shape"
                onChange={(event) => onAnswer(event.target.value)}
                placeholder={t("typeAnswer")}
              />
            </div>
            <p id="md-answer-shape" className="md-shape">
              {showAnswer ? t("rightAnswer") : t("answerShape")}
              <code>{showAnswer ? answerLabel : answerShape(answerLabel, showInitials)}</code>
              {translated && !showAnswer ? <span>{t("eitherLanguage")}</span> : null}
              {translated && showAnswer ? <code lang="en">{drill.answer}</code> : null}
            </p>
          </form>
        ) : (
          <ol className="md-choices" aria-label={t("answerChoices")}>
            {question.options.map(({ value, label }, index) => {
              const state = optionState(value);
              return (
                <li key={value}>
                  <button
                    type="button"
                    lang={label === value && lang === "ko" ? "en" : undefined}
                    className={state || undefined}
                    disabled={locked || isOptionSpent?.(value)}
                    aria-pressed={state !== ""}
                    onClick={() => onChoose(value)}
                  >
                    <kbd>{index + 1}</kbd>
                    <span>{label}</span>
                    {state === "correct" ? <Check size={18} role="img" aria-label={t("feedbackCorrect")} /> : null}
                    {state === "miss" ? <X size={18} role="img" aria-label={t("feedbackMiss")} /> : null}
                  </button>
                </li>
              );
            })}
          </ol>
        )}
        <p className={`md-feedback ${feedback.tone}`} aria-live="polite">
          {feedback.label ? <b>{feedback.label}</b> : null}
          {feedback.text ? <span>{renderInline(feedback.text)}</span> : null}
        </p>
        {children}
      </div>
    </article>
  );
}
