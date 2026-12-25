"use client";

import { useEffect, useMemo, useState } from "react";
import { AppShell, HeaderControls, type ThemeMode } from "@/components/dojo/AppShell";
import { HomeScreen } from "@/components/dojo/HomeScreen";
import { PracticeView } from "@/components/dojo/PracticeView";
import { ProgressView } from "@/components/dojo/ProgressView";
import { SettingsDialog } from "@/components/dojo/SettingsDialog";
import { getTrackNumber } from "@/components/dojo/shared";
import { TrainingView } from "@/components/dojo/TrainingView";
import { useDojoAudio } from "@/components/dojo/useDojoAudio";
import { useDomainProgress } from "@/components/dojo/useDomainProgress";
import { defaultDomain, getDomainById, learningDomains, type LearningDrill, type TrackId } from "@/data/dojoDomain";
import { fillText, t as translate, type UiStringKey } from "@/data/i18n/uiStrings";
import { useBrowserLanguage, useLocationHash, useStorageBlocked, useStored, useStoredTexts, writeItem } from "@/lib/browserStore";
import {
  DEFAULT_LANGUAGE,
  LANGUAGE_STORAGE_KEY,
  LanguageContext,
  formatDue,
  isLanguage,
  languageForBrowser,
  otherLanguage,
  type Language
} from "@/lib/i18n";
import { localizeDomain } from "@/lib/localize";
import {
  REVIEW_SET_SIZE,
  isFinished,
  parsePracticeSet,
  pickTestDrills,
  practiceStorageKey,
  startSet,
  type PracticeKind,
  type PracticeSet,
  type TestScope
} from "@/lib/practice";
import { parseProgress } from "@/lib/progress";
import { formatRoute, parseRoute, type View } from "@/lib/route";
import { SESSION_STORAGE_KEY, defaultSession, parseSession, serializeSession, type DojoSession } from "@/lib/session";
import { siteTitle } from "@/lib/site";
import { countCleared, getDueDrills, getScheduledReviews } from "@/lib/training";

const THEME_STORAGE_KEY = "dojo-theme";
const WIDE_SCREEN = "(min-width: 1024px)";

const parseTheme = (raw: string | null): ThemeMode => (raw === "light" ? "light" : "dark");
const parseLanguage = (raw: string | null): Language | null => (isLanguage(raw) ? raw : null);
const parseLastSession = (raw: string | null) => parseSession(raw, learningDomains);
const progressKeys = learningDomains.map((domain) => domain.storageKey);

