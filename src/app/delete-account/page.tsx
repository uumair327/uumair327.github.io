import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { Layout } from "@/components/layout";

import { getBaseMetadata } from "@/utils/seo";

import styles from "../legal.module.css";

export const metadata: Metadata = getBaseMetadata({
  title: "Delete Account — Formaira",
  path: "/delete-account",
  description:
    "How to permanently delete your Formaira (in.umairansari.formaira) account and associated user data, including what is deleted, what is retained, and processing timelines.",
});

export default function DeleteAccountPage() {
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
            <span className={styles.badge}>Account &amp; Data Control</span>
            <h1 className={styles.title}>Delete Your Formaira Account</h1>
            <p className={styles.meta}>
              App: <strong>Formaira</strong> (<code>in.umairansari.formaira</code>) &middot; Developer: Mohd Umair
              Ansari
            </p>
          </div>
        </header>

        <p>
          You can permanently delete your Formaira account and request the removal of your personal and study data at
          any time—either directly inside the mobile app or by email if you no longer have the app installed.
        </p>

        <section className={styles.section}>
          <h2>Option 1: Delete Directly Inside the Formaira App</h2>
          <ol className={styles.steps}>
            <li>Open the <strong>Formaira</strong> app on your device and ensure you are signed in.</li>
            <li>Tap the <strong>Profile</strong> tab in the bottom navigation bar.</li>
            <li>Scroll down and tap <strong>Delete Account</strong>.</li>
            <li>
              In the confirmation dialog, review the warning and tap <strong>Delete Permanently</strong>.
            </li>
            <li>
              If prompted for security, sign in again briefly to confirm your identity (required by Firebase
              Authentication for recent-login verification) and repeat the confirmation step.
            </li>
          </ol>
          <p>
            Your authentication account is deleted immediately, and you will be signed out and redirected to the login
            screen.
          </p>
        </section>

        <section className={styles.section}>
          <h2>Option 2: Request Deletion by Email (Without the App)</h2>
          <p>
            If you have uninstalled Formaira, cannot sign in, or want to ensure all associated cloud records are purged,
            send a deletion request from the email address registered to your account:
          </p>
          <div className={styles.callout}>
            <p>
              <strong>To:</strong> <a href="mailto:uumair327@gmail.com">uumair327@gmail.com</a>
            </p>
            <p>
              <strong>Subject:</strong> <code>Formaira Account Deletion Request</code>
            </p>
            <p>
              <strong>Include:</strong> The email address linked to your Formaira account and confirmation that you want
              your account and associated cloud data permanently deleted.
            </p>
          </div>
          <div className={styles.actions}>
            <a
              href="mailto:uumair327@gmail.com?subject=Formaira%20Account%20Deletion%20Request&body=Hello%2C%0A%0APlease%20permanently%20delete%20my%20Formaira%20account%20and%20all%20associated%20cloud%20data.%0A%0ARegistered%20email%20address%3A%20%0A"
              className={styles.primaryBtn}
            >
              Send Deletion Request Email
            </a>
            <Link href="/privacy" className={styles.secondaryBtn}>
              View Privacy Policy
            </Link>
          </div>
          <p style={{ marginTop: "1rem" }}>
            Email deletion requests are verified and processed within <strong>7 business days</strong> (and no later
            than <strong>30 days</strong>). Once completed, deletion is permanent and cannot be undone.
          </p>
        </section>

        <section className={styles.section}>
          <h2>What Data Is Deleted vs. Kept</h2>
          <div className={styles.tableWrap}>
            <table>
              <thead>
                <tr>
                  <th>Data Type</th>
                  <th>Action</th>
                  <th>Retention Period</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Firebase Authentication account (email, name, photo URL, UID)</td>
                  <td>Permanently deleted</td>
                  <td>Immediate (in-app) or within 7 business days (email request)</td>
                </tr>
                <tr>
                  <td>Cloud Firestore user data (profile preferences, bookmarks, notes, streaks, quiz progress)</td>
                  <td>Permanently deleted upon verified deletion request</td>
                  <td>Up to 30 days for full removal from backups</td>
                </tr>
                <tr>
                  <td>Local device cache, preferences &amp; widget data</td>
                  <td>Removed when clearing app storage or uninstalling</td>
                  <td>Controlled locally on your device</td>
                </tr>
                <tr>
                  <td>Anonymized crash logs &amp; aggregated analytics (Firebase Crashlytics / Analytics)</td>
                  <td>Retained without personal account identity</td>
                  <td>Automatically purged per Google Firebase retention (up to 90 days for Crashlytics logs)</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className={styles.section}>
          <h2>Deleting Specific Data Without Deleting Your Account</h2>
          <p>
            You can remove or update individual items inside Formaira at any time without closing your account—such as
            editing your profile details under <strong>Profile &rarr; Account Information</strong>, unbookmarking
            saved formulas or chapters, or removing personal notes. If you need help removing specific cloud data,
            email <a href="mailto:uumair327@gmail.com">uumair327@gmail.com</a>.
          </p>
        </section>

        <footer className={styles.footerNote}>
          <Link href="/formaira">&larr; Back to Formaira</Link>
          <Link href="/privacy">Privacy Policy &rarr;</Link>
        </footer>
      </article>
    </Layout>
  );
}
