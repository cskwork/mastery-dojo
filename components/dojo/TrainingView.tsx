"use client";

import { ArrowRight } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { solvedNote, typedNote } from "@/components/dojo/answerNotes";
import { QuestionBlock, noFeedback, type Feedback, type OptionState } from "@/components/dojo/QuestionBlock";
import { getTrack, modeLabelKey, modeOptions } from "@/components/dojo/shared";
import type { DojoSound } from "@/components/dojo/useDojoAudio";
import { useDrillKeys } from "@/components/dojo/useDrillKeys";
import { getTrackMark, type DrillMode, type LearningDomain, type LearningDrill, type TrackId } from "@/data/dojoDomain";
import { fillText } from "@/data/i18n/uiStrings";
import { readItem, writeItem } from "@/lib/browserStore";
import { useT } from "@/lib/i18n";
import { placeStorageKey, resumePlace, serializePlace } from "@/lib/place";
import { presentDrill } from "@/lib/question";
import {
  countCleared,
  evaluateAnswer,
  findNextOpenMode,
  getAccuracy,
  getNextDrill,
  getTrackDrills,
  getTrackSummary,
  isBlankAnswer,
  normalizeAnswer,
  type ProgressSnapshot
} from "@/lib/training";

type Outcome = "open" | "solved" | "revealed";

function ModeFlags({ activeMode, domain, onModeChange }: { activeMode: DrillMode; domain: LearningDomain; onModeChange: (mode: DrillMode) => void }) {
  const t = useT();
  return (
    <div className="md-flags" role="group" aria-label={domain.training.modeLabel}>
      {modeOptions.map((mode) => (
        <button
          type="button"
          className={activeMode === mode.id ? "active" : undefined}
          aria-pressed={activeMode === mode.id}
          key={mode.id}
          onClick={() => onModeChange(mode.id)}
        >
          <span>{t(mode.labelKey)}</span>
          <code>{mode.flag}</code>
        </button>
      ))}
    </div>
  );
}

type TrainingViewProps = {
  trackId: TrackId;
  domain: LearningDomain;
  mode: DrillMode;
  progress: ProgressSnapshot;
  paused: boolean;
  onHome: () => void;
  onOpenMode: (trackId: TrackId, mode: DrillMode) => void;
  onAttempt: (drill: LearningDrill, correct: boolean, firstTry: boolean) => void;
  play: (sound: DojoSound) => void;
};

