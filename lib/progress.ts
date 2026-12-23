import type { LearningDomain } from "@/data/dojoTypes";
import { REVIEW_GAPS_IN_DAYS, emptyProgress, type ProgressSnapshot, type ReviewEntry } from "@/lib/training";

// Reading, merging, and exporting saved progress. Saved text is untrusted: it can come
// from an older release, another tab, or a file the learner picked.

type JsonObject = Record<string, unknown>;

function isObject(value: unknown): value is JsonObject {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function readCount(value: unknown): number {
  return typeof value === "number" && Number.isFinite(value) && value > 0 ? Math.floor(value) : 0;
}

function readMisses(value: unknown): Record<string, number> {
  if (!isObject(value)) return {};
  return Object.fromEntries(Object.entries(value).map(([id, count]) => [id, readCount(count)]));
}

function readReviews(value: JsonObject): Record<string, ReviewEntry> {
  const reviews: Record<string, ReviewEntry> = {};
  for (const [id, entry] of Object.entries(value)) {
    if (!isObject(entry)) continue;
    reviews[id] = { step: Math.min(readCount(entry.step), REVIEW_GAPS_IN_DAYS.length), due: readCount(entry.due) };
  }
  return reviews;
}

// Progress saved before the review schedule existed only has miss counts. Every drill that
// was ever missed becomes due, so older learners start with a useful review list.
function reviewsFromMisses(misses: Record<string, number>): Record<string, ReviewEntry> {
  return Object.fromEntries(
    Object.entries(misses)
      .filter(([, count]) => count > 0)
      .map(([id]) => [id, { step: 0, due: 0 }])
  );
}

export function toProgress(value: unknown): ProgressSnapshot | null {
  if (!isObject(value)) return null;

  const attempts = readCount(value.attempts);
  const misses = readMisses(value.misses);
  const streak = readCount(value.streak);
  return {
    attempts,
    correct: Math.min(readCount(value.correct), attempts),
    xp: readCount(value.xp),
    streak,
    bestStreak: Math.max(readCount(value.bestStreak), streak),
    completedIds: Array.isArray(value.completedIds)
      ? Array.from(new Set(value.completedIds.filter((id): id is string => typeof id === "string")))
      : [],
    misses,
    reviews: isObject(value.reviews) ? readReviews(value.reviews) : reviewsFromMisses(misses)
  };
}

function parseJson(raw: string): unknown {
  try {
    return JSON.parse(raw);
  } catch {
    return undefined;
  }
}

export function isDamagedProgress(raw: string | null): boolean {
  return raw !== null && toProgress(parseJson(raw)) === null;
}

export function parseProgress(raw: string | null): ProgressSnapshot {
  return (raw === null ? null : toProgress(parseJson(raw))) ?? emptyProgress;
}

// Joining two records of the same learner never loses a clear and never counts one twice,
// so importing the same backup again changes nothing.
export function mergeProgress(current: ProgressSnapshot, incoming: ProgressSnapshot): ProgressSnapshot {
  const misses = { ...current.misses };
  for (const [id, count] of Object.entries(incoming.misses)) misses[id] = Math.max(misses[id] ?? 0, count);

  const reviews = { ...current.reviews };
  for (const [id, entry] of Object.entries(incoming.reviews)) {
    if (!reviews[id] || entry.due < reviews[id].due) reviews[id] = entry;
  }

  return {
    attempts: Math.max(current.attempts, incoming.attempts),
    correct: Math.max(current.correct, incoming.correct),
    xp: Math.max(current.xp, incoming.xp),
    streak: Math.max(current.streak, incoming.streak),
    bestStreak: Math.max(current.bestStreak, incoming.bestStreak),
    completedIds: Array.from(new Set([...current.completedIds, ...incoming.completedIds])),
    misses,
    reviews
  };
}

const BACKUP_APP = "mastery-dojo";
const BACKUP_VERSION = 1;

export type ProgressByDomain = Record<string, ProgressSnapshot>;

export function serializeBackup(domains: ProgressByDomain, now: number): string {
  const started = Object.fromEntries(Object.entries(domains).filter(([, progress]) => progress.attempts > 0));
  return JSON.stringify(
    { app: BACKUP_APP, version: BACKUP_VERSION, exportedAt: new Date(now).toISOString(), domains: started },
    null,
    2
  );
}

function onlyKnownDrills(progress: ProgressSnapshot, domain: LearningDomain): ProgressSnapshot {
  const known = new Set(domain.drills.map((drill) => drill.id));
  const keep = <T,>(record: Record<string, T>) => Object.fromEntries(Object.entries(record).filter(([id]) => known.has(id)));
  return {
    ...progress,
    completedIds: progress.completedIds.filter((id) => known.has(id)),
    misses: keep(progress.misses),
    reviews: keep(progress.reviews)
  };
}

// Returns null when the file is not a MasteryDojo backup.
export function parseBackup(raw: string, domains: readonly LearningDomain[]): ProgressByDomain | null {
  const value = parseJson(raw);
  if (!isObject(value) || value.app !== BACKUP_APP || value.version !== BACKUP_VERSION || !isObject(value.domains)) return null;

  const result: ProgressByDomain = {};
  for (const domain of domains) {
    const progress = toProgress(value.domains[domain.id]);
    if (progress) result[domain.id] = onlyKnownDrills(progress, domain);
  }
  return result;
}
