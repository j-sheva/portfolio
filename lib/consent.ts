// Note: never give an element the id "clarity": the browser exposes it as window.clarity.
// Visitor consent for analytics, stored in this browser for ~6 months.
// Until the visitor accepts, Microsoft Clarity and Google Analytics run without cookies
// (Clarity consentv2 and Google Consent Mode v2, both "denied") and no custom events are sent.

export type ConsentChoice = "accepted" | "rejected";

const KEY = "ys-consent";
const MAX_AGE_MS = 1000 * 60 * 60 * 24 * 182;
export const CONSENT_CHANGE = "consent-change";

type Stored = { choice: ConsentChoice; at: number };

type ClarityFn = ((...args: unknown[]) => void) & { q?: unknown[] };
declare global {
  interface Window {
    clarity?: ClarityFn;
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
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
  applyGoogleConsent(choice);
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

/** Google Consent Mode v2: only analytics can be granted; ads stay denied. */
export function applyGoogleConsent(choice: ConsentChoice | null): void {
  if (typeof window.gtag !== "function") return;
  window.gtag("consent", "update", { analytics_storage: choice === "accepted" ? "granted" : "denied" });
  if (choice !== "accepted") clearGoogleCookies();
}

/** Removes the _ga cookies GA set while consent was granted. */
function clearGoogleCookies(): void {
  const host = window.location.hostname;
  const domains = ["", host, "." + host, "." + host.split(".").slice(-2).join(".")];
  for (const cookie of document.cookie.split(";")) {
    const name = cookie.split("=")[0].trim();
    if (!name.startsWith("_ga")) continue;
    for (const domain of domains) {
      document.cookie = `${name}=; Max-Age=0; path=/${domain ? `; domain=${domain}` : ""}`;
    }
  }
}

/** Runs before gtag.js loads: consent defaults first, then the GA4 config. */
export function googleBootScript(measurementId: string): string {
  return `(function(){
if(navigator.webdriver)return;
try{var q=new URLSearchParams(location.search).get("me");if(q==="1")localStorage.setItem("ys-me","1");if(q==="0")localStorage.removeItem("ys-me");if(localStorage.getItem("ys-me")==="1")return;}catch(e){}
window.dataLayer=window.dataLayer||[];window.gtag=function(){window.dataLayer.push(arguments);};
var g="denied";try{var s=JSON.parse(localStorage.getItem(${JSON.stringify(KEY)})||"null");if(s&&s.choice==="accepted"&&Date.now()-s.at<${MAX_AGE_MS})g="granted";}catch(e){}
gtag("consent","default",{ad_storage:"denied",ad_user_data:"denied",ad_personalization:"denied",analytics_storage:g});
gtag("js",new Date());gtag("config",${JSON.stringify(measurementId)});
var t=document.createElement("script");t.async=true;t.src="https://www.googletagmanager.com/gtag/js?id="+encodeURIComponent(${JSON.stringify(measurementId)});
document.head.appendChild(t);
})();`;
}

// Both boot scripts stop when navigator.webdriver is set: Vercel's screenshot bot and other
// automated browsers open every deployment and would show up as visits.
// They also stop for the site owner: opening any page with ?me=1 once marks this browser
// (localStorage "ys-me"), and analytics never load in it again; ?me=0 removes the mark.

/**
 * Runs before Clarity's tag loads: creates the call queue and queues the stored choice,
 * so the first thing Clarity sees is "denied" unless the visitor accepted earlier.
 */
export function clarityBootScript(projectId: string): string {
  return `(function(c,l,a,r,i,t,y){
if(navigator.webdriver)return;
try{var q=new URLSearchParams(location.search).get("me");if(q==="1")localStorage.setItem("ys-me","1");if(q==="0")localStorage.removeItem("ys-me");if(localStorage.getItem("ys-me")==="1")return;}catch(e){}
c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
var g="denied";try{var s=JSON.parse(localStorage.getItem(${JSON.stringify(KEY)})||"null");if(s&&s.choice==="accepted"&&Date.now()-s.at<${MAX_AGE_MS})g="granted";}catch(e){}
c[a]("consentv2",{ad_Storage:"denied",analytics_Storage:g});
t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
})(window,document,"clarity","script",${JSON.stringify(projectId)});`;
}
