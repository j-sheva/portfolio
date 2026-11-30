import type { Metadata } from "next";
import SiteShell from "@/components/SiteShell";
import privacy from "@/content/privacy.json";
import styles from "./privacy.module.css";

export const metadata: Metadata = {
  title: "Privacy — Yuliia Shevchenko",
  description: "What this site collects with Microsoft Clarity, and how to change your choice.",
};

// Turns plain URLs in the text into links.
function withLinks(text: string) {
  return text.split(/(https?:\/\/\S+)/g).map((part, i) =>
    /^https?:\/\//.test(part) ? (
      <a key={i} href={part} target="_blank" rel="noopener">
        {part}
      </a>
    ) : (
      part
    ),
  );
}

export default function PrivacyPage() {
  return (
    <SiteShell>
      <article className={styles.page}>
        <h1 className={styles.title}>{privacy.title}</h1>
        <p className={styles.updated}>{privacy.updated}</p>
        {privacy.sections.map((section) => (
          <section key={section.title} className={styles.section}>
            <h2 className={styles.heading}>{section.title}</h2>
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph} className={styles.paragraph}>
                {withLinks(paragraph)}
              </p>
            ))}
          </section>
        ))}
      </article>
    </SiteShell>
  );
}
