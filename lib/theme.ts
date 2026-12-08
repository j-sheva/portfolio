export type Accent = "coral" | "lime" | "sky" | "lilac";
export type Mode = "light" | "dark";

export const ACCENTS: Accent[] = ["coral", "lime", "sky", "lilac"];
export const MODES: Mode[] = ["light", "dark"];

export const ACCENT_HEX: Record<Accent, string> = {
  coral: "#FF8A65",
  lime: "#B8F25B",
  sky: "#7CC4FF",
  lilac: "#C3A6FF",
};

export const STORAGE_KEY = "ys-inspector";

/** What a first-time visitor sees. */
export const DEFAULT_MODE: Mode = "dark";
export const DEFAULT_ACCENT: Accent = "lime";

/**
 * Runs inside the home theme scope before hydration, so a returning visitor never
 * sees the default theme flash. Stored values first, else the defaults: dark mode, lime accent.
 */
export const THEME_BOOT_SCRIPT = `(function(){try{var el=document.currentScript.parentElement;var s={};try{s=JSON.parse(localStorage.getItem(${JSON.stringify(
  STORAGE_KEY,
)})||"{}")}catch(e){}var m=s.mode==="dark"||s.mode==="light"?s.mode:"dark";el.setAttribute("data-mode",m);var a=${JSON.stringify(
  ACCENTS,
)}.indexOf(s.accent)>-1?s.accent:"lime";el.setAttribute("data-accent",a)}catch(e){}})();`;

