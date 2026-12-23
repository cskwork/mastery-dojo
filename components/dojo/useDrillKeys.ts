"use client";

import { useEffect, useRef } from "react";
import { resolveDrillKey, type DrillKeyAction, type DrillKeyContext } from "@/lib/drillKeys";

// Keyboard-first drilling, `less` style. The window listener is attached once and always
// calls the handler of the latest render.
export function useDrillKeys(
  context: Omit<DrillKeyContext, "typing"> & { paused: boolean },
  onAction: (action: NonNullable<DrillKeyAction>) => void
) {
  const handler = useRef<(event: KeyboardEvent) => void>(() => {});

  useEffect(() => {
    handler.current = (event: KeyboardEvent) => {
      // Korean IME: Enter that confirms a Hangul syllable must not check or advance the drill.
      if (event.isComposing || event.keyCode === 229) return;
      if (context.paused || event.defaultPrevented || event.repeat || event.metaKey || event.ctrlKey || event.altKey) return;

      const target = event.target as HTMLElement | null;
      const typing = !!target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.isContentEditable);
      // Enter on a focused control is that control's own click, except on the option that is
      // already chosen: there it submits the choice.
      const onChosenOption = !!target?.closest('.md-choices [aria-pressed="true"]');
      if (event.key === "Enter" && !onChosenOption && target?.closest("button, a, summary")) return;

      const action = resolveDrillKey(event.key, { ...context, typing });
      if (!action) return;
      event.preventDefault();
      // Focus follows a choice made by number. Left on another option, the next Enter would
      // press that one and quietly replace the choice.
      if (action.type === "choose") {
        document.querySelectorAll<HTMLElement>(".md-choices button")[action.index]?.focus();
      }
      onAction(action);
    };
  });

  useEffect(() => {
    const listener = (event: KeyboardEvent) => handler.current(event);
    window.addEventListener("keydown", listener);
    return () => window.removeEventListener("keydown", listener);
  }, []);
}
