"use client";

import { getHome } from "@/lib/content";
import Draggable from "./Draggable";
import styles from "./ResultsStrip.module.css";

// Tilt, tape angle (relative to the note) and small top offset of each sticky, from Figma.
const ROTATION = [-2, 1.5, -1, 2];
const TAPE = [4.6, -4.3, 5.6, 0];
const OFFSET = [10, 0, 4, 1];
const TAPE_TOP = [-18, -4, -16, -8];

export default function ResultsStrip() {
  const { stats, statsLabel } = getHome();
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
          </div>
        </Draggable>
      ))}
    </section>
  );
}
