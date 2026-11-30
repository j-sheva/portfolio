"use client";

import { useLayoutEffect, useState } from "react";
import { ACCENTS, MODES, STORAGE_KEY, type Accent, type Mode } from "@/lib/theme";

/**
 * Theme scope for case pages and other pages without the Inspector.
 * Takes the mode and accent picked on the home page (or the system light/dark setting).
 * The inline boot script covers the first load; this effect covers in-app navigation,
 * where inline scripts don't run.
 */
export default function ThemeScope({ children }: { children: React.ReactNode }) {
  const [mode, setMode] = useState<Mode>("light");
  const [accent, setAccent] = useState<Accent>("coral");

  useLayoutEffect(() => {
    let stored: { mode?: Mode; accent?: Accent } = {};
    try {
      stored = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "{}");
    } catch {
      // Storage unavailable: fall back to the system setting.
    }
    const systemDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMode(MODES.includes(stored.mode as Mode) ? (stored.mode as Mode) : systemDark ? "dark" : "light");
    if (ACCENTS.includes(stored.accent as Accent)) setAccent(stored.accent as Accent);
  }, []);

  return (
    <div className="theme-scope" data-mode={mode} data-accent={accent} suppressHydrationWarning>
      {children}
    </div>
  );
}
