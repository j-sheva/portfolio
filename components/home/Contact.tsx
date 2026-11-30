"use client";

import { useEffect, useRef, useState } from "react";
import { getHome } from "@/lib/content";
import { track } from "@/lib/analytics";
import { InkHighlight } from "./Highlight";
import styles from "./Contact.module.css";

const ArrowIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M7 17L17 7" />
    <path d="M8 7h9v9" />
  </svg>
);

const DownloadIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 4v11" />
    <path d="M7 10l5 5 5-5" />
    <path d="M5 20h14" />
  </svg>
);

export default function Contact() {
  const { contact, meta } = getHome();
  const t = contact.terminal;
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(meta.email);
    } catch {
      // Clipboard blocked: the address is still visible and clickable.
    }
    setCopied(true);
    track("email_copy", { location: "contact" });
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 1800);
  };

  const prompt = (
    <>
      <span className={styles.muted}>{t.prompt}</span> <span className={styles.percent}>%</span>
    </>
  );

  return (
    <section id="contact" aria-labelledby="contact-title" className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.lead}>
          <h2 id="contact-title" className={styles.title}>
            {contact.titleBefore} <InkHighlight>{contact.highlight}</InkHighlight>
            {contact.titleAfter}
          </h2>
          <p className={styles.text}>{contact.text}</p>
        </div>

        <div role="region" aria-label={t.label} className={styles.terminal}>
          <div className={styles.bar}>
            <span aria-hidden="true" className={styles.dots}>
              <span />
              <span />
              <span className={styles.dotAccent} />
            </span>
            <span className={styles.barTitle}>{t.title}</span>
          </div>
          <div className={styles.body}>
            <p className={styles.line}>
              {prompt} {t.command}
            </p>
            <div className={styles.row}>
              <span className={styles.key}>{t.keys.email}</span>
              <a href={`mailto:${meta.email}`} className={styles.value} onClick={() => track("email_click", { location: "contact" })}>
                {meta.email}
              </a>
              <button type="button" className={copied ? `${styles.copyButton} ${styles.copied}` : styles.copyButton} onClick={copyEmail} aria-label={t.copyLabel}>
                <span aria-live="polite">{copied ? t.copied : t.copy}</span>
              </button>
            </div>
            <div className={styles.row}>
              <span className={styles.key}>{t.keys.linkedin}</span>
              <a href={meta.linkedin} target="_blank" rel="noopener" className={styles.value} onClick={() => track("linkedin_click")}>
                {t.linkedinText}
                <ArrowIcon />
              </a>
            </div>
            <div className={styles.row}>
              <span className={styles.key}>{t.keys.behance}</span>
              <a href={meta.behance} target="_blank" rel="noopener" className={styles.value} onClick={() => track("behance_click")}>
                {t.behanceText}
                <ArrowIcon />
              </a>
            </div>
            <div className={styles.row}>
              <span className={styles.key}>{t.keys.cv}</span>
              <a href={meta.cv} download className={styles.value} onClick={() => track("cv_download", { location: "contact" })}>
                {t.cvText}
                <DownloadIcon />
              </a>
            </div>
            <div className={styles.row}>
              <span className={styles.key}>{t.keys.status}</span>
              <span className={styles.value}>
                <span aria-hidden="true" className={styles.statusDot} />
                {t.status}
              </span>
            </div>
            <p className={`${styles.line} ${styles.lastLine}`}>
              {prompt} <span aria-hidden="true" className={styles.caret} />
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