export function MasteryDojoApp() {
  // The URL decides domain and screen; the saved session fills in what it leaves open.
  const hash = useLocationHash();
  const route = useMemo(() => parseRoute(hash, learningDomains), [hash]);
  const lastSession = useStored(SESSION_STORAGE_KEY, parseLastSession);
  const domainId = route.domainId ?? lastSession?.domainId ?? defaultDomain.id;
  const session = lastSession?.domainId === domainId ? lastSession : defaultSession(getDomainById(domainId));
  const { view } = route;

  const theme = useStored(THEME_STORAGE_KEY, parseTheme);
  const chosenLanguage = useStored(LANGUAGE_STORAGE_KEY, parseLanguage);
  const browserLanguage = useBrowserLanguage();
  const lang = chosenLanguage ?? (browserLanguage ? languageForBrowser(browserLanguage) : DEFAULT_LANGUAGE);
  const storageBlocked = useStorageBlocked();
  const domain = useMemo(() => localizeDomain(getDomainById(domainId), lang), [domainId, lang]);
  const { progress, damaged, record, reset } = useDomainProgress(domain);

  const parseSet = useMemo(() => (raw: string | null) => parsePracticeSet(raw, domain), [domain]);
  const sets = {
    review: useStored(practiceStorageKey(domain.id, "review"), parseSet),
    test: useStored(practiceStorageKey(domain.id, "test"), parseSet)
  };

  const progressTexts = useStoredTexts(progressKeys);
  const cleared = useMemo(
    () => Object.fromEntries(learningDomains.map((item, index) => [item.id, countCleared(item.drills, parseProgress(progressTexts[index]))])),
    [progressTexts]
  );

  const [settingsOpen, setSettingsOpen] = useState(false);
  const [indexOpen, setIndexOpen] = useState(false);
  const audio = useDojoAudio();
  const t = (key: UiStringKey) => translate(key, lang);

  const now = Date.now();
  const dueCount = getDueDrills(progress, domain, now).length;
  const nextDue = getScheduledReviews(progress, domain).at(0)?.due;
  const waiting = nextDue === undefined ? t("reviewNone") : fillText(t("reviewLater"), { when: formatDue(nextDue, now, lang) });

  // Index starts open on wide screens, closed on phones.
  useEffect(() => {
    setIndexOpen(window.matchMedia(WIDE_SCREEN).matches);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    // Keep <meta name="color-scheme"> in sync so native UI and light-dark() follow the override.
    const colorSchemeMeta = document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]');
    if (colorSchemeMeta) colorSchemeMeta.content = theme;
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  // A new screen starts at the top. When the control that opened it is gone, focus moves to
  // the page so keyboard and screen reader users continue there.
  useEffect(() => {
    if (!window.matchMedia(WIDE_SCREEN).matches) setIndexOpen(false);
    window.scrollTo(0, 0);
    if (document.activeElement === document.body) document.getElementById("md-main")?.focus({ preventScroll: true });
  }, [domainId, view]);

  const language = useMemo(() => {
    const setLang = (next: Language) => writeItem(LANGUAGE_STORAGE_KEY, next);
    return { lang, setLang, toggleLang: () => setLang(otherLanguage(lang)) };
  }, [lang]);

  function open(nextView: View, nextDomainId = domain.id) {
    audio.play("tap");
    window.location.hash = formatRoute(nextDomainId, nextView);
  }

  function saveSession(next: DojoSession) {
    writeItem(SESSION_STORAGE_KEY, serializeSession(next));
  }

  function changeDomain(nextDomainId: string) {
    if (nextDomainId !== domain.id) saveSession(defaultSession(getDomainById(nextDomainId)));
    open("home", nextDomainId);
  }

  function openDrill(trackId: TrackId, mode = session.mode) {
    saveSession({ domainId: domain.id, trackId, mode });
    open("drill");
  }

  function saveSet(kind: PracticeKind, set: PracticeSet | null) {
    writeItem(practiceStorageKey(domain.id, kind), set && JSON.stringify(set));
  }

  function startReview(drills?: LearningDrill[]) {
    const queue = drills ?? getDueDrills(progress, domain, Date.now()).slice(0, REVIEW_SET_SIZE);
    if (queue.length > 0) saveSet("review", startSet(queue, String(Date.now())));
    open("review");
  }

  // Home and progress offer "review" as one action: go on with an open set, or start the due one.
  function openReview() {
    if (sets.review && !isFinished(sets.review)) open("review");
    else startReview();
  }

  function startTest(scope: TestScope, size: number) {
    const seed = String(Date.now());
    audio.play("confirm");
    saveSet("test", startSet(pickTestDrills(domain, scope, size, seed), seed));
  }

  const controls = (
    <HeaderControls
      soundEnabled={audio.enabled}
      theme={theme}
      onToggleTheme={toggleTheme}
      onToggleSound={audio.toggleSound}
      onOpenSettings={() => {
        audio.play("tap");
        setSettingsOpen(true);
      }}
    />
  );

  function toggleTheme() {
    audio.play("tap");
    writeItem(THEME_STORAGE_KEY, theme === "dark" ? "light" : "dark");
  }

  const notices = (
    <>
      {storageBlocked ? <p className="md-notice warning">{t("storageBlocked")}</p> : null}
      {damaged ? <p className="md-notice warning">{t("damagedProgress")}</p> : null}
    </>
  );

  const screen =
    view === "home" ? (
      <HomeScreen
        trackId={session.trackId}
        domain={domain}
        mode={session.mode}
        progress={progress}
        cleared={cleared}
        dueCount={dueCount}
        waiting={waiting}
        reviewSet={sets.review}
        testSet={sets.test}
        controls={controls}
        notices={notices}
        onDomainChange={changeDomain}
        onHome={() => open("home")}
        onReview={openReview}
        onTest={() => open("test")}
        onStart={(trackId) => openDrill(trackId)}
      />
    ) : (
      <AppShell
        pageName={`${domain.brand.displayName.toUpperCase()}${view === "drill" ? `(${getTrackNumber(domain, session.trackId)})` : ""}`}
        controls={controls}
        footer={view === "progress"}
        trackId={session.trackId}
        domain={domain}
        view={view}
        progress={progress}
        dueCount={dueCount}
        soundEnabled={audio.enabled}
        open={indexOpen}
        onToggleIndex={() => {
          audio.play("tap");
          setIndexOpen((current) => !current);
        }}
        onDomainChange={changeDomain}
        onNavigate={(next) => (next === "review" ? openReview() : open(next))}
        onSelectTrack={(trackId) => openDrill(trackId)}
        onToggleSound={audio.toggleSound}
      >
        {notices}
        {view === "drill" ? (
          <TrainingView
            key={`${domain.id}:${session.trackId}:${session.mode}`}
            trackId={session.trackId}
            domain={domain}
            mode={session.mode}
            progress={progress}
            paused={settingsOpen}
            onHome={() => open("home")}
            onOpenMode={(trackId, mode) => saveSession({ domainId: domain.id, trackId, mode })}
            onAttempt={record}
            play={audio.play}
          />
        ) : view === "progress" ? (
          <ProgressView domain={domain} progress={progress} waiting={waiting} onStart={() => openDrill(session.trackId)} onReview={openReview} />
        ) : (
          <PracticeView
            key={`${domain.id}:${view}`}
            kind={view}
            domain={domain}
            set={sets[view]}
            dueCount={dueCount}
            waiting={waiting}
            paused={settingsOpen}
            onSave={(set) => saveSet(view, set)}
            onAttempt={record}
            onStartReview={startReview}
            onStartTest={startTest}
            onDrill={() => openDrill(session.trackId)}
            onHome={() => open("home")}
            play={audio.play}
          />
        )}
      </AppShell>
    );

  return (
    <LanguageContext.Provider value={language}>
      <title>{route.domainId ? domain.metadata.title : siteTitle(lang)}</title>
      {screen}
      <SettingsDialog
        domain={domain}
        open={settingsOpen}
        theme={theme}
        soundEnabled={audio.enabled}
        onClose={() => setSettingsOpen(false)}
        onToggleTheme={toggleTheme}
        onToggleSound={audio.toggleSound}
        onResetProgress={() => {
          audio.play("tap");
          reset();
          setSettingsOpen(false);
        }}
      />
    </LanguageContext.Provider>
  );
}
