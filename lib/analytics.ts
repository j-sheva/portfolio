// Event tracking: sent to Google Analytics and as Microsoft Clarity custom events,
// only after the visitor accepts.
import { getConsent } from "./consent";

export type EventParams = Record<string, string | number | boolean>;

export function track(name: string, params: EventParams = {}): void {
  if (typeof window === "undefined") return;
  if (getConsent() !== "accepted") return;
  if (typeof window.gtag === "function") window.gtag("event", name, params);
  if (typeof window.clarity === "function") {
    // Clarity events carry only a name, so the main parameter goes into it: "case_open:evadav".
    const first = Object.values(params)[0];
    window.clarity("event", first === undefined ? name : `${name}:${String(first)}`);
  }
}
