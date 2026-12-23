"use client";

import { useCallback, useEffect, useRef } from "react";
import { withBasePath } from "@/lib/basePath";
import { useStored, writeItem } from "@/lib/browserStore";

export type DojoSound = "tap" | "confirm" | "success" | "miss";

const soundSources: Record<DojoSound, string> = {
  tap: "/sounds/monkeytype-pack/nk-creams/click4_1.opus",
  confirm: "/sounds/monkeytype-pack/nk-creams/click4_2.opus",
  success: "/sounds/monkeytype-pack/nk-creams/click4_11.opus",
  miss: "/sounds/monkeytype-pack/nk-creams/click4_22.opus"
};

const SOUND_STORAGE_KEY = "dojo-sound";
const parseSound = (raw: string | null) => raw !== "off";

function createAudio(src: string): HTMLAudioElement {
  const audio = new Audio(withBasePath(src));
  audio.preload = "auto";
  audio.volume = 0.55;
  return audio;
}

function createPool(sound: DojoSound): HTMLAudioElement[] {
  return [createAudio(soundSources[sound]), createAudio(soundSources[sound])];
}

export function useDojoAudio() {
  const enabled = useStored(SOUND_STORAGE_KEY, parseSound);
  const pools = useRef<Partial<Record<DojoSound, HTMLAudioElement[]>>>({});

  useEffect(() => {
    return () => {
      Object.values(pools.current).flat().forEach((audio) => {
        audio.pause();
        audio.removeAttribute("src");
      });
    };
  }, []);

  const playDirect = useCallback((sound: DojoSound) => {
    const pool = pools.current[sound] ?? createPool(sound);
    pools.current[sound] = pool;
    const audio = pool.find((item) => item.paused) ?? pool[0];
    audio.currentTime = 0;
    // Browsers may refuse sound before the first gesture; training goes on without it.
    void audio.play().catch(() => {});
  }, []);

  const play = useCallback(
    (sound: DojoSound) => {
      if (enabled) playDirect(sound);
    },
    [enabled, playDirect]
  );

  const toggleSound = useCallback(() => {
    playDirect(enabled ? "tap" : "confirm");
    writeItem(SOUND_STORAGE_KEY, enabled ? "off" : "on");
  }, [enabled, playDirect]);

  return { enabled, play, toggleSound };
}
