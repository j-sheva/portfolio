"use client";

import { useState } from "react";
import { AUDIENCES, getHome, resolveHref } from "@/lib/content";
import { FrameHighlight } from "./Highlight";
import { useHome } from "./HomeState";
import Inspector from "./Inspector";
import Stickers from "./Stickers";
import styles from "./Hero.module.css";

function CtaLink({ href, className, children }: { href: string; className: string; children: React.ReactNode }) {
  const isCv = href === "cv";
  return (
    <a href={resolveHref(href)} className={className} download={isCv || undefined}>
      {children}
    </a>
  );
}

export default function Hero() {
  const { hero, inspector, meta, cursors } = getHome();
  const { audience, dragging } = useHome();
  const [you, setYou] = useState<{ x: number; y: number } | null>(null);
  const copy = hero[audience];

  // The "You" label follows the visitor's mouse (fine pointers only).
  const onMouseMove = (event: React.MouseEvent<HTMLElement>) => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const el = event.currentTarget;
    const rect = el.getBoundingClientRect();
    const scale = el.offsetWidth ? rect.width / el.offsetWidth : 1;
    setYou({ x: (event.clientX - rect.left) / scale, y: (event.clientY - rect.top) / scale });
  };

  return (
    <section
      aria-labelledby="hero-title"
      className={styles.hero}
      onMouseMove={onMouseMove}
      onMouseLeave={() => setYou(null)}
    >
      <div className={styles.copy}>
        <div className={styles.pills}>
          <span className={styles.pill}>
            {inspector.viewingAsPill} <strong>{inspector.audiences[audience]}</strong>
          </span>
          <span className={`${styles.pill} ${styles.statusPill}`}>
            <span aria-hidden="true" className={styles.statusDot} />
            {meta.status}
          </span>
        </div>
        {/* All three versions sit in one grid cell, so the block keeps the tallest one's height
            and nothing below it jumps when the audience changes. Only the active one is visible. */}
        <div className={styles.stack}>
          {AUDIENCES.map((id) => {
            const c = hero[id];
            const active = id === audience;
            const title = (
              <>
                {c.title}{" "}
                {/* As in Figma: on desktop the highlighted word gets its own line when nothing follows it. */}
                {c.after ? null : <br className={styles.titleBreak} />}
                <FrameHighlight>{c.highlight}</FrameHighlight>
                {c.after ? ` ${c.after}` : null}
              </>
            );
            return (
              <div key={id} className={styles.layer} data-active={active || undefined} aria-hidden={active ? undefined : true}>
                {active ? (
                  <h1 id="hero-title" className={styles.title}>{title}</h1>
                ) : (
                  <p className={styles.title}>{title}</p>
                )}
                <p className={styles.text}>{c.text}</p>
              </div>
            );
          })}
        </div>
        <div className={styles.actions}>
          <CtaLink href={copy.primary.href} className={styles.primary}>
            {copy.primary.label}
          </CtaLink>
          <CtaLink href={copy.secondary.href} className={styles.secondary}>
            {copy.secondary.label}
          </CtaLink>
        </div>
      </div>

      {/* The board keeps Figma's 440×600 "Inspector area", so stickers land exactly where they were placed. */}
      <div className={styles.board}>
        <div className={styles.area}>
          <div className={styles.inspectorSlot}>
            <Inspector />
          </div>
          <Stickers />
        </div>
      </div>

      <div aria-hidden="true" className={styles.yCursor}>
        <svg width="22" height="22" viewBox="0 0 24 24">
          <path d="M4 2l16 9-7 2-3 7z" fill="var(--ink)" stroke="#FFFFFF" strokeWidth="1.5" strokeLinejoin="round" />
        </svg>
        <span className={styles.yLabel}>{cursors.yuliia}</span>
      </div>
      {you && !dragging ? (
        <span aria-hidden="true" className={styles.youLabel} style={{ left: Math.round(you.x + 16), top: Math.round(you.y + 20) }}>
          {cursors.you}
        </span>
      ) : null}
    </section>
  );
}
