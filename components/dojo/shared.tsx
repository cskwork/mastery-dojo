"use client";

import { Fragment, type ReactNode } from "react";
import type { DrillMode, LearningDomain, LearningTrack, TrackId } from "@/data/dojoTypes";
import type { UiStringKey } from "@/data/i18n/uiStrings";

export const modeOptions: Array<{ id: DrillMode; labelKey: UiStringKey; flag: string }> = [
  { id: "pick", labelKey: "modePick", flag: "-p" },
  { id: "reverse", labelKey: "modeReverse", flag: "-r" },
  { id: "input", labelKey: "modeInput", flag: "-i" },
  { id: "debug", labelKey: "modeDebug", flag: "-d" }
];

export function modeLabelKey(mode: DrillMode): UiStringKey {
  return modeOptions.find((item) => item.id === mode)?.labelKey ?? "modePick";
}

export function getTrack(domain: LearningDomain, trackId: TrackId): LearningTrack {
  const track = domain.tracks.find((item) => item.id === trackId) ?? domain.tracks[0];
  if (!track) {
    throw new Error("The active domain must define at least one track.");
  }

  return track;
}

export function getTrackNumber(domain: LearningDomain, trackId: TrackId): number {
  return Math.max(0, domain.tracks.findIndex((track) => track.id === trackId)) + 1;
}

// Backtick spans in prompts (`score`) render as inline literals.
export function renderInline(text: string): ReactNode {
  const parts = text.split(/(`[^`]+`)/g);
  return parts.map((part, index) =>
    part.startsWith("`") && part.endsWith("`") && part.length > 2 ? (
      <code key={index}>{part.slice(1, -1)}</code>
    ) : (
      <Fragment key={index}>{part}</Fragment>
    )
  );
}

export function CellMeter({ percent, label }: { percent: number; label: string }) {
  const filled = Math.round((Math.min(100, Math.max(0, percent)) / 100) * 20);
  return (
    <span className="md-meter" role="img" aria-label={label}>
      {Array.from({ length: 20 }, (_, index) => (
        <i key={index} className={index < filled ? "on" : undefined} />
      ))}
    </span>
  );
}