export function TrainingView({ trackId, domain, mode, progress, paused, onHome, onOpenMode, onAttempt, play }: TrainingViewProps) {
  const t = useT();
  const modeDrills = useMemo(() => getTrackDrills(trackId, mode, domain), [trackId, domain, mode]);
  // The drill on screen is fixed when it opens, so saving an answer cannot swap it.
  const [showing, setShowing] = useState(() =>
    resumePlace(readItem(placeStorageKey(domain.id)), trackId, mode, progress, domain, String(Date.now()))
  );
  const [answer, setAnswer] = useState("");
  const [tried, setTried] = useState<string[]>([]);
  const [outcome, setOutcome] = useState<Outcome>("open");
  const [notice, setNotice] = useState<"empty" | "repeat" | "miss" | null>(null);
  // The answer that was checked last, which the feedback is about.
  const [checked, setChecked] = useState("");
  const [hintVisible, setHintVisible] = useState(false);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const drill = modeDrills.find((item) => item.id === showing.drillId) ?? modeDrills[0];
  const question = useMemo(() => presentDrill(drill, showing.seed), [drill, showing.seed]);
  const track = getTrack(domain, trackId);
  const cleared = countCleared(modeDrills, progress);
  const closed = outcome !== "open";
  // Several exact words are only fair to ask for with their first letters. Nothing is left to hint then.
  const lettersGiven = drill.mode === "input" && (!!question.phrase || (question.answerLabel.includes(" ") && !!question.scenario));
  const canReveal = !closed && (hintVisible || lettersGiven || tried.length > 0);
  const canSkip = closed || (drill.mode !== "input" && tried.length > 0);

  useEffect(() => {
    const key = placeStorageKey(domain.id);
    writeItem(key, serializePlace(readItem(key), trackId, mode, showing));
  }, [domain.id, trackId, mode, showing]);

  // Put the caret in the answer field on pointer devices; on touch screens this would
  // pop the keyboard over the question.
  useEffect(() => {
    if (drill.mode !== "input" || closed) return;
    if (window.matchMedia("(pointer: fine)").matches) inputRef.current?.focus();
  }, [drill.id, drill.mode, closed]);

  function submitAnswer(value: string) {
    if (closed) return;
    const key = drill.mode !== "input" ? value : drill.exactCase ? value.trim() : normalizeAnswer(value);
    if (isBlankAnswer(value)) {
      play("tap");
      setNotice("empty");
      inputRef.current?.focus();
      return;
    }
    if (tried.includes(key)) {
      setNotice("repeat");
      return;
    }

    const correct = evaluateAnswer(drill, value);
    play(correct ? "success" : "miss");
    onAttempt(drill, correct, tried.length === 0);
    if (correct) setOutcome("solved");
    else setTried([...tried, key]);
    setChecked(value);
    setNotice(correct ? null : "miss");
  }

  function chooseAnswer(value: string) {
    if (closed || tried.includes(value)) return;
    setAnswer(value);
    submitAnswer(value);
  }

  function help() {
    if (closed) return;
    play("tap");
    if (!canReveal) {
      setHintVisible(true);
      setNotice(null);
      return;
    }
    // Reading the answer counts as one miss, so the drill comes back in the review.
    if (tried.length === 0) onAttempt(drill, false, true);
    setOutcome("revealed");
    setNotice(null);
  }

  function advance() {
    play("confirm");
    setShowing({ drillId: getNextDrill(trackId, mode, progress, domain, drill.id).id, seed: String(Date.now()) });
    setAnswer("");
    setTried([]);
    setOutcome("open");
    setNotice(null);
    setHintVisible(false);
  }

  useDrillKeys({ mode: drill.mode, choiceCount: question.options.length, solved: closed, paused }, (action) => {
    if (action.type === "choose") chooseAnswer(question.options[action.index].value);
    else if (action.type === "hint") help();
    else if (action.type === "next") advance();
    else if (canSkip) advance();
    else submitAnswer(drill.mode === "input" ? answer : "");
  });

  // A typed question already shows its description, so its hint is the first letters.
  const hintText = drill.mode === "input" && question.scenario ? t("initialsShown") : question.hint;

  function currentFeedback(): Feedback {
    if (outcome === "solved") return { tone: "correct", label: t("feedbackCorrect"), text: drill.explanation, more: solvedNote(t, question, checked) };
    if (outcome === "revealed") return { tone: "hint", label: t("feedbackRevealed"), text: drill.explanation };
    if (notice === "miss") {
      const typed = drill.mode === "input";
      const note = typed ? typedNote(t, question, checked) : drill.choiceNotes?.[checked];
      // The reason belongs to the chosen option. The hint says what the question is about.
      const about = typed || hintText === note ? "" : `${hintText} `;
      return { tone: "miss", label: t("feedbackMiss"), text: note ?? (lettersGiven ? t("shapeMiss") : hintText), more: about + t(typed ? "afterMissTyped" : "afterMiss") };
    }
    if (notice === "empty") return { tone: "empty", label: t("feedbackEmpty"), text: t("emptyAnswer") };
    if (notice === "repeat") return { tone: "empty", label: t("feedbackRepeat"), text: t("repeatAnswer") };
    return hintVisible ? { tone: "hint", label: t("hint"), text: hintText } : noFeedback;
  }

  function optionState(value: string): OptionState {
    if (closed && value === drill.answer) return "correct";
    return tried.includes(value) ? "miss" : "";
  }

  const next = cleared === modeDrills.length ? findNextOpenMode(trackId, mode, progress, domain) : null;
  const keyHint = closed ? t("keyHintsSolved") : canSkip ? t("keyHintsMissed") : drill.mode === "input" ? t("keyHintsInput") : t("keyHints");

  return (
    <>
      <header className="md-track-head md-drill-head">
        <h1>
          <span className="md-mark">{getTrackMark(domain, track.id)}</span>
          {track.title}
        </h1>
        <ModeFlags
          activeMode={mode}
          domain={domain}
          onModeChange={(nextMode) => {
            play("tap");
            onOpenMode(trackId, nextMode);
          }}
        />
      </header>
      {cleared === modeDrills.length ? (
        <div className="md-notice">
          <p>{next ? fillText(t("modeCleared"), { count: modeDrills.length }) : t("domainCleared")}</p>
          {next ? (
            <button type="button" onClick={() => onOpenMode(next.trackId, next.mode)}>
              {fillText(t("goToNext"), { what: `${getTrack(domain, next.trackId).title} · ${t(modeLabelKey(next.mode))}` })}
              <ArrowRight size={16} aria-hidden="true" />
            </button>
          ) : null}
        </div>
      ) : null}
      <QuestionBlock
        question={question}
        facts={[
          [t("drill"), `${modeDrills.indexOf(drill) + 1}/${modeDrills.length}`],
          [t("cleared"), cleared],
          [t("level"), drill.level]
        ]}
        answer={answer}
        locked={closed}
        showInitials={hintVisible || lettersGiven || tried.length > 0}
        showAnswer={outcome === "revealed"}
        optionState={optionState}
        isOptionSpent={(value) => tried.includes(value)}
        feedback={currentFeedback()}
        inputRef={inputRef}
        onAnswer={setAnswer}
        onChoose={chooseAnswer}
        onSubmit={() => (closed ? advance() : submitAnswer(answer))}
      />
      <div className="md-statusbar">
        <dl className="md-status-stats" aria-label={domain.training.progressLabel}>
          <div>
            <dt>{t("xp")}</dt>
            <dd>{progress.xp}</dd>
          </div>
          <div>
            <dt>{t("streak")}</dt>
            <dd>{progress.streak}</dd>
          </div>
          <div>
            <dt>{t("accuracy")}</dt>
            <dd>{getAccuracy(progress)}%</dd>
          </div>
          <div>
            <dt>{t("complete")}</dt>
            <dd>{getTrackSummary(trackId, progress, domain).percent}%</dd>
          </div>
        </dl>
        <span className="md-keyhint">{keyHint}</span>
        <div className="md-status-actions">
          <button type="button" className="md-status-home" onClick={onHome}>
            {domain.training.actions.home}
          </button>
          <button type="button" disabled={closed} onClick={help}>
            {canReveal || outcome === "revealed" ? t("revealAnswer") : domain.training.actions.hint}
          </button>
          {drill.mode === "input" && !closed ? (
            <button type="button" className="primary" onClick={() => submitAnswer(answer)}>
              {domain.training.actions.check}
            </button>
          ) : (
            // Choosing an option already checks it, so this button only ever moves on. A miss is
            // already in the review, so it does not hold the learner back.
            <button type="button" className="primary" disabled={!canSkip} onClick={advance}>
              {domain.training.actions.next}
            </button>
          )}
        </div>
      </div>
    </>
  );
}
