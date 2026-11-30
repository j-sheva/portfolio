import Script from "next/script";
import { clarityBootScript } from "@/lib/consent";

/** Microsoft Clarity. Without NEXT_PUBLIC_CLARITY_ID (or meta.clarityId in content/home.json) nothing loads. */
export default function Analytics({ clarityId }: { clarityId?: string }) {
  if (!clarityId) return null;
  return (
    <Script id="ms-clarity-boot" strategy="afterInteractive">
      {clarityBootScript(clarityId)}
    </Script>
  );
}
