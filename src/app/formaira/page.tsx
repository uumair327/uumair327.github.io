import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { Layout } from "@/components/layout";

import { getBaseMetadata } from "@/utils/seo";

import styles from "../legal.module.css";

export const metadata: Metadata = getBaseMetadata({
  title: "Formaira — STEM Formula Reference & Study App",
  path: "/formaira",
  description:
    "Formaira is an educational reference and study app for Mathematics, Physics, and Chemistry formulas, quizzes, flashcards, streaks, and study planning.",
});

export default function FormairaPage() {
  return (
    <Layout>
      <article className={styles.page}>
        <header className={styles.hero}>
          <Image
            src="/img/formaira-icon.png"
            alt="Formaira app icon"
            width={76}
            height={76}
            className={styles.icon}
          />
          <div>
            <span className={styles.badge}>Educational App</span>
            <h1 className={styles.title}>Formaira</h1>
            <p className={styles.meta}>
              Formula Reference &amp; Study Companion &middot; Developed by Mohd Umair Ansari &middot;{" "}
              <code>in.umairansari.formaira</code>
            </p>
          </div>
        </header>

        <p>
          <strong>Formaira</strong> is an educational reference and study tool designed to help students learn, review,
          and organize mathematical and scientific formulas across secondary, higher secondary, and undergraduate
          courses.
        </p>

        <div className={styles.actions}>
          <Link href="/privacy" className={styles.primaryBtn}>
            Privacy Policy
          </Link>
          <Link href="/delete-account" className={styles.secondaryBtn}>
            Account Deletion
          </Link>
        </div>

        <section className={styles.section}>
          <h2>Key Features</h2>
          <div className={styles.grid}>
            <div className={styles.card}>
              <h3>Formula Reference Library</h3>
              <p>
                Structured equations across Mathematics, Physics, and Chemistry with variable definitions, SI units,
                and contextual notes.
              </p>
            </div>
            <div className={styles.card}>
              <h3>Curriculum Organization</h3>
              <p>
                Chapters organized by academic level and board so you can focus on the formulas relevant to your
                syllabus and bookmark favorites.
              </p>
            </div>
            <div className={styles.card}>
              <h3>Practice &amp; Study Streaks</h3>
              <p>
                Daily streak tracking, flashcards, multiple-choice recall quizzes, achievements, and a personal study
                planner to build consistent habits.
              </p>
            </div>
            <div className={styles.card}>
              <h3>Offline-First &amp; Widgets</h3>
              <p>
                Local caching for offline study, light and dark themes, multi-language support, and native home screen
                widgets for streaks and upcoming tasks.
              </p>
            </div>
          </div>
        </section>

        <section className={styles.section}>
          <h2>Why Formaira Uses Google Sign-In</h2>
          <p>
            Formaira offers optional Google Sign-In (via Firebase Authentication) solely to make signing in fast and
            secure and to synchronize your bookmarks, notes, streaks, and study progress across devices. Only basic
            account identity information (email address, display name, and profile photo URL) is requested.
          </p>
          <p>
            Read our full <Link href="/privacy">Privacy Policy</Link> for complete details on data handling, Google API
            Limited Use compliance, and security, or visit our <Link href="/delete-account">Account Deletion page</Link>{" "}
            to remove your account and data at any time.
          </p>
        </section>

        <section className={styles.section}>
          <h2>Support &amp; Contact</h2>
          <ul>
            <li>
              <strong>Developer:</strong> Mohd Umair Ansari
            </li>
            <li>
              <strong>Email:</strong> <a href="mailto:uumair327@gmail.com">uumair327@gmail.com</a>
            </li>
            <li>
              <strong>Website:</strong> <a href="https://umairansari.in/">https://umairansari.in/</a>
            </li>
          </ul>
        </section>
      </article>
    </Layout>
  );
}
