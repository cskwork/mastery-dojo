import { describe, expect, it } from "vitest";
import { learningDomains } from "@/data/dojoDomain";
import {
  TEST_SIZES,
  addAnswer,
  gradedAnswers,
  isFinished,
  missedDrills,
  parsePracticeSet,
  pickTestDrills,
  scoreByTrack,
  startSet
} from "@/lib/practice";
import { formatRoute, parseRoute } from "@/lib/route";
import {
  REVIEW_GAPS_IN_DAYS,
  emptyProgress,
  findNextOpenMode,
  getDueDrills,
  getNextDrill,
  getTrackDrills,
  recordAttempt,
  type ProgressSnapshot
} from "@/lib/training";

const kafka = learningDomains.find((domain) => domain.id === "kafka")!;
const drill = kafka.drills[0];
const DAY = 24 * 60 * 60 * 1000;

describe("review schedule", () => {
  it("brings a missed drill back after growing gaps and then lets it go", () => {
    let now = 1000;
    let progress = recordAttempt(emptyProgress, drill, false, { now });
    expect(getDueDrills(progress, kafka, now)).toEqual([drill]);

    for (const gap of REVIEW_GAPS_IN_DAYS) {
      progress = recordAttempt(progress, drill, true, { now });
      expect(getDueDrills(progress, kafka, now + gap * DAY - 1)).toEqual([]);
      now += gap * DAY;
      expect(getDueDrills(progress, kafka, now)).toEqual([drill]);
    }

    progress = recordAttempt(progress, drill, true, { now });
    expect(progress.reviews).toEqual({});
  });

  it("keeps a drill due when it was only solved after a miss", () => {
    const missed = recordAttempt(emptyProgress, drill, false, { now: 5 });
    const solved = recordAttempt(missed, drill, true, { now: 6, firstTry: false });
    expect(solved.completedIds).toContain(drill.id);
    expect(getDueDrills(solved, kafka, 6)).toEqual([drill]);
  });

  it("does not advance the schedule before the drill is due and restarts it after a miss", () => {
    const waiting: ProgressSnapshot = { ...emptyProgress, reviews: { [drill.id]: { step: 2, due: 100 } } };
    expect(recordAttempt(waiting, drill, true, { now: 50 }).reviews[drill.id]).toEqual({ step: 2, due: 100 });
    expect(recordAttempt(waiting, drill, false, { now: 50 }).reviews[drill.id]).toEqual({ step: 0, due: 50 });
  });

  it("does not schedule drills that were right the first time", () => {
    expect(recordAttempt(emptyProgress, drill, true, { now: 1 }).reviews).toEqual({});
  });
});

describe("mock test", () => {
  it("spreads questions over tracks and modes without asking a concept twice", () => {
    for (const domain of learningDomains) {
      for (const size of TEST_SIZES) {
        const drills = pickTestDrills(domain, "all", size, "seed");
        expect(new Set(drills.map((item) => item.id)).size).toBe(size);
        expect(new Set(drills.map((item) => `${item.trackId}:${item.concept}`)).size).toBe(size);
        for (const track of domain.tracks) {
          expect(drills.filter((item) => item.trackId === track.id).length).toBeGreaterThanOrEqual(Math.floor(size / 4));
        }
        expect(new Set(drills.map((item) => item.mode)).size).toBe(4);
      }
    }
  });

  it("stays inside one track and still fills the largest size", () => {
    const track = kafka.tracks[1].id;
    const drills = pickTestDrills(kafka, track, 40, "seed");
    expect(drills).toHaveLength(40);
    expect(drills.every((item) => item.trackId === track)).toBe(true);
  });

  it("ignores a second answer to the same question", () => {
    const set = startSet(kafka.drills.slice(0, 2), "s");
    const once = addAnswer(set, 0, { value: "x", correct: false });
    expect(addAnswer(once, 0, { value: "y", correct: true })).toBe(once);
    const done = addAnswer(once, 1, { value: "y", correct: true });
    expect(isFinished(done)).toBe(true);
    expect(addAnswer(done, 2, { value: "z", correct: true })).toBe(done);
    expect(scoreByTrack(done, kafka)).toEqual([{ trackId: kafka.tracks[0].id, correct: 1, total: 2 }]);
    expect(missedDrills(done, kafka).map((item) => item.drill.id)).toEqual([kafka.drills[0].id]);
  });

  it("holds every result of a test back until the last answer, while a review counts each one", () => {
    const first = addAnswer(startSet(kafka.drills.slice(0, 2), "s"), 0, { value: "x", correct: false });
    const done = addAnswer(first, 1, { value: "y", correct: true });
    const [one, two] = done.drillIds;
    expect(gradedAnswers("test", first)).toEqual([]);
    expect(gradedAnswers("test", done)).toEqual([{ drillId: one, correct: false }, { drillId: two, correct: true }]);
    expect(gradedAnswers("review", first)).toEqual([{ drillId: one, correct: false }]);
    expect(gradedAnswers("review", done)).toEqual([{ drillId: two, correct: true }]);
  });

  it("restores a stored set and drops a damaged or outdated one", () => {
    const set = addAnswer(startSet(kafka.drills.slice(0, 2), "s"), 0, { value: "", correct: false });
    expect(parsePracticeSet(JSON.stringify(set), kafka)).toEqual(set);
    expect(parsePracticeSet(null, kafka)).toBeNull();
    expect(parsePracticeSet("null", kafka)).toBeNull();
    expect(parsePracticeSet("{oops", kafka)).toBeNull();
    expect(parsePracticeSet(JSON.stringify({ ...set, drillIds: ["gone"] }), kafka)).toBeNull();
    expect(parsePracticeSet(JSON.stringify({ ...set, answers: [1] }), kafka)).toBeNull();
    expect(parsePracticeSet(JSON.stringify({ ...set, drillIds: [], answers: [] }), kafka)).toBeNull();
  });
});

describe("moving on", () => {
  const track = kafka.tracks[0].id;

  it("does not offer the same open drill twice in a row", () => {
    const first = getNextDrill(track, "pick", emptyProgress, kafka);
    expect(getNextDrill(track, "pick", emptyProgress, kafka, first.id).id).not.toBe(first.id);
  });

  it("wraps around to a drill that was passed over", () => {
    const drills = getTrackDrills(track, "pick", kafka);
    const progress = { ...emptyProgress, completedIds: drills.slice(1).map((item) => item.id) };
    expect(getNextDrill(track, "pick", progress, kafka, drills[5].id).id).toBe(drills[0].id);
  });

  it("points to the next open mode and stops when the domain is cleared", () => {
    const clearedPick = { ...emptyProgress, completedIds: getTrackDrills(track, "pick", kafka).map((item) => item.id) };
    expect(findNextOpenMode(track, "pick", clearedPick, kafka)).toEqual({ trackId: track, mode: "reverse" });
    const all = { ...emptyProgress, completedIds: kafka.drills.map((item) => item.id) };
    expect(findNextOpenMode(track, "pick", all, kafka)).toBeNull();
  });
});

describe("routes", () => {
  it("round-trips every screen and falls back to home", () => {
    for (const view of ["home", "drill", "progress", "review", "test"] as const) {
      expect(parseRoute(formatRoute("kafka", view), learningDomains)).toEqual({ domainId: "kafka", view });
    }
    expect(parseRoute("", learningDomains)).toEqual({ domainId: null, view: "home" });
    expect(parseRoute("#credits", learningDomains)).toEqual({ domainId: null, view: "home" });
    expect(parseRoute("#/kafka/nope", learningDomains)).toEqual({ domainId: "kafka", view: "home" });
  });
});
