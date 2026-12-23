"use client";

import { ArrowRight, BarChart3, Check, Flame, Lock, RotateCcw, TrendingUp, Trophy } from "lucide-react";
import { useState, type KeyboardEvent } from "react";
import { CellMeter, getTrackNumber, modeLabelKey } from "@/components/dojo/shared";
import { getTrackMark, type LearningDomain } from "@/data/dojoDomain";
import { fillText, type UiStringKey } from "@/data/i18n/uiStrings";
import { withBasePath } from "@/lib/basePath";
import { formatDue, useLanguage, useT } from "@/lib/i18n";
import { getAccuracy, getScheduledReviews, getTrackSummary, getUnlockedAchievements, type ProgressSnapshot } from "@/lib/training";

type ProgressTab = "statistics" | "review" | "streak" | "achievements";

const achievementDefs: Array<{ key: keyof LearningDomain["achievements"]; nameKey: UiStringKey; descKey: UiStringKey }> = [
  { key: "firstClear", nameKey: "achFirstClear", descKey: "achFirstClearDesc" },
  { key: "eightClears", nameKey: "achEightClears", descKey: "achEightClearsDesc" },
  { key: "allTracksStarted", nameKey: "achAllTracksStarted", descKey: "achAllTracksStartedDesc" },
  { key: "streakFive", nameKey: "achStreakFive", descKey: "achStreakFiveDesc" },
  { key: "highAccuracy", nameKey: "achHighAccuracy", descKey: "achHighAccuracyDesc" },
  { key: "fullMastery", nameKey: "achFullMastery", descKey: "achFullMasteryDesc" }
];

