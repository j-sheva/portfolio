"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { getHome } from "@/lib/content";
import { getConsent, setConsent, type ConsentChoice } from "@/lib/consent";
import { track } from "@/lib/analytics";
import { OPEN_COOKIE_SETTINGS } from "./CookieSettingsButton";
import styles from "./CookieBanner.module.css";

/** Yellow sticky-note banner. Accept and Reject carry equal weight; reopened from the footer. */
export default function CookieBanner() {
  const { cookieBanner } = getHome();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const show = () => setOpen(true);
    if (getConsent() === null) show();
    window.addEventListener(OPEN_COOKIE_SETTINGS, show);
    return () => window.removeEventListener(OPEN_COOKIE_SETTINGS, show);
  }, []);

  if (!open) return null;

  const choose = (choice: ConsentChoice) => {
    setConsent(choice);
    if (choice === "accepted") track("cookie_consent", { choice });
    setOpen(false);
  };

  return (
    <section role="dialog" aria-labelledby="cookie-title" aria-describedby="cookie-text" className={styles.banner}>
      <p id="cookie-title" className={styles.title}>
        {cookieBanner.title}
      </p>
      <p id="cookie-text" className={styles.text}>
        {cookieBanner.text}{" "}
        <Link href="/privacy" className={styles.link}>
          {cookieBanner.privacyLink}
        </Link>
      </p>
      <div className={styles.actions}>
        <button type="button" className={styles.button} onClick={() => choose("accepted")}>
          {cookieBanner.accept}
        </button>
        <button type="button" className={styles.button} onClick={() => choose("rejected")}>
          {cookieBanner.reject}
        </button>
      </div>
    </section>
  );
}
