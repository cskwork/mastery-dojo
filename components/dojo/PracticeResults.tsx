"use client";

import { ArrowRight } from "lucide-react";
import { CellMeter, getTrack, getTrackNumber, renderInline } from "@/components/dojo/shared";
import { getTrackMark, type LearningDomain, type LearningDrill } from "@/data/dojoDomain";
import { fillText } from "@/data/i18n/uiStrings";
import { useT } from "@/lib/i18n";
import { missedDrills, scoreByTrack, type PracticeKind, type PracticeSet } from "@/lib/practice";
import { gapPhrase, labelFor } from "@/lib/question";

export function PracticeResults({
  kind,
  set,
  domain,
  dueCount,
  onRetry,
  onReviewMore,
  onNewTest,
  onHome
}: {
  kind: PracticeKind;
  set: PracticeSet;
  domain: LearningDomain;
  dueCount: number;
  onRetry: (drills: LearningDrill[]) => void;
  onReviewMore: () => void;
  onNewTest: () => void;
  onHome: () => void;
}) {
  const t = useT();
  const missed = missedDrills(set, domain);
  const total = set.answers.length;
  const correct = total - missed.length;

  return (
    <>
      <header className="md-track-head">
        <h1>{t(kind)}</h1>
      </header>
      <p className="md-score">
        <strong>
          {correct}
          <span>/{total}</span>
        </strong>
        <span>{fillText(t("resultScore"), { correct, total })}</span>
      </p>
      <div className="md-actions">
        {missed.length > 0 ? (
          <button type="button" className="md-button strong" onClick={() => onRetry(missed.map((item) => item.drill))}>
            {fillText(t("retryMissed"), { count: missed.length })}
            <ArrowRight size={18} aria-hidden="true" />
          </button>
        ) : null}
        {kind === "review" && dueCount > missed.length ? (
          <button type="button" className="md-button" onClick={onReviewMore}>
            {fillText(t("nextReview"), { count: dueCount })}
          </button>
        ) : null}
        {kind === "test" ? (
          <button type="button" className="md-button" onClick={onNewTest}>
            {t("newTest")}
          </button>
        ) : null}
        <button type="button" className="md-button" onClick={onHome}>
          {t("home")}
        </button>
      </div>

      <section className="md-section" aria-labelledby="md-result-tracks">
        <h2 id="md-result-tracks" className="md-section-head">
          {t("resultByTrack")}
        </h2>
        <ol className="md-tracks static">
          {scoreByTrack(set, domain).map((score) => (
            <li key={score.trackId}>
              <div className="md-track">
                <span className="md-track-num">{getTrackNumber(domain, score.trackId)}</span>
                <span className="md-mark">{getTrackMark(domain, score.trackId)}</span>
                <span className="md-track-text">
                  <strong>{getTrack(domain, score.trackId).title}</strong>
                </span>
                <span className="md-track-meter">
                  <CellMeter percent={(score.correct / score.total) * 100} label={`${score.correct}/${score.total} ${t("correct")}`} />
                  <small>
                    {score.correct}/{score.total}
                  </small>
                </span>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="md-section" aria-labelledby="md-result-missed">
        <h2 id="md-result-missed" className="md-section-head">
          {t("resultMissed")}
        </h2>
        {missed.length === 0 ? <p className="md-prose">{t("resultPerfect")}</p> : null}
        <ol className="md-missed">
          {missed.map(({ drill, answer }) => (
            <li key={drill.id}>
              <h3>{renderInline(drill.prompt)}</h3>
              {drill.mode === "debug" && drill.scenario ? <p className="md-scenario">{renderInline(drill.scenario)}</p> : null}
              {drill.missing ? <pre className="md-code">{gapPhrase(drill)}</pre> : null}
              {drill.code ? <pre className="md-code">{drill.code}</pre> : null}
              <dl>
                <div>
                  <dt>{t("yourAnswer")}</dt>
                  <dd className="miss">{answer.value ? renderInline(labelFor(drill, answer.value)) : t("noAnswer")}</dd>
                </div>
                <div>
                  <dt>{t("rightAnswer")}</dt>
                  <dd className="correct">{renderInline(labelFor(drill, drill.answer))}</dd>
                </div>
              </dl>
              {drill.choiceNotes?.[answer.value] ? <p>{renderInline(drill.choiceNotes[answer.value])}</p> : null}
              <p>{renderInline(drill.explanation)}</p>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
