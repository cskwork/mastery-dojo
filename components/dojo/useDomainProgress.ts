"use client";

import { useMemo } from "react";
import type { LearningDomain, LearningDrill } from "@/data/dojoTypes";
import { readItem, useStoredText, writeItem } from "@/lib/browserStore";
import { isDamagedProgress, parseProgress } from "@/lib/progress";
import { placeStorageKey } from "@/lib/place";
import { practiceStorageKey } from "@/lib/practice";
import { recordAttempt, type ProgressSnapshot } from "@/lib/training";

export function saveProgress(domain: LearningDomain, update: (current: ProgressSnapshot) => ProgressSnapshot) {
  // Read again right before writing: another tab may have saved since the last render.
  const raw = readItem(domain.storageKey);
  if (raw !== null && isDamagedProgress(raw)) writeItem(`${domain.storageKey}-damaged`, raw);
  writeItem(domain.storageKey, JSON.stringify(update(parseProgress(raw))));
}

export function useDomainProgress(domain: LearningDomain) {
  const raw = useStoredText(domain.storageKey);
  const progress = useMemo(() => parseProgress(raw), [raw]);

  return {
    progress,
    damaged: isDamagedProgress(raw),
    record(drill: LearningDrill, correct: boolean, firstTry = true) {
      saveProgress(domain, (current) => recordAttempt(current, drill, correct, { now: Date.now(), firstTry }));
    },
    reset() {
      writeItem(domain.storageKey, null);
      writeItem(practiceStorageKey(domain.id, "review"), null);
      writeItem(practiceStorageKey(domain.id, "test"), null);
      writeItem(placeStorageKey(domain.id), null);
    }
  };
}
