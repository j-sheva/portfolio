"use client";

import Link from "next/link";
import { getHome } from "@/lib/content";
import { track } from "@/lib/analytics";
import Draggable from "./Draggable";
import styles from "./ResultsStrip.module.css";

// Tilt, tape angle (relative to the note) and small top offset of each sticky, from Figma.
const ROTATION = [-2, 1.5, -1, 2];
const TAPE = [4.6, -4.3, 5.6, 0];
const OFFSET = [10, 0, 4, 1];
const TAPE_TOP = [-18, -4, -16, -8];

export default function ResultsStrip() {
  const { stats, statsLabel, statsOpen } = getHome();
  return (
    <section aria-label={statsLabel} className={styles.strip}>
      {stats.map((stat, i) => (
        <Draggable key={stat.tag} id={`s${i + 1}`} label={stat.tag} base={1} handles className={styles.stat}>
          <div
            className={styles.note}
            style={{ marginTop: OFFSET[i % OFFSET.length], transform: `rotate(${ROTATION[i % ROTATION.length]}deg)` }}
          >
            <span aria-hidden="true" className={styles.tape} style={{ top: TAPE_TOP[i % TAPE_TOP.length], transform: `rotate(${TAPE[i % TAPE.length]}deg)` }} />
            <span className={styles.source}>{stat.source}</span>
            <span className={styles.value}>{stat.value}</span>
            <span className={styles.label}>{stat.label}</span>
            {stat.case ? (
              <Link
                href={`/work/${stat.case}`}
                className={styles.open}
                aria-label={`${statsOpen} ${stat.source}`}
                onClick={() => track("case_open", { slug: stat.case, source: "sticky" })}
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M7 17L17 7" />
                  <path d="M8 7h9v9" />
                </svg>
              </Link>
            ) : null}
          </div>
        </Draggable>
      ))}
    </section>
  );
}
