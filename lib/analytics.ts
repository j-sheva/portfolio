// Event tracking: sent to Microsoft Clarity as custom events, only after the visitor accepts.
import { getConsent } from "./consent";

export type EventParams = Record<string, string | number | boolean>;

export function track(name: string, params: EventParams = {}): void {
  if (typeof window === "undefined" || typeof window.clarity !== "function") return;
  if (getConsent() !== "accepted") return;
  // Clarity events carry only a name, so the main parameter goes into it: "case_open:evadav".
  const first = Object.values(params)[0];
  window.clarity("event", first === undefined ? name : `${name}:${String(first)}`);
}
