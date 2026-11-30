import { getHome } from "@/lib/content";
import styles from "./Changelog.module.css";

export default function Changelog() {
  const { changelog } = getHome();
  return (
    <section id="changelog" aria-labelledby="changelog-title" className={styles.section}>
      <div className={styles.head}>
        <h2 id="changelog-title" className={styles.title}>
          {changelog.title}
        </h2>
        <span className={styles.subtitle}>{changelog.subtitle}</span>
      </div>
      <ol className={styles.list}>
        {changelog.items.map((item, i) => (
          <li key={`${item.when}-${item.role}`} className={styles.row}>
            <span className={styles.whenCell}>
              <span className={styles.when}>{item.when}</span>
              {i === 0 ? (
                <span className={styles.latest}>
                  <span aria-hidden="true" className={styles.latestDot} />
                  {changelog.latest}
                </span>
              ) : null}
            </span>
            <span className={styles.entry}>
              <span className={styles.role}>{item.role}</span>
              <span className={styles.text}>{item.text}</span>
            </span>
          </li>
        ))}
      </ol>
    </section>
  );
}
