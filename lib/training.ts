import { containsMissing } from "@/data/blanks";
import { firstThreeWords } from "@/data/curriculumFactory";
import { labelFor } from "@/lib/question";
import { activeDomain, type DrillMode, type LearningDomain, type LearningDrill, type TrackId } from "@/data/dojoDomain";

// A drill the learner missed. It returns after a growing gap and leaves the list once
// it was answered on the first try at every gap.
export type ReviewEntry = {
  step: number;
  // Epoch milliseconds. A drill is due when this moment has passed.
  due: number;
};

export type ProgressSnapshot = {
  attempts: number;
  correct: number;
  xp: number;
  streak: number;
  bestStreak: number;
  completedIds: string[];
  misses: Record<string, number>;
  reviews: Record<string, ReviewEntry>;
};

export type TrackSummary = {
  total: number;
  completed: number;
  percent: number;
};

export const emptyProgress: ProgressSnapshot = {
  attempts: 0,
  correct: 0,
  xp: 0,
  streak: 0,
  bestStreak: 0,
  completedIds: [],
  misses: {},
  reviews: {}
};

const DAY_MS = 24 * 60 * 60 * 1000;
export const REVIEW_GAPS_IN_DAYS = [1, 3, 7, 14] as const;

function tidySpaces(value: string): string {
  return value.normalize("NFC").trim().replace(/\s+/g, " ");
}

