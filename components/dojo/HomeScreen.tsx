"use client";

import { ArrowDown, ArrowRight } from "lucide-react";
import type { ReactNode } from "react";
import { ManualList, RunningFooter, RunningHeader } from "@/components/dojo/AppShell";
import { CellMeter, getTrack, getTrackNumber, modeLabelKey } from "@/components/dojo/shared";
import { learningDomains, type DrillMode, type LearningDomain, type TrackId } from "@/data/dojoDomain";
import { fillText } from "@/data/i18n/uiStrings";
import { withBasePath } from "@/lib/basePath";
import { useT } from "@/lib/i18n";
import { isFinished, type PracticeSet } from "@/lib/practice";
import { getTrackSummary, type ProgressSnapshot } from "@/lib/training";

function PracticeRow({ title, text, count, onOpen }: { title: string; text: string; count?: string; onOpen: () => void }) {
  return (
    <li>
      <button type="button" className="md-practice-row" onClick={onOpen}>
        <strong>{title}</strong>
        <span>{text}</span>
        {count ? <b>{count}</b> : null}
        <ArrowRight size={18} aria-hidden="true" />
      </button>
    </li>
  );
}

export function HomeScreen({
  trackId,
  domain,
  mode,
  progress,
  cleared,
  dueCount,
  waiting,
  reviewSet,
  testSet,
  controls,
  notices,
  onDomainChange,
  onHome,
  onReview,
  onTest,
  onStart
}: {
  trackId: TrackId;
  domain: LearningDomain;
  mode: DrillMode;
  progress: ProgressSnapshot;
  cleared: Record<string, number>;
  dueCount: number;
  waiting: string;
  reviewSet: PracticeSet | null;
  testSet: PracticeSet | null;
  controls: ReactNode;
  notices: ReactNode;
  onDomainChange: (domainId: string) => void;
  onHome: () => void;
  onReview: () => void;
  onTest: () => void;
  onStart: (id: TrackId) => void;
}) {
  const t = useT();
  const activeTrack = getTrack(domain, trackId);
  const activeSummary = getTrackSummary(activeTrack.id, progress, domain);

  const resumeText = (set: PracticeSet) => fillText(t("resumeAt"), { done: set.answers.length, total: set.drillIds.length });
  const openReview = reviewSet && !isFinished(reviewSet) ? reviewSet : null;
  const reviewText = openReview ? resumeText(openReview) : dueCount > 0 ? fillText(t("reviewDue"), { count: dueCount }) : waiting;
  const testText = !testSet
    ? t("testDesc")
    : isFinished(testSet)
      ? fillText(t("lastResult"), {
          correct: testSet.answers.filter((answer) => answer.correct).length,
          total: testSet.answers.length
        })
      : resumeText(testSet);

  return (
    <div className="md-page md-home">
      <RunningHeader domain={domain} pageName={domain.brand.displayName.toUpperCase()} onHome={onHome} controls={controls} />
      <main id="md-main" tabIndex={-1} className="md-home-grid" aria-label={domain.home.ariaLabel}>
        <div className="md-home-main">
          {notices}
          <h1 className="md-display">
            {domain.brand.primaryName}
            <span>{domain.brand.secondaryName}</span>
          </h1>
          <button
            type="button"
            className="md-change-subject"
            onClick={() => document.getElementById("md-manuals")?.scrollIntoView({ block: "start" })}
          >
            {fillText(t("changeSubject"), { count: learningDomains.length })}
            <ArrowDown size={16} aria-hidden="true" />
          </button>
          <section className="md-section" aria-labelledby="md-desc">
            <h2 id="md-desc" className="md-section-head">
              {t("sectionDescription")}
            </h2>
            <div className="md-section-body md-prose">
              <p>
                <strong>{domain.home.welcomeTitle}</strong> {domain.home.welcomeBody}
              </p>
            </div>
          </section>

          <button type="button" className="md-continue" onClick={() => onStart(activeTrack.id)}>
            <span className="md-continue-verb">{progress.attempts > 0 ? t("continueLabel") : t("startLabel")}</span>
            <span className="md-continue-what">
              {getTrackNumber(domain, activeTrack.id)}. {activeTrack.title} · {t(modeLabelKey(mode))} {t("modeSuffix")}
            </span>
            <span className="md-continue-count">
              {activeSummary.completed}/{activeSummary.total}
            </span>
            <ArrowRight size={20} aria-hidden="true" />
          </button>

          <section className="md-section" aria-labelledby="md-practice">
            <h2 id="md-practice" className="md-section-head">
              {t("sectionPractice")}
            </h2>
            <ul className="md-practice">
              <PracticeRow title={t("review")} text={reviewText} count={dueCount > 0 ? String(dueCount) : undefined} onOpen={onReview} />
              <PracticeRow title={t("test")} text={testText} onOpen={onTest} />
            </ul>
          </section>

          <section className="md-section" aria-labelledby="md-tracks">
            <h2 id="md-tracks" className="md-section-head">
              {t("sectionTracks")}
            </h2>
            <ol className="md-tracks" aria-label={`${domain.subject.adjective} ${t("trainingDojos")}`}>
              {domain.home.cards.map((card) => {
                const track = getTrack(domain, card.id);
                const summary = getTrackSummary(card.id, progress, domain);
                return (
                  <li key={card.id}>
                    <button type="button" className={card.id === trackId ? "md-track active" : "md-track"} onClick={() => onStart(card.id)}>
                      <span className="md-track-num">{getTrackNumber(domain, card.id)}</span>
                      <span className="md-mark">{card.mark}</span>
                      <span className="md-track-text">
                        <strong>{track.title}</strong>
                        <small>
                          {track.level} · {summary.total} {t("drillsUnit")} · {card.summary}
                        </small>
                      </span>
                      <span className="md-track-meter">
                        <CellMeter percent={summary.percent} label={`${summary.completed}/${summary.total} ${t("drillsDone")}`} />
                        <small>
                          {summary.completed}/{summary.total}
                        </small>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>
          </section>
        </div>

        <aside className="md-home-aside">
          <section className="md-section" aria-labelledby="md-manuals">
            <h2 id="md-manuals" className="md-section-head">
              {t("sectionManuals")}
            </h2>
            <ManualList domain={domain} cleared={cleared} onSelect={onDomainChange} />
          </section>
          <figure className="md-figure">
            <img src={withBasePath("/art/manual-figure.webp")} width={960} height={640} alt={t("figureAlt")} loading="lazy" decoding="async" />
          </figure>
        </aside>
      </main>
      <RunningFooter domain={domain} />
    </div>
  );
}
