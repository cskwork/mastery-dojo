"use client";

import { ArrowRight } from "lucide-react";
import { useState } from "react";
import { PracticeResults } from "@/components/dojo/PracticeResults";
import { PracticeRun } from "@/components/dojo/PracticeRun";
import type { DojoSound } from "@/components/dojo/useDojoAudio";
import type { LearningDomain, LearningDrill } from "@/data/dojoTypes";
import { fillText } from "@/data/i18n/uiStrings";
import { useT } from "@/lib/i18n";
import {
  TEST_SIZES,
  addAnswer,
  gradedAnswers,
  isFinished,
  type PracticeAnswer,
  type PracticeKind,
  type PracticeSet,
  type TestScope
} from "@/lib/practice";

function OptionRow<T extends string | number>({
  label,
  options,
  value,
  onChange
}: {
  label: string;
  options: Array<{ value: T; label: string }>;
  value: T;
  onChange: (value: T) => void;
}) {
  return (
    <fieldset className="md-choice-row">
      <legend>{label}</legend>
      <div>
        {options.map((option) => (
          <label key={option.value}>
            <input type="radio" name={label} checked={option.value === value} onChange={() => onChange(option.value)} />
            <span>{option.label}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

function TestSetup({ domain, onStart }: { domain: LearningDomain; onStart: (scope: TestScope, size: number) => void }) {
  const t = useT();
  const [scope, setScope] = useState<TestScope>("all");
  const [size, setSize] = useState<number>(TEST_SIZES[0]);

  return (
    <>
      <header className="md-track-head">
        <h1>{t("test")}</h1>
        <p>{t("testIntro")}</p>
      </header>
      <OptionRow
        label={t("testScope")}
        value={scope}
        onChange={setScope}
        options={[{ value: "all", label: t("allTracks") }, ...domain.tracks.map((track) => ({ value: track.id, label: track.title }))]}
      />
      <OptionRow label={t("testSize")} value={size} onChange={setSize} options={TEST_SIZES.map((item) => ({ value: item, label: String(item) }))} />
      <div className="md-actions">
        <button type="button" className="md-button strong" onClick={() => onStart(scope, size)}>
          {t("startTest")}
          <ArrowRight size={18} aria-hidden="true" />
        </button>
      </div>
    </>
  );
}

function ReviewStart({ dueCount, waiting, onStart, onDrill }: { dueCount: number; waiting: string; onStart: () => void; onDrill: () => void }) {
  const t = useT();
  return (
    <>
      <header className="md-track-head">
        <h1>{dueCount > 0 ? t("review") : t("reviewEmptyTitle")}</h1>
        <p>{dueCount > 0 ? fillText(t("reviewDue"), { count: dueCount }) : waiting}</p>
        <p>{t("reviewIntro")}</p>
      </header>
      <div className="md-actions">
        <button type="button" className="md-button strong" onClick={dueCount > 0 ? onStart : onDrill}>
          {t(dueCount > 0 ? "startReview" : "startTraining")}
          <ArrowRight size={18} aria-hidden="true" />
        </button>
      </div>
    </>
  );
}

// A review or a test from start to result. The set lives in browser storage, so a reload
// returns to the open question.
export function PracticeView({
  kind,
  domain,
  set,
  dueCount,
  waiting,
  paused,
  onSave,
  onAttempt,
  onStartReview,
  onStartTest,
  onDrill,
  onHome,
  play
}: {
  kind: PracticeKind;
  domain: LearningDomain;
  set: PracticeSet | null;
  dueCount: number;
  // Says when the next review is due.
  waiting: string;
  paused: boolean;
  onSave: (set: PracticeSet | null) => void;
  onAttempt: (drill: LearningDrill, correct: boolean) => void;
  // Without drills, the review takes whatever is due.
  onStartReview: (drills?: LearningDrill[]) => void;
  onStartTest: (scope: TestScope, size: number) => void;
  onDrill: () => void;
  onHome: () => void;
  play: (sound: DojoSound) => void;
}) {
  // The graded review question whose explanation is still on screen. It belongs to one set.
  const [read, setRead] = useState<{ seed: string; index: number } | null>(null);
  const reading = read && read.seed === set?.seed ? read.index : null;

  function restart() {
    play("tap");
    onSave(null);
  }

  function saveAnswer(index: number, answer: PracticeAnswer) {
    if (!set) return;
    const next = addAnswer(set, index, answer);
    if (next === set) return;
    onSave(next);
    for (const graded of gradedAnswers(kind, next)) {
      const drill = domain.drills.find((item) => item.id === graded.drillId);
      if (drill) onAttempt(drill, graded.correct);
    }
    if (kind === "review") setRead({ seed: set.seed, index });
  }

  if (!set) {
    return kind === "test" ? (
      <TestSetup domain={domain} onStart={onStartTest} />
    ) : (
      <ReviewStart dueCount={dueCount} waiting={waiting} onStart={() => onStartReview()} onDrill={onDrill} />
    );
  }

  const index = reading ?? set.answers.length;
  const drill = domain.drills.find((item) => item.id === set.drillIds[index]);

  if (drill && (reading !== null || !isFinished(set))) {
    return (
      <PracticeRun
        key={`${set.seed}:${index}`}
        kind={kind}
        set={set}
        index={index}
        drill={drill}
        domain={domain}
        paused={paused}
        onAnswer={saveAnswer}
        onNext={() => setRead(null)}
        onHome={onHome}
        onRestart={restart}
        play={play}
      />
    );
  }

  return (
    <PracticeResults
      kind={kind}
      set={set}
      domain={domain}
      dueCount={dueCount}
      onRetry={(drills) => onStartReview(drills)}
      onReviewMore={() => onStartReview()}
      onNewTest={restart}
      onHome={onHome}
    />
  );
}