function StatTable({ rows, label }: { rows: Array<[string, string | number]>; label: string }) {
  return (
    <dl className="md-stat-table" aria-label={label}>
      {rows.map(([name, value]) => (
        <div key={name}>
          <dt>{name}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}

function ProgressTabsBar({ tab, onSelect }: { tab: ProgressTab; onSelect: (next: ProgressTab) => void }) {
  const t = useT();
  const tabs: Array<{ id: ProgressTab; labelKey: UiStringKey; Icon: typeof TrendingUp }> = [
    { id: "statistics", labelKey: "tabStats", Icon: TrendingUp },
    { id: "review", labelKey: "review", Icon: RotateCcw },
    { id: "streak", labelKey: "tabStreak", Icon: Flame },
    { id: "achievements", labelKey: "tabAchievements", Icon: Trophy }
  ];

  // Tabs are one stop in the tab order; arrow keys move between them.
  function handleKeys(event: KeyboardEvent<HTMLDivElement>) {
    const offset = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
    if (offset === 0) return;
    event.preventDefault();
    const index = tabs.findIndex((item) => item.id === tab);
    const next = tabs[(index + offset + tabs.length) % tabs.length].id;
    onSelect(next);
    document.getElementById(`md-tab-${next}`)?.focus();
  }

  return (
    <div className="md-flags" role="tablist" aria-label={t("progressViews")} onKeyDown={handleKeys}>
      {tabs.map(({ id, labelKey, Icon }) => (
        <button
          type="button"
          role="tab"
          id={`md-tab-${id}`}
          aria-controls="md-tab-panel"
          tabIndex={tab === id ? 0 : -1}
          aria-selected={tab === id}
          className={tab === id ? "active" : undefined}
          key={id}
          onClick={() => onSelect(id)}
        >
          <Icon size={16} aria-hidden="true" />
          <span>{t(labelKey)}</span>
        </button>
      ))}
    </div>
  );
}

function EmptyProgress({ onStart }: { onStart: () => void }) {
  const t = useT();
  return (
    <section className="md-empty" aria-labelledby="md-empty-title">
      <img src={withBasePath("/art/empty-notebook.webp")} width={480} height={480} alt={t("emptyFigureAlt")} loading="lazy" decoding="async" />
      <div>
        <h2 id="md-empty-title">{t("emptyProgressTitle")}</h2>
        <p>{t("emptyProgressBody")}</p>
        <button type="button" className="md-continue compact" onClick={onStart}>
          <span className="md-continue-verb">{t("startTraining")}</span>
          <ArrowRight size={18} aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}

function StatisticsPanel({ domain, progress }: { domain: LearningDomain; progress: ProgressSnapshot }) {
  const t = useT();
  const totalDrills = domain.drills.length;
  const completed = progress.completedIds.length;
  const overallPercent = totalDrills === 0 ? 0 : Math.round((completed / totalDrills) * 100);

  return (
    <div className="md-panel">
      <StatTable
        label={t("overallStatistics")}
        rows={[
          [t("xp"), progress.xp],
          [t("attempts"), progress.attempts],
          [t("correct"), progress.correct],
          [t("accuracy"), `${getAccuracy(progress)}%`],
          [t("cleared"), `${completed}/${totalDrills}`],
          [t("complete"), `${overallPercent}%`]
        ]}
      />
      <section className="md-section" aria-labelledby="md-track-completion">
        <h2 id="md-track-completion" className="md-section-head">
          {t("tracksHeading")}
        </h2>
        <ol className="md-tracks static">
          {domain.tracks.map((track) => {
            const summary = getTrackSummary(track.id, progress, domain);
            return (
              <li key={track.id}>
                <div className="md-track">
                  <span className="md-track-num">{getTrackNumber(domain, track.id)}</span>
                  <span className="md-mark">{getTrackMark(domain, track.id)}</span>
                  <span className="md-track-text">
                    <strong>{track.title}</strong>
                    <small>{track.level}</small>
                  </span>
                  <span className="md-track-meter">
                    <CellMeter percent={summary.percent} label={`${summary.completed}/${summary.total} ${t("drillsDone")}`} />
                    <small>
                      {summary.completed}/{summary.total}
                    </small>
                  </span>
                </div>
              </li>
            );
          })}
        </ol>
      </section>
    </div>
  );
}

function StreakPanel({ progress }: { progress: ProgressSnapshot }) {
  const t = useT();
  return (
    <div className="md-panel md-streak">
      <p className="md-streak-figure" aria-label={`${t("currentStreakAria")}: ${progress.streak}`}>
        <Flame size={36} aria-hidden="true" />
        <strong>{progress.streak}</strong>
        <span>{t("currentStreakLabel")}</span>
      </p>
      <StatTable
        label={t("streakStatistics")}
        rows={[
          [t("current"), progress.streak],
          [t("best"), progress.bestStreak],
          [t("attempts"), progress.attempts],
          [t("correct"), progress.correct]
        ]}
      />
    </div>
  );
}

function AchievementsPanel({ domain, progress }: { domain: LearningDomain; progress: ProgressSnapshot }) {
  const t = useT();
  const unlocked = new Set(getUnlockedAchievements(progress, domain));

  return (
    <ul className="md-panel md-achievements" aria-label={t("achievementsAria")}>
      {achievementDefs.map(({ key, nameKey, descKey }) => {
        const isUnlocked = unlocked.has(domain.achievements[key]);
        const Icon = isUnlocked ? Check : Lock;
        return (
          <li className={isUnlocked ? "unlocked" : undefined} key={key}>
            <Icon size={16} aria-hidden="true" />
            <strong>{t(nameKey)}</strong>
            <span>{t(descKey)}</span>
            <em>{isUnlocked ? t("unlocked") : t("locked")}</em>
          </li>
        );
      })}
    </ul>
  );
}

function ReviewPanel({ domain, progress, waiting, onReview }: { domain: LearningDomain; progress: ProgressSnapshot; waiting: string; onReview: () => void }) {
  const t = useT();
  const { lang } = useLanguage();
  const [now] = useState(() => Date.now());
  const scheduled = getScheduledReviews(progress, domain);
  const dueCount = scheduled.filter((item) => item.due <= now).length;

  return (
    <div className="md-panel">
      <div className="md-notice">
        <p>{dueCount > 0 ? fillText(t("reviewDue"), { count: dueCount }) : waiting}</p>
        {dueCount > 0 ? (
          <button type="button" onClick={onReview}>
            {t("startReview")}
            <ArrowRight size={16} aria-hidden="true" />
          </button>
        ) : null}
      </div>
      {scheduled.length > 0 ? (
        <ol className="md-schedule">
          {scheduled.map(({ drill, due }) => (
            <li key={drill.id}>
              <strong>{drill.concept}</strong>
              <span>
                {t(modeLabelKey(drill.mode))} · {fillText(t("missCount"), { count: progress.misses[drill.id] ?? 0 })}
              </span>
              <em className={due <= now ? "due" : undefined}>{due <= now ? t("dueNow") : formatDue(due, now, lang)}</em>
            </li>
          ))}
        </ol>
      ) : null}
    </div>
  );
}

export function ProgressView({
  domain,
  progress,
  waiting,
  onStart,
  onReview
}: {
  domain: LearningDomain;
  progress: ProgressSnapshot;
  waiting: string;
  onStart: () => void;
  onReview: () => void;
}) {
  const t = useT();
  const [tab, setTab] = useState<ProgressTab>("statistics");

  return (
    <>
      <header className="md-track-head">
        <h1>
          <span className="md-mark">
            <BarChart3 size={20} aria-hidden="true" />
          </span>
          {t("progress")}
        </h1>
      </header>
      {progress.attempts === 0 ? (
        <EmptyProgress onStart={onStart} />
      ) : (
        <>
          <ProgressTabsBar tab={tab} onSelect={setTab} />
          <div role="tabpanel" id="md-tab-panel" aria-labelledby={`md-tab-${tab}`}>
            {tab === "statistics" ? <StatisticsPanel domain={domain} progress={progress} /> : null}
            {tab === "review" ? <ReviewPanel domain={domain} progress={progress} waiting={waiting} onReview={onReview} /> : null}
            {tab === "streak" ? <StreakPanel progress={progress} /> : null}
            {tab === "achievements" ? <AchievementsPanel domain={domain} progress={progress} /> : null}
          </div>
        </>
      )}
    </>
  );
}
