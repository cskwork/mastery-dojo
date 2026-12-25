import type { DrillMode, LearningDomain, LearningDrill, TrackId } from "@/data/dojoTypes";
import { getNextDrill, getTrackDrills, type ProgressSnapshot } from "@/lib/training";

// The question on screen for every track and mode, so a reload or a visit to another mode
// returns to it. The seed keeps the options in the same order.
export type Place = { drillId: string; seed: string };

export function placeStorageKey(domainId: string): string {
  return `dojo-place-v1:${domainId}`;
}

function parsePlaces(raw: string | null): Record<string, Place> {
  try {
    const value: unknown = JSON.parse(raw ?? "{}");
    if (typeof value !== "object" || value === null || Array.isArray(value)) return {};
    return Object.fromEntries(
      Object.entries(value).filter(([, place]) => typeof place?.drillId === "string" && typeof place.seed === "string")
    );
  } catch {
    return {};
  }
}

export function serializePlace(raw: string | null, trackId: TrackId, mode: DrillMode, place: Place): string {
  return JSON.stringify({ ...parsePlaces(raw), [`${trackId}:${mode}`]: place });
}

// An unanswered or missed question opens again. After a solved one, the next open question follows.
export function resumePlace(
  raw: string | null,
  trackId: TrackId,
  mode: DrillMode,
  progress: ProgressSnapshot,
  domain: LearningDomain,
  seed: string
): Place {
  const place = parsePlaces(raw)[`${trackId}:${mode}`];
  const drill: LearningDrill | undefined = getTrackDrills(trackId, mode, domain).find((item) => item.id === place?.drillId);
  if (drill && !progress.completedIds.includes(drill.id)) return place;
  return { drillId: getNextDrill(trackId, mode, progress, domain, drill?.id ?? null).id, seed };
}
