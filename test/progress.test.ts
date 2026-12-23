import { describe, expect, it } from "vitest";
import { learningDomains } from "@/data/dojoDomain";
import { isDamagedProgress, mergeProgress, parseBackup, parseProgress, serializeBackup } from "@/lib/progress";
import { emptyProgress, getDueDrills, recordAttempt } from "@/lib/training";

const kafka = learningDomains.find((domain) => domain.id === "kafka")!;
const [first, second] = kafka.drills;

describe("saved progress", () => {
  // Exactly what the release before the review schedule wrote.
  const previousRelease = {
    attempts: 3,
    correct: 2,
    xp: 22,
    streak: 1,
    bestStreak: 1,
    completedIds: [first.id, second.id],
    misses: { [first.id]: 0, [second.id]: 1 }
  };

  it("keeps every number of the previous release and turns its misses into a review", () => {
    const progress = parseProgress(JSON.stringify(previousRelease));
    expect(progress).toMatchObject(previousRelease);
    expect(getDueDrills(progress, kafka, 1)).toEqual([second]);
  });

  it("round-trips the current format without scheduling old misses again", () => {
    const progress = { ...parseProgress(JSON.stringify(previousRelease)), reviews: {} };
    expect(parseProgress(JSON.stringify(progress))).toEqual(progress);
  });

  it("starts empty for new learners and survives damaged or odd values", () => {
    expect(parseProgress(null)).toEqual(emptyProgress);
    for (const raw of ["{oops", "null", "42", "[]"]) {
      expect(parseProgress(raw)).toEqual(emptyProgress);
      expect(isDamagedProgress(raw)).toBe(true);
    }
    expect(isDamagedProgress(null)).toBe(false);
    expect(
      parseProgress(JSON.stringify({ attempts: -4, correct: "9", completedIds: null, misses: [1], reviews: { a: 1 }, xp: 1e999 }))
    ).toEqual(emptyProgress);
  });
});

describe("backup", () => {
  const progress = recordAttempt(recordAttempt(emptyProgress, first, true, { now: 1 }), second, false, { now: 2 });

  it("restores into an empty browser and changes nothing when imported twice", () => {
    const file = serializeBackup({ kafka: progress, python: emptyProgress }, 0);
    const backup = parseBackup(file, learningDomains)!;
    expect(Object.keys(backup)).toEqual(["kafka"]);
    const restored = mergeProgress(emptyProgress, backup.kafka);
    expect(restored).toEqual(progress);
    expect(mergeProgress(restored, backup.kafka)).toEqual(restored);
  });

  it("keeps clears from both sides", () => {
    const other = recordAttempt(emptyProgress, second, true, { now: 3 });
    expect(mergeProgress(progress, other).completedIds.sort()).toEqual([first.id, second.id].sort());
  });

  it("rejects other files and drops unknown domains and drills", () => {
    expect(parseBackup("hello", learningDomains)).toBeNull();
    expect(parseBackup(JSON.stringify({ app: "other", version: 1, domains: {} }), learningDomains)).toBeNull();
    const backup = parseBackup(
      JSON.stringify({ app: "mastery-dojo", version: 1, domains: { cobol: progress, kafka: { ...progress, completedIds: ["gone", first.id] } } }),
      learningDomains
    )!;
    expect(Object.keys(backup)).toEqual(["kafka"]);
    expect(backup.kafka.completedIds).toEqual([first.id]);
  });
});
