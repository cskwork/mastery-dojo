import type { LearningDomain, LearningDrill, TrackId } from "@/data/dojoTypes";
import { shuffle } from "@/lib/random";

// A practice set is a fixed list of drills with one graded answer each. Reviews show the
// result after every answer; tests hold all results back until the end.
export type PracticeKind = "review" | "test";

export type PracticeAnswer = {
  // Empty when the learner chose "I don't know".
  value: string;
  correct: boolean;
};

export type PracticeSet = {
  seed: string;
  drillIds: string[];
  answers: PracticeAnswer[];
};

export const REVIEW_SET_SIZE = 20;
export const TEST_SIZES = [10, 20, 40] as const;
export type TestScope = TrackId | "all";

export function practiceStorageKey(domainId: string, kind: PracticeKind): string {
  return `dojo-practice-v1:${domainId}:${kind}`;
}

export function startSet(drills: readonly LearningDrill[], seed: string): PracticeSet {
  return { seed, drillIds: drills.map((drill) => drill.id), answers: [] };
}

export function isFinished(set: PracticeSet): boolean {
  return set.answers.length >= set.drillIds.length;
}

// `index` is the question the answer belongs to. An answer for any other question than the
// open one (a double click, a second tab) is ignored.
export function addAnswer(set: PracticeSet, index: number, answer: PracticeAnswer): PracticeSet {
  if (index !== set.answers.length || isFinished(set)) return set;
  return { ...set, answers: [...set.answers, answer] };
}

// The answers that count toward progress once `set` holds its newest answer. A test counts
// only when it is finished: the counts beside the question would grade each answer at once.
export function gradedAnswers(kind: PracticeKind, set: PracticeSet): Array<{ drillId: string; correct: boolean }> {
  const all = set.answers.map((answer, index) => ({ drillId: set.drillIds[index], correct: answer.correct }));
  if (kind === "review") return all.slice(-1);
  return isFinished(set) ? all : [];
}

// Spreads the test over tracks and modes, and asks about a concept again only when the
// scope has fewer concepts than questions: one drill often reveals its sibling's answer.
export function pickTestDrills(domain: LearningDomain, scope: TestScope, size: number, seed: string): LearningDrill[] {
  const trackIds = domain.tracks.map((track) => track.id).filter((id) => scope === "all" || id === scope);
  const pools = trackIds.map((id) => shuffle(domain.drills.filter((drill) => drill.trackId === id), `${seed}:${id}`));
  const picked: LearningDrill[] = [];
  const conceptUses = new Map<string, number>();
  const modeUses = new Map<string, number>();
  const total = Math.min(size, pools.reduce((sum, pool) => sum + pool.length, 0));

  for (let turn = 0; picked.length < total; turn += 1) {
    const pool = pools[turn % pools.length];
    if (pool.length === 0) continue;

    const cost = (drill: LearningDrill) =>
      (conceptUses.get(`${drill.trackId}:${drill.concept}`) ?? 0) * 1000 + (modeUses.get(drill.mode) ?? 0);
    const best = pool.reduce((left, right) => (cost(right) < cost(left) ? right : left));

    pool.splice(pool.indexOf(best), 1);
    picked.push(best);
    const concept = `${best.trackId}:${best.concept}`;
    conceptUses.set(concept, (conceptUses.get(concept) ?? 0) + 1);
    modeUses.set(best.mode, (modeUses.get(best.mode) ?? 0) + 1);
  }

  return shuffle(picked, `${seed}:order`);
}

export type TrackScore = { trackId: TrackId; correct: number; total: number };

export function scoreByTrack(set: PracticeSet, domain: LearningDomain): TrackScore[] {
  const drills = new Map(domain.drills.map((drill) => [drill.id, drill]));
  return domain.tracks
    .map((track) => {
      const results = set.answers.filter((_, index) => drills.get(set.drillIds[index])?.trackId === track.id);
      return { trackId: track.id, correct: results.filter((answer) => answer.correct).length, total: results.length };
    })
    .filter((score) => score.total > 0);
}

export function missedDrills(set: PracticeSet, domain: LearningDomain): Array<{ drill: LearningDrill; answer: PracticeAnswer }> {
  const drills = new Map(domain.drills.map((drill) => [drill.id, drill]));
  return set.answers.flatMap((answer, index) => {
    const drill = drills.get(set.drillIds[index]);
    return drill && !answer.correct ? [{ drill, answer }] : [];
  });
}

// Drops a stored set that no longer matches the curriculum instead of showing a broken one.
export function parsePracticeSet(raw: string | null, domain: LearningDomain): PracticeSet | null {
  if (!raw) return null;
  try {
    const value = JSON.parse(raw) as Partial<PracticeSet> | null;
    if (!value || typeof value.seed !== "string" || !Array.isArray(value.drillIds) || !Array.isArray(value.answers)) return null;

    const known = new Set(domain.drills.map((drill) => drill.id));
    const validIds = value.drillIds.length > 0 && value.drillIds.every((id) => known.has(id));
    const validAnswers =
      value.answers.length <= value.drillIds.length &&
      value.answers.every((answer) => typeof answer?.value === "string" && typeof answer.correct === "boolean");
    return validIds && validAnswers ? { seed: value.seed, drillIds: value.drillIds, answers: value.answers } : null;
  } catch {
    return null;
  }
}
