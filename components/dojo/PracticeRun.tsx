"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { solvedNote, typedNote } from "@/components/dojo/answerNotes";
import { QuestionBlock, noFeedback, type Feedback, type OptionState } from "@/components/dojo/QuestionBlock";
import { CellMeter, modeLabelKey } from "@/components/dojo/shared";
import type { DojoSound } from "@/components/dojo/useDojoAudio";
import { useDrillKeys } from "@/components/dojo/useDrillKeys";
import type { LearningDomain, LearningDrill } from "@/data/dojoTypes";
import { useT } from "@/lib/i18n";
import type { PracticeAnswer, PracticeKind, PracticeSet } from "@/lib/practice";
import { presentDrill } from "@/lib/question";
import { evaluateAnswer, isBlankAnswer } from "@/lib/training";

// One question of a review or a test. The parent remounts it for every index.
export function PracticeRun({
  kind,
  set,
  index,
  drill,
  domain,
  paused,
  onAnswer,
  onNext,
  onHome,
  onRestart,
  play
}: {
  kind: PracticeKind;
  set: PracticeSet;
  index: number;
  drill: LearningDrill;
  domain: LearningDomain;
  paused: boolean;
  onAnswer: (index: number, answer: PracticeAnswer) => void;
  onNext: () => void;
  onHome: () => void;
  onRestart: () => void;
  play: (sound: DojoSound) => void;
}) {
  const t = useT();
  const question = useMemo(() => presentDrill(drill, set.seed), [drill, set.seed]);
  const graded: PracticeAnswer | null = kind === "review" ? (set.answers[index] ?? null) : null;
  const [answer, setAnswer] = useState(graded?.value ?? "");
  const [empty, setEmpty] = useState(false);
  const [confirming, setConfirming] = useState(false);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const total = set.drillIds.length;
  const isLast = index === total - 1;
  const locked = graded !== null;

  useEffect(() => {
    if (drill.mode !== "input" || locked) return;
    if (window.matchMedia("(pointer: fine)").matches) inputRef.current?.focus();
  }, [drill.mode, locked]);

  function submit(value: string) {
    if (locked) return;
    if (isBlankAnswer(value)) {
      play("tap");
      setEmpty(true);
      inputRef.current?.focus();
      return;
    }
    const correct = evaluateAnswer(drill, value);
    play(kind === "test" ? "confirm" : correct ? "success" : "miss");
    setEmpty(false);
    onAnswer(index, { value, correct });
  }

  function choose(value: string) {
    if (locked) return;
    setAnswer(value);
    setEmpty(false);
    if (kind === "review") submit(value);
    else play("tap");
  }

  function giveUp() {
    if (locked) return;
    play(kind === "test" ? "confirm" : "miss");
    setEmpty(false);
    onAnswer(index, { value: "", correct: false });
  }

  function next() {
    play("confirm");
    onNext();
  }

  useDrillKeys({ mode: drill.mode, choiceCount: question.options.length, solved: locked, paused }, (action) => {
    if (action.type === "choose") choose(question.options[action.index].value);
    else if (action.type === "next") next();
    else if (action.type === "check") submit(answer);
  });

  function currentFeedback(): Feedback {
    if (graded?.correct) return { tone: "correct", label: t("feedbackCorrect"), text: drill.explanation, more: solvedNote(t, question, graded.value) };
    if (graded) {
      const note = drill.mode === "input" ? typedNote(t, question, graded.value) : drill.choiceNotes?.[graded.value];
      return {
        tone: "miss",
        label: t(graded.value ? "feedbackMiss" : "feedbackRevealed"),
        text: note ?? drill.explanation,
        more: note ? drill.explanation : undefined
      };
    }
    return empty ? { tone: "empty", label: t("feedbackEmpty"), text: t("emptyAnswer") } : noFeedback;
  }

  function optionState(value: string): OptionState {
    if (graded) {
      if (value === drill.answer) return "correct";
      return value === graded.value ? "miss" : "";
    }
    return value === answer ? "chosen" : "";
  }

  const answered = set.answers.length;
  const needsSubmit = !locked && (kind === "test" || drill.mode === "input");

  return (
    <>
      <header className="md-track-head md-run-head">
        <h1>{t(kind)}</h1>
        <CellMeter percent={(answered / total) * 100} label={`${answered}/${total} ${t("drillsDone")}`} />
        <button
          type="button"
          className={confirming ? "md-button danger" : "md-button"}
          onBlur={() => setConfirming(false)}
          onClick={() => (confirming ? onRestart() : setConfirming(true))}
        >
          {t(confirming ? "restartConfirm" : "restart")}
        </button>
      </header>
      <QuestionBlock
        question={question}
        facts={[
          [t("question"), `${index + 1}/${total}`],
          [t("kind"), t(modeLabelKey(drill.mode))],
          [t("level"), drill.level]
        ]}
        answer={answer}
        locked={locked}
        // Several exact words are only fair to ask for with their first letters.
        showInitials={kind === "review" || question.answerLabel.includes(" ")}
        showAnswer={locked}
        optionState={optionState}
        feedback={currentFeedback()}
        inputRef={inputRef}
        onAnswer={setAnswer}
        onChoose={choose}
        onSubmit={() => submit(answer)}
      />
      <div className="md-statusbar">
        <dl className="md-status-stats" aria-label={domain.training.progressLabel}>
          <div>
            <dt>{t("question")}</dt>
            <dd>
              {index + 1}/{total}
            </dd>
          </div>
          {kind === "review" ? (
            <div>
              <dt>{t("correct")}</dt>
              <dd>{set.answers.filter((item) => item.correct).length}</dd>
            </div>
          ) : null}
        </dl>
        <span className="md-keyhint">{t(locked ? "keyHintsSolved" : drill.mode === "input" ? "keyHintsTyped" : kind === "test" ? "keyHintsTest" : "keyHintsReview")}</span>
        <div className="md-status-actions">
          <button type="button" className="md-status-home" onClick={onHome}>
            {domain.training.actions.home}
          </button>
          <button type="button" disabled={locked} onClick={giveUp}>
            {t("dontKnow")}
          </button>
          {needsSubmit ? (
            <button type="button" className="primary" onClick={() => submit(answer)}>
              {kind === "review" ? t("checkAnswer") : t(isLast ? "submitLast" : "submitNext")}
            </button>
          ) : (
            <button type="button" className="primary" disabled={!locked} onClick={next}>
              {t(isLast ? "seeResults" : "nextDrill")}
            </button>
          )}
        </div>
      </div>
    </>
  );
}
