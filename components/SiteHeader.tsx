"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { getHome } from "@/lib/content";
import styles from "./SiteHeader.module.css";

export default function SiteHeader() {
  const { meta, nav, header } = getHome();
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  // Escape closes the mobile menu.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className={styles.bar} data-open={open || undefined}>
      <header className={styles.header}>
        <Link href="/" className={styles.brand} onClick={close}>
          <span className={styles.name}>{meta.name}</span>
          <span className={styles.role}>{meta.role}</span>
        </Link>
        <button
          type="button"
          className={styles.burger}
          aria-expanded={open}
          aria-controls="site-nav"
          aria-label={open ? header.menuClose : header.menuOpen}
          onClick={() => setOpen((v) => !v)}
        >
          <span aria-hidden="true" />
          <span aria-hidden="true" />
          <span aria-hidden="true" />
        </button>
        <nav id="site-nav" aria-label="Main" className={styles.nav}>
          {nav.map((item) => (
            <Link key={item.href} href={item.href} className={styles.link} onClick={close}>
              {item.label}
            </Link>
          ))}
          <a href={meta.cv} download className={`${styles.link} ${styles.cv}`} onClick={close}>
            {header.cv}
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M12 4v11" />
              <path d="M7 10l5 5 5-5" />
              <path d="M5 20h14" />
            </svg>
          </a>
          <a href={`mailto:${meta.email}`} className={styles.email} onClick={close}>
            {header.email}
          </a>
        </nav>
      </header>
    </div>
  );
}
