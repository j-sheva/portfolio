import Script from "next/script";
import { clarityBootScript, googleBootScript } from "@/lib/consent";

type Props = { clarityId?: string; gaId?: string };

/**
 * Microsoft Clarity and Google Analytics 4. A tool without an ID loads nothing.
 * IDs: NEXT_PUBLIC_CLARITY_ID / NEXT_PUBLIC_GA_ID, or meta.clarityId / meta.gaId in content/home.json.
 * Never give a script the id "clarity" or "gtag": the browser exposes element ids on window.
 */
export default function Analytics({ clarityId, gaId }: Props) {
  return (
    <>
      {gaId ? (
        <Script id="ga4-boot" strategy="afterInteractive">
          {googleBootScript(gaId)}
        </Script>
      ) : null}
      {clarityId ? (
        <Script id="ms-clarity-boot" strategy="afterInteractive">
          {clarityBootScript(clarityId)}
        </Script>
      ) : null}
    </>
  );
}
