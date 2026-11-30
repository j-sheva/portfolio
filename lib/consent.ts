// Note: never give an element the id "clarity": the browser exposes it as window.clarity.
// Visitor consent for analytics, stored in this browser for ~6 months.
// Until the visitor accepts, Microsoft Clarity runs without cookies and no custom events are sent.

export type ConsentChoice = "accepted" | "rejected";

const KEY = "ys-consent";
const MAX_AGE_MS = 1000 * 60 * 60 * 24 * 182;
export const CONSENT_CHANGE = "consent-change";

type Stored = { choice: ConsentChoice; at: number };

type ClarityFn = ((...args: unknown[]) => void) & { q?: unknown[] };
declare global {
  interface Window {
    clarity?: ClarityFn;
  }
}

export function getConsent(): ConsentChoice | null {
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return null;
    const stored = JSON.parse(raw) as Stored;
    if (!stored || Date.now() - stored.at > MAX_AGE_MS) return null;
    return stored.choice === "accepted" || stored.choice === "rejected" ? stored.choice : null;
  } catch {
    return null;
  }
}

export function setConsent(choice: ConsentChoice): void {
  try {
    window.localStorage.setItem(KEY, JSON.stringify({ choice, at: Date.now() } satisfies Stored));
  } catch {
    // Storage blocked: the choice still applies for this visit.
  }
  applyClarityConsent(choice);
  window.dispatchEvent(new CustomEvent(CONSENT_CHANGE, { detail: choice }));
}

/** Tells Clarity what the visitor chose. Ads storage is never granted. */
export function applyClarityConsent(choice: ConsentChoice | null): void {
  if (typeof window.clarity !== "function") return;
  window.clarity("consentv2", {
    ad_Storage: "denied",
    analytics_Storage: choice === "accepted" ? "granted" : "denied",
  });
}

/**
 * Runs before Clarity's tag loads: creates the call queue and queues the stored choice,
 * so the first thing Clarity sees is "denied" unless the visitor accepted earlier.
 */
export function clarityBootScript(projectId: string): string {
  return `(function(c,l,a,r,i,t,y){
c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
var g="denied";try{var s=JSON.parse(localStorage.getItem(${JSON.stringify(KEY)})||"null");if(s&&s.choice==="accepted"&&Date.now()-s.at<${MAX_AGE_MS})g="granted";}catch(e){}
c[a]("consentv2",{ad_Storage:"denied",analytics_Storage:g});
t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
})(window,document,"clarity","script",${JSON.stringify(projectId)});`;
}
