"use client";

import {
  BarChart3,
  ClipboardCheck,
  Github,
  Home,
  Languages,
  Moon,
  PanelLeftClose,
  PanelLeftOpen,
  RotateCcw,
  Settings,
  Sun,
  Volume2,
  VolumeX
} from "lucide-react";
import type { ReactNode } from "react";
import { getTrackMark, learningDomains, type LearningDomain, type TrackId } from "@/data/dojoDomain";
import { LANGUAGE_NAMES, otherLanguage, useLanguage, useT } from "@/lib/i18n";
import { subjectLabel } from "@/lib/localize";
import type { View } from "@/lib/route";
import { getTrackSummary, type ProgressSnapshot } from "@/lib/training";

const SOURCE_URL = "https://github.com/cskwork/mastery-dojo";
const KANADOJO_URL = "https://github.com/lingdojo/kana-dojo";

export type ThemeMode = "dark" | "light";

export function HeaderControls({
  soundEnabled,
  theme,
  onToggleTheme,
  onToggleSound,
  onOpenSettings
}: {
  soundEnabled: boolean;
  theme: ThemeMode;
  onToggleTheme: () => void;
  onToggleSound: () => void;
  onOpenSettings: () => void;
}) {
  const SoundIcon = soundEnabled ? Volume2 : VolumeX;
  const ThemeIcon = theme === "dark" ? Sun : Moon;
  const t = useT();
  const { lang, toggleLang } = useLanguage();

  return (
    <div className="md-controls" role="group" aria-label={t("displayControls")}>
      <button type="button" className="md-lang" lang={otherLanguage(lang)} onClick={toggleLang}>
        <Languages size={16} aria-hidden="true" />
        <span>{LANGUAGE_NAMES[otherLanguage(lang)]}</span>
      </button>
      <button type="button" aria-label={t("toggleTheme")} onClick={onToggleTheme}>
        <ThemeIcon size={17} aria-hidden="true" />
      </button>
      <button type="button" aria-label={t("toggleSound")} onClick={onToggleSound} aria-pressed={soundEnabled}>
        <SoundIcon size={17} aria-hidden="true" />
      </button>
      <button type="button" aria-label={t("openSettings")} onClick={onOpenSettings}>
        <Settings size={17} aria-hidden="true" />
      </button>
    </div>
  );
}

export function RunningHeader({
  domain,
  pageName,
  indexOpen,
  showIndexToggle,
  onToggleIndex,
  onHome,
  controls
}: {
  domain: LearningDomain;
  pageName: string;
  indexOpen?: boolean;
  showIndexToggle?: boolean;
  onToggleIndex?: () => void;
  onHome: () => void;
  controls: ReactNode;
}) {
  const t = useT();
  const IndexIcon = indexOpen ? PanelLeftClose : PanelLeftOpen;

  return (
    <header className="md-running-head">
      <div className="md-head-left">
        {showIndexToggle ? (
          <button
            type="button"
            className="md-index-toggle"
            aria-expanded={indexOpen}
            aria-controls="md-index"
            aria-label={indexOpen ? t("closeIndex") : t("openIndex")}
            onClick={onToggleIndex}
          >
            <IndexIcon size={17} aria-hidden="true" />
            <span>{t("index")}</span>
          </button>
        ) : null}
        <button type="button" className="md-page-name" onClick={onHome} aria-label={`${t("home")} · ${domain.brand.displayName}`}>
          {pageName}
        </button>
      </div>
      <span className="md-head-title">{t("manualTitle")}</span>
      {controls}
    </header>
  );
}

export function ManualList({
  domain,
  compact = false,
  cleared,
  onSelect
}: {
  domain: LearningDomain;
  compact?: boolean;
  // Cleared drills by domain id; domains without any show no number.
  cleared?: Record<string, number>;
  onSelect: (domainId: string) => void;
}) {
  const t = useT();
  const { lang } = useLanguage();
  return (
    <ul className={compact ? "md-manuals compact" : "md-manuals"} aria-label={t("learningDomains")}>
      {learningDomains.map((item) => {
        const mark = item.home.cards[0]?.mark ?? item.subject.name.slice(0, 3);
        const active = item.id === domain.id;
        return (
          <li key={item.id}>
            <button type="button" className={active ? "active" : undefined} aria-pressed={active} onClick={() => onSelect(item.id)}>
              <span className="md-mark">{mark}</span>
              <strong>{item.brand.displayName}</strong>
              <small>{subjectLabel(item, lang)}</small>
              {cleared?.[item.id] ? (
                <span className="md-manual-count" aria-label={`${cleared[item.id]}/${item.drills.length} ${t("drillsDone")}`}>
                  {cleared[item.id]}/{item.drills.length}
                </span>
              ) : null}
            </button>
          </li>
        );
      })}
    </ul>
  );
}