export function normalizeAnswer(value: string): string {
  return tidySpaces(value).toLowerCase().replace(/^['"]|['"]$/g, "");
}

// Korean spacing and commas vary between correct writers, so they do not decide a typed answer.
function normalizeKorean(value: string): string {
  return normalizeAnswer(value).replace(/[\s,.·]/g, "");
}

// A blank submission is not an attempt: it must not cost XP, accuracy, or the streak.
export function isBlankAnswer(value: string): boolean {
  return normalizeAnswer(value) === "";
}

export function evaluateAnswer(drill: LearningDrill, value: string): boolean {
  // Options are compared exactly: 42 and "42" are different options of one question.
  if (drill.mode !== "input") return value === drill.answer;

  const accepted = [drill.answer, ...(drill.acceptedAnswers ?? [])];
  const normalize = drill.exactCase ? tidySpaces : normalizeAnswer;
  if (accepted.some((answer) => normalize(answer) === normalize(value))) return true;

  const label = labelFor(drill, drill.answer);
  if (drill.missing) return normalizeKorean(value) === normalizeKorean(label) || containsMissing(value, drill.missing, label);
  if (label === drill.answer) return false;
  // Same rule as the English answers in data/curriculumFactory.ts: the first three words are enough.
  const typed = normalizeKorean(value);
  return typed !== "" && [label, firstThreeWords(label)].some((answer) => normalizeKorean(answer) === typed);
}

// True when a typed answer has the right letters but not the usual capitals. The learner is
// told either way: it is a miss for program output, and only a note for other answers.
export function onlyCaseDiffers(drill: LearningDrill, value: string): boolean {
  if (drill.mode !== "input") return false;
  const typed = tidySpaces(value);
  const known = [drill.answer, ...(drill.acceptedAnswers ?? []), labelFor(drill, drill.answer)];
  return !known.includes(typed) && known.some((answer) => answer.toLowerCase() === typed.toLowerCase());
}

// What to tell about a typed miss, when the program can know it.
export type TypedMiss = "case" | "quotes" | "missing" | null;

export function typedMiss(drill: LearningDrill, value: string): TypedMiss {
  if (drill.mode !== "input" || isBlankAnswer(value)) return null;
  if (onlyCaseDiffers(drill, value)) return "case";
  const unquoted = value.trim().replace(/^(["'])(.*)\1$/, "$2");
  if (unquoted !== value.trim() && evaluateAnswer(drill, unquoted)) return "quotes";
  return drill.missing ? "missing" : null;
}

export function getTrackDrills(trackId: TrackId, mode?: DrillMode, domain: LearningDomain = activeDomain): LearningDrill[] {
  return domain.drills.filter((drill) => drill.trackId === trackId && (!mode || drill.mode === mode));
}

export function getTrackSummary(
  trackId: TrackId,
  progress: ProgressSnapshot,
  domain: LearningDomain = activeDomain
): TrackSummary {
  const trackDrills = getTrackDrills(trackId, undefined, domain);
  const completed = countCleared(trackDrills, progress);
  return {
    total: trackDrills.length,
    completed,
    percent: trackDrills.length === 0 ? 0 : Math.round((completed / trackDrills.length) * 100)
  };
}

export function getAccuracy(progress: ProgressSnapshot): number {
  if (progress.attempts === 0) {
    return 0;
  }

  return Math.round((progress.correct / progress.attempts) * 100);
}

export type AttemptOptions = {
  now: number;
  // False when the learner already missed this question since it was shown.
  firstTry?: boolean;
};

function scheduleReview(
  reviews: ProgressSnapshot["reviews"],
  drillId: string,
  isCorrect: boolean,
  { now, firstTry = true }: AttemptOptions
): ProgressSnapshot["reviews"] {
  if (!isCorrect) return { ...reviews, [drillId]: { step: 0, due: now } };

  const entry = reviews[drillId];
  if (!entry || !firstTry || entry.due > now) return reviews;

  if (entry.step >= REVIEW_GAPS_IN_DAYS.length) {
    const { [drillId]: _learned, ...rest } = reviews;
    return rest;
  }

  return { ...reviews, [drillId]: { step: entry.step + 1, due: now + REVIEW_GAPS_IN_DAYS[entry.step] * DAY_MS } };
}

export function recordAttempt(
  progress: ProgressSnapshot,
  drill: LearningDrill,
  isCorrect: boolean,
  options: AttemptOptions
): ProgressSnapshot {
  const completedIds = isCorrect ? Array.from(new Set([...progress.completedIds, drill.id])) : progress.completedIds;
  const missCount = progress.misses[drill.id] ?? 0;
  const streak = isCorrect ? progress.streak + 1 : 0;

  return {
    attempts: progress.attempts + 1,
    correct: progress.correct + (isCorrect ? 1 : 0),
    xp: progress.xp + (isCorrect ? drill.level * 10 : 2),
    streak,
    bestStreak: Math.max(progress.bestStreak, streak),
    completedIds,
    misses: {
      ...progress.misses,
      [drill.id]: isCorrect ? missCount : missCount + 1
    },
    reviews: scheduleReview(progress.reviews, drill.id, isCorrect, options)
  };
}

// Every scheduled drill of the domain, the one that waited longest first.
export function getScheduledReviews(
  progress: ProgressSnapshot,
  domain: LearningDomain
): Array<{ drill: LearningDrill; due: number }> {
  return domain.drills
    .filter((drill) => progress.reviews[drill.id])
    .map((drill) => ({ drill, due: progress.reviews[drill.id].due }))
    .sort((a, b) => a.due - b.due);
}

export function getDueDrills(progress: ProgressSnapshot, domain: LearningDomain, now: number): LearningDrill[] {
  return getScheduledReviews(progress, domain)
    .filter((item) => item.due <= now)
    .map((item) => item.drill);
}

// The next open drill after `afterId`, wrapping around, so a revealed drill does not
// come straight back. When everything is cleared the mode simply repeats in order.
export function getNextDrill(
  trackId: TrackId,
  mode: DrillMode,
  progress: ProgressSnapshot,
  domain: LearningDomain = activeDomain,
  afterId: string | null = null
): LearningDrill {
  const available = getTrackDrills(trackId, mode, domain);
  if (available.length === 0) {
    throw new Error(`No drills found for track "${trackId}" and mode "${mode}".`);
  }

  const start = available.findIndex((drill) => drill.id === afterId) + 1;
  const ordered = [...available.slice(start), ...available.slice(0, start)];
  const completed = new Set(progress.completedIds);
  return ordered.find((drill) => !completed.has(drill.id)) ?? ordered[0];
}

export function getUnlockedAchievements(progress: ProgressSnapshot, domain: LearningDomain = activeDomain): string[] {
  const unlocked: string[] = [];

  if (progress.completedIds.length >= 1) unlocked.push(domain.achievements.firstClear);
  if (progress.completedIds.length >= 8) unlocked.push(domain.achievements.eightClears);
  if (domain.tracks.every((track) => getTrackSummary(track.id, progress, domain).completed > 0)) {
    unlocked.push(domain.achievements.allTracksStarted);
  }
  if (progress.bestStreak >= 5) unlocked.push(domain.achievements.streakFive);
  if (getAccuracy(progress) >= 85 && progress.attempts >= 10) unlocked.push(domain.achievements.highAccuracy);
  if (progress.completedIds.length === domain.drills.length) unlocked.push(domain.achievements.fullMastery);

  return unlocked;
}

export const DRILL_MODES: readonly DrillMode[] = ["pick", "reverse", "input", "debug"];

export function countCleared(drills: readonly LearningDrill[], progress: ProgressSnapshot): number {
  const completed = new Set(progress.completedIds);
  return drills.filter((drill) => completed.has(drill.id)).length;
}

// Where to continue once a mode is cleared: the next open mode in curriculum order,
// starting after the current one. Null when the whole domain is cleared.
export function findNextOpenMode(
  trackId: TrackId,
  mode: DrillMode,
  progress: ProgressSnapshot,
  domain: LearningDomain
): { trackId: TrackId; mode: DrillMode } | null {
  const steps = domain.tracks.flatMap((track) => DRILL_MODES.map((item) => ({ trackId: track.id, mode: item })));
  const start = steps.findIndex((step) => step.trackId === trackId && step.mode === mode) + 1;
  const ordered = [...steps.slice(start), ...steps.slice(0, start)];
  return (
    ordered.find((step) => {
      const drills = getTrackDrills(step.trackId, step.mode, domain);
      return countCleared(drills, progress) < drills.length;
    }) ?? null
  );
}
