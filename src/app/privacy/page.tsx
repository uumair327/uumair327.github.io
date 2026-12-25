import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { Layout } from "@/components/layout";

import { getBaseMetadata } from "@/utils/seo";

import styles from "../legal.module.css";

export const metadata: Metadata = getBaseMetadata({
  title: "Privacy Policy — Formaira",
  path: "/privacy",
  description:
    "Privacy Policy for Formaira (in.umairansari.formaira) by Mohd Umair Ansari, detailing data collection, Google Sign-In usage, security, retention, and account deletion.",
});

export default function PrivacyPolicyPage() {
  return (
    <Layout>
      <article className={styles.page}>
        <header className={styles.hero}>
          <Image
            src="/img/formaira-icon.png"
            alt="Formaira app icon"
            width={68}
            height={68}
            className={styles.icon}
          />
          <div>
            <span className={styles.badge}>Legal &amp; Privacy</span>
            <h1 className={styles.title}>Privacy Policy — Formaira</h1>
            <p className={styles.meta}>
              Package: <code>in.umairansari.formaira</code> &middot; Developer: Mohd Umair Ansari &middot; Last updated:
              December 25, 2026
            </p>
          </div>
        </header>

        <div className={styles.callout}>
          <p>
            <strong>Summary:</strong> Formaira collects only the data needed to authenticate your account, sync your
            formulas and study progress, and keep the app reliable. We do <strong>not</strong> sell your personal data,
            and we do <strong>not</strong> display third-party behavioral ads.
          </p>
        </div>

        <nav className={styles.toc} aria-label="Table of contents">
          <p className={styles.tocTitle}>On this page</p>
          <ol className={styles.tocList}>
            <li>
              <a href="#overview">Overview</a>
            </li>
            <li>
              <a href="#information-collected">Information We Collect</a>
            </li>
            <li>
              <a href="#how-we-use">How We Use Information</a>
            </li>
            <li>
              <a href="#google-user-data">Google User Data &amp; Limited Use</a>
            </li>
            <li>
              <a href="#sharing">Data Sharing &amp; Service Providers</a>
            </li>
            <li>
              <a href="#security">Data Storage &amp; Security</a>
            </li>
            <li>
              <a href="#retention-deletion">Data Retention &amp; Deletion</a>
            </li>
            <li>
              <a href="#children">Children&apos;s Privacy</a>
            </li>
            <li>
              <a href="#changes">Changes to This Policy</a>
            </li>
            <li>
              <a href="#contact">Contact Information</a>
            </li>
          </ol>
        </nav>

        <section id="overview" className={styles.section}>
          <h2>1. Overview</h2>
          <p>
            This Privacy Policy describes how <strong>Formaira</strong> (&ldquo;Formaira&rdquo;, &ldquo;we&rdquo;,
            &ldquo;our&rdquo;, or &ldquo;us&rdquo;), developed by <strong>Mohd Umair Ansari</strong>, collects, uses,
            stores, and protects your information when you use the Formaira mobile application (Android package{" "}
            <code>in.umairansari.formaira</code> and iOS bundle identifier <code>in.umairansari.formaira</code>) and
            related pages hosted at <a href="https://umairansari.in/">https://umairansari.in/</a>.
          </p>
          <p>
            Formaira is an educational reference and study tool that helps students organize, learn, and review
            Mathematics, Physics, and Chemistry formulas with quizzes, flashcards, streaks, and personal study notes.
          </p>
        </section>

        <section id="information-collected" className={styles.section}>
          <h2>2. Information We Collect</h2>
          <p>Depending on the features you use, Formaira may process the following categories of information:</p>

          <h3>A. Account &amp; Authentication Information</h3>
          <ul>
            <li>
              <strong>Google Sign-In / Email Account:</strong> When you create an account or sign in using Email &amp;
              Password or Google Sign-In (via Firebase Authentication), we receive your email address, display name,
              profile picture URL (if available), and a unique Firebase User ID (UID).
            </li>
            <li>
              <strong>Account Settings:</strong> Academic level/grade, selected curriculum/board, study goal, and
              notification preferences.
            </li>
          </ul>

          <h3>B. Study Progress &amp; User Content</h3>
          <ul>
            <li>
              Bookmarked formulas and chapters, personal formula notes, quiz scores, daily study streaks, mastery
              statistics, achievements, and study planner items synchronized with Cloud Firestore and cached locally on
              your device for offline access.
            </li>
          </ul>

          <h3>C. Diagnostics &amp; App Analytics</h3>
          <ul>
            <li>
              <strong>Firebase Analytics:</strong> Aggregated app usage events and basic device/OS information to
              understand which study features are helpful and improve usability.
            </li>
            <li>
              <strong>Firebase Crashlytics:</strong> Crash logs, stack traces, and diagnostic metadata used solely to
              identify and fix bugs and maintain app stability.
            </li>
          </ul>

          <h3>D. Optional Device Permissions</h3>
          <ul>
            <li>
              <strong>Microphone (<code>RECORD_AUDIO</code>):</strong> Requested only if you choose to use voice input
              inside the study assistant. Audio is processed through your device&apos;s speech-recognition service to
              convert speech to text and is not stored on our servers.
            </li>
            <li>
              <strong>Local Storage &amp; Home Screen Widgets:</strong> Used to cache formulas offline, remember
              language and theme preferences, and display streak or study-planner snapshots in native home screen
              widgets.
            </li>
          </ul>
        </section>

        <section id="how-we-use" className={styles.section}>
          <h2>3. How We Use Information</h2>
          <ul>
            <li>To create, authenticate, and manage your Formaira account.</li>
            <li>To personalize your formula library according to your selected curriculum and grade level.</li>
            <li>To save and synchronize your bookmarks, notes, streaks, quizzes, and study progress across devices.</li>
            <li>To monitor app performance, diagnose crashes, and improve reliability and features.</li>
            <li>To respond to user support, privacy, and account-deletion requests.</li>
          </ul>
        </section>

        <section id="google-user-data" className={styles.section}>
          <h2>4. Google User Data &amp; Limited Use</h2>
          <p>
            Formaira uses Google Sign-In strictly for user authentication. We request only basic profile identity
            scopes (your email address, name, and profile photo) to let you sign in and display your profile inside the
            app.
          </p>
          <div className={styles.callout}>
            <p>
              <strong>Google API Services User Data Policy Compliance:</strong> Formaira&apos;s use and transfer to any
              other app of information received from Google APIs will adhere to the{" "}
              <a
                href="https://developers.google.com/terms/api-services-user-data-policy"
                target="_blank"
                rel="noopener noreferrer"
              >
                Google API Services User Data Policy
              </a>
              , including the Limited Use requirements.
            </p>
          </div>
          <ul>
            <li>We do <strong>not</strong> access Gmail, Google Drive, Google Contacts, Google Calendar, or other sensitive Google services.</li>
            <li>We do <strong>not</strong> sell, rent, or trade Google user data to third parties or data brokers.</li>
            <li>We do <strong>not</strong> use Google user data for targeted advertising or creditworthiness evaluation.</li>
            <li>We do <strong>not</strong> allow humans to read your personal data except with your explicit consent, for security/abuse investigation, or as required by law.</li>
          </ul>
        </section>

        <section id="sharing" className={styles.section}>
          <h2>5. Data Sharing &amp; Service Providers</h2>
          <p>
            We do not sell your personal information. We share data only with trusted infrastructure providers strictly
            necessary to operate Formaira:
          </p>
          <div className={styles.tableWrap}>
            <table>
              <thead>
                <tr>
                  <th>Provider</th>
                  <th>Purpose</th>
                  <th>Data Processed</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Google Firebase Authentication</td>
                  <td>Account creation &amp; sign-in</td>
                  <td>Email, display name, profile photo URL, UID</td>
                </tr>
                <tr>
                  <td>Google Cloud Firestore</td>
                  <td>Cloud database &amp; cross-device sync</td>
                  <td>Profile preferences, bookmarks, notes, streaks, progress</td>
                </tr>
                <tr>
                  <td>Google Firebase Analytics</td>
                  <td>Product analytics</td>
                  <td>Usage events, device/OS metadata, app instance ID</td>
                </tr>
                <tr>
                  <td>Google Firebase Crashlytics</td>
                  <td>Crash &amp; stability monitoring</td>
                  <td>Crash logs, stack traces, device diagnostics</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Google&apos;s privacy practices are described in the{" "}
            <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">
              Google Privacy Policy
            </a>{" "}
            and{" "}
            <a href="https://firebase.google.com/support/privacy" target="_blank" rel="noopener noreferrer">
              Firebase Privacy &amp; Security documentation
            </a>
            . We may also disclose information if legally required to comply with applicable laws or court orders.
          </p>
        </section>

        <section id="security" className={styles.section}>
          <h2>6. Data Storage &amp; Security</h2>
          <ul>
            <li>
              <strong>Encryption in Transit:</strong> All network communication between Formaira and Google Firebase
              services is encrypted using HTTPS/TLS.
            </li>
            <li>
              <strong>Access Control:</strong> Cloud data is isolated per authenticated user via Firebase Authentication
              and Cloud Firestore security rules.
            </li>
            <li>
              <strong>Local Storage:</strong> Offline caches and preferences remain on your device and are cleared when
              you clear app storage or uninstall the app.
            </li>
          </ul>
        </section>

        <section id="retention-deletion" className={styles.section}>
          <h2>7. Data Retention &amp; Account Deletion</h2>
          <p>
            We retain your account and study data for as long as your Formaira account remains active. You may delete
            your account and request removal of associated personal data at any time:
          </p>
          <ul>
            <li>
              <strong>In-App:</strong> Open Formaira &rarr; <strong>Profile</strong> &rarr;{" "}
              <strong>Delete Account</strong> &rarr; confirm <strong>Delete Permanently</strong>.
            </li>
            <li>
              <strong>Web / Email Request:</strong> Visit our{" "}
              <Link href="/delete-account">Account Deletion page</Link> or email{" "}
              <a href="mailto:uumair327@gmail.com">uumair327@gmail.com</a> from your registered email address.
            </li>
          </ul>
          <p>
            Anonymized diagnostic and analytics logs may be retained by Firebase according to Google&apos;s standard
            retention schedules before automatic expiration.
          </p>
        </section>

        <section id="children" className={styles.section}>
          <h2>8. Children&apos;s Privacy</h2>
          <p>
            Formaira is intended for students aged <strong>13 and older</strong>. We do not knowingly collect personal
            information from children under 13. If you believe a child under 13 has provided personal data to Formaira,
            please contact us at <a href="mailto:uumair327@gmail.com">uumair327@gmail.com</a> so we can promptly delete
            the account and associated records.
          </p>
        </section>

        <section id="changes" className={styles.section}>
          <h2>9. Changes to This Policy</h2>
          <p>
            We may update this Privacy Policy from time to time to reflect app updates, legal requirements, or service
            changes. The &ldquo;Last updated&rdquo; date at the top of this page indicates when the policy was most
            recently revised.
          </p>
        </section>

        <section id="contact" className={styles.section}>
          <h2>10. Contact Information</h2>
          <p>If you have questions about this Privacy Policy or your personal data, please contact:</p>
          <ul>
            <li>
              <strong>Developer:</strong> Mohd Umair Ansari
            </li>
            <li>
              <strong>Email:</strong> <a href="mailto:uumair327@gmail.com">uumair327@gmail.com</a>
            </li>
            <li>
              <strong>App Homepage:</strong> <Link href="/formaira">https://umairansari.in/formaira/</Link>
            </li>
            <li>
              <strong>Website:</strong> <a href="https://umairansari.in/">https://umairansari.in/</a>
            </li>
          </ul>
        </section>

        <footer className={styles.footerNote}>
          <Link href="/formaira">&larr; Back to Formaira</Link>
          <Link href="/delete-account">Account Deletion Instructions &rarr;</Link>
        </footer>
      </article>
    </Layout>
  );
}
