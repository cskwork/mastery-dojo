"use client";

import { useMemo, useSyncExternalStore } from "react";

// The only place that touches localStorage. Reads always return the latest text, so every
// component and every open tab agree. When the browser refuses to store (private mode,
// full disk), values stay in memory and `useStorageBlocked` lets the interface say so.
const memory = new Map<string, string | null>();
const listeners = new Set<() => void>();

function notify() {
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

export function readItem(key: string): string | null {
  const kept = memory.get(key);
  if (kept !== undefined) return kept;
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

export function writeItem(key: string, value: string | null) {
  try {
    if (value === null) window.localStorage.removeItem(key);
    else window.localStorage.setItem(key, value);
    memory.delete(key);
    memory.delete(PROBE_KEY);
  } catch {
    memory.set(key, value);
  }
  notify();
}

export function useStoredText(key: string): string | null {
  return useSyncExternalStore(
    subscribe,
    () => readItem(key),
    () => null
  );
}

// `parse` must be a stable function: the parsed value is reused until the stored text changes.
export function useStored<T>(key: string, parse: (raw: string | null) => T): T {
  const raw = useStoredText(key);
  return useMemo(() => parse(raw), [parse, raw]);
}

// One combined text for several keys, so a list can follow all of them with one subscription.
const SEPARATOR = "\u0000";

export function useStoredTexts(keys: readonly string[]): Array<string | null> {
  const joined = useSyncExternalStore(
    subscribe,
    () => keys.map((key) => readItem(key) ?? "").join(SEPARATOR),
    () => keys.map(() => "").join(SEPARATOR)
  );
  return useMemo(() => joined.split(SEPARATOR).map((text) => text || null), [joined]);
}

// Tries one write when the page opens, so the notice appears before an answer is lost.
const PROBE_KEY = "dojo-storage-probe";
let probed = false;

function isStorageBlocked(): boolean {
  if (!probed) {
    probed = true;
    try {
      window.localStorage.setItem(PROBE_KEY, "1");
      window.localStorage.removeItem(PROBE_KEY);
    } catch {
      memory.set(PROBE_KEY, null);
    }
  }
  return memory.size > 0;
}

export function useStorageBlocked(): boolean {
  return useSyncExternalStore(
    subscribe,
    isStorageBlocked,
    () => false
  );
}

const neverChanges = () => () => {};

// Empty until the page runs in a browser, so the static page and the first render agree.
export function useBrowserLanguage(): string {
  return useSyncExternalStore(
    neverChanges,
    () => window.navigator.language,
    () => ""
  );
}

function subscribeHash(listener: () => void): () => void {
  window.addEventListener("hashchange", listener);
  return () => window.removeEventListener("hashchange", listener);
}

export function useLocationHash(): string {
  return useSyncExternalStore(
    subscribeHash,
    () => window.location.hash,
    () => ""
  );
}