export function RunningFooter({ domain }: { domain: LearningDomain }) {
  const t = useT();
  return (
    <footer className="md-running-foot">
      <nav aria-label={t("sectionSeeAlso")}>
        <a href={SOURCE_URL} target="_blank" rel="noreferrer">
          <Github size={14} aria-hidden="true" />
          {t("sourceCode")}
        </a>
        <a href={KANADOJO_URL} target="_blank" rel="noreferrer">
          {t("kanaCredit")}
        </a>
      </nav>
      <span>{domain.footer.meta}</span>
    </footer>
  );
}

function IndexPanel({
  trackId,
  domain,
  view,
  progress,
  dueCount,
  soundEnabled,
  open,
  onDomainChange,
  onNavigate,
  onSelectTrack,
  onToggleSound
}: IndexPanelProps) {
  const t = useT();
  const SoundIcon = soundEnabled ? Volume2 : VolumeX;
  const pages: Array<{ view: View; label: string; Icon: typeof Home; count?: number }> = [
    { view: "home", label: t("home"), Icon: Home },
    { view: "review", label: t("review"), Icon: RotateCcw, count: dueCount },
    { view: "test", label: t("test"), Icon: ClipboardCheck },
    { view: "progress", label: t("progress"), Icon: BarChart3 }
  ];

  return (
    <nav id="md-index" className={open ? "md-index open" : "md-index"} aria-label={domain.training.sidebarLabel} inert={!open}>
      <ul className="md-index-list">
        {pages.map(({ view: page, label, Icon, count }) => (
          <li key={page}>
            <button
              type="button"
              className={view === page ? "active" : undefined}
              aria-current={view === page ? "page" : undefined}
              onClick={() => onNavigate(page)}
            >
              <Icon size={16} aria-hidden="true" />
              <span>{label}</span>
              {count ? <small>{count}</small> : null}
            </button>
          </li>
        ))}
      </ul>
      <h2 className="md-section-head">{t("sectionTracks")}</h2>
      <ul className="md-index-list">
        {domain.tracks.map((track) => {
          const summary = getTrackSummary(track.id, progress, domain);
          const active = view === "drill" && trackId === track.id;
          return (
            <li key={track.id}>
              <button
                type="button"
                className={active ? "active" : undefined}
                aria-current={active ? "page" : undefined}
                onClick={() => onSelectTrack(track.id)}
              >
                <span className="md-mark">{getTrackMark(domain, track.id)}</span>
                <span>{track.title}</span>
                <small>
                  {summary.completed}/{summary.total}
                </small>
              </button>
            </li>
          );
        })}
      </ul>
      <h2 className="md-section-head">{t("sectionManuals")}</h2>
      <ManualList compact domain={domain} onSelect={onDomainChange} />
      <ul className="md-index-list">
        <li>
          <button type="button" onClick={onToggleSound} aria-pressed={soundEnabled}>
            <SoundIcon size={16} aria-hidden="true" />
            <span>{t("sound")}</span>
            <small>{soundEnabled ? t("on") : t("off")}</small>
          </button>
        </li>
      </ul>
    </nav>
  );
}

type IndexPanelProps = {
  trackId: TrackId;
  domain: LearningDomain;
  view: View;
  progress: ProgressSnapshot;
  dueCount: number;
  soundEnabled: boolean;
  open: boolean;
  onDomainChange: (domainId: string) => void;
  onNavigate: (view: View) => void;
  onSelectTrack: (id: TrackId) => void;
  onToggleSound: () => void;
};

// Frame of every screen except home: running header, index column, and the page itself.
export function AppShell({
  pageName,
  controls,
  footer = false,
  onToggleIndex,
  children,
  ...index
}: IndexPanelProps & {
  pageName: string;
  controls: ReactNode;
  footer?: boolean;
  onToggleIndex: () => void;
  children: ReactNode;
}) {
  const t = useT();
  const { domain, open } = index;

  return (
    <div className="md-page md-app">
      <RunningHeader
        domain={domain}
        pageName={pageName}
        indexOpen={open}
        showIndexToggle
        onToggleIndex={onToggleIndex}
        onHome={() => index.onNavigate("home")}
        controls={controls}
      />
      <div className={open ? "md-app-grid index-open" : "md-app-grid"}>
        {open ? <button type="button" className="md-scrim" aria-label={t("closeIndex")} onClick={onToggleIndex} /> : null}
        <IndexPanel {...index} />
        <main id="md-main" tabIndex={-1} className="md-main">
          {children}
        </main>
      </div>
      {footer ? <RunningFooter domain={domain} /> : null}
    </div>
  );
}
