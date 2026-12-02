import { get, set } from "idb-keyval";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Download,
  ShieldCheck,
} from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { ButtonLink, Empty, Eyebrow, Notice } from "../components/UI";
import { dayKey, downloadFile, newId } from "../lib/model";
import { api, useApp } from "../lib/store";
import { extraFeatures, FeatureCards, PhaseExplorer } from "./Landing";
export function FeaturesPage() {
  const { t } = useApp();
  return (
    <div className="container public-page">
      <div className="editorial-intro">
        <Eyebrow leaf>
          {t("THE RITUSENSE TOOLKIT", "ರಿತುಸೆನ್ಸ್ ಪರಿಕರಗಳು")}
        </Eyebrow>
        <h1>
          {t("Small check-ins.", "ಸಣ್ಣ ದಾಖಲೆಗಳು.")}{" "}
          <em>{t("Deeper understanding.", "ಆಳವಾದ ಅರಿವು.")}</em>
        </h1>
        <p>
          {t(
            "Thoughtful tools to help you understand your cycle, without turning your wellbeing into a score.",
            "ನಿಮ್ಮ ಸ್ವಾಸ್ಥ್ಯವನ್ನು ಅಂಕವಾಗಿ ಬದಲಿಸದೆ ಚಕ್ರವನ್ನು ಅರ್ಥಮಾಡಿಕೊಳ್ಳುವ ಪರಿಕರಗಳು.",
          )}
        </p>
      </div>
      <FeatureCards />
      <div className="extra-grid">
        {extraFeatures.map((f) => (
          <Link to={f.path} key={f.title}>
            <f.icon size={21} />
            <h3>{t(f.title, f.kn)}</h3>
            <ArrowUpRight size={15} />
          </Link>
        ))}
      </div>
      <div className="feature-detail">
        <div>
          <Eyebrow>{t("BUILT FROM YOUR RECORDS", "ನಿಮ್ಮ ದಾಖಲೆಗಳಿಂದ")}</Eyebrow>
          <h2>
            {t("A fingerprint, uniquely yours.", "ನಿಮ್ಮದೇ ಆದ ವಿಶಿಷ್ಟ ಮಾದರಿ.")}
          </h2>
          <p>
            {t(
              "The Cycle Pattern Fingerprint turns your recorded cycle lengths, symptoms, and monthly changes into a visual you can explore. No invented predictions. No health scores. Just your own observations.",
              "ಚಕ್ರ ಮಾದರಿಯ ಬೆರಳಚ್ಚು ದಾಖಲಿತ ಚಕ್ರದ ಉದ್ದ ಮತ್ತು ಲಕ್ಷಣಗಳನ್ನು ದೃಶ್ಯ ರೂಪಕ್ಕೆ ತರುತ್ತದೆ. ಕೃತಕ ಭವಿಷ್ಯವಾಣಿಗಳಿಲ್ಲ. ನಿಮ್ಮ ಅನುಭವ ಮಾತ್ರ.",
            )}
          </p>
          <ButtonLink to="/app/insights">
            {t("Explore cycle insights", "ಚಕ್ರದ ಒಳನೋಟ ಅನ್ವೇಷಿಸಿ")}
          </ButtonLink>
        </div>
        <div className="fingerprint-art">
          <svg
            viewBox="0 0 300 200"
            aria-label="Illustrative contour artwork, not health data"
          >
            {Array.from({ length: 11 }, (_, i) => (
              <ellipse
                key={i}
                cx="150"
                cy="100"
                rx={45 + i * 6}
                ry={17 + i * 5}
                transform={`rotate(${-22 + i * 3} 150 100)`}
                stroke={i % 2 ? "#aa91b3" : "#c5aebf"}
                fill="none"
                strokeWidth="1.5"
              />
            ))}
          </svg>
          <small>{t("Illustrative artwork", "ವಿವರಣಾತ್ಮಕ ಚಿತ್ರ")}</small>
        </div>
      </div>
    </div>
  );
}
export function HowItWorks() {
  const { t } = useApp();
  const steps = [
    [
      "Set your starting point",
      "ನಿಮ್ಮ ಆರಂಭವನ್ನು ಹೊಂದಿಸಿ",
      "Create a password-protected profile or explore a guest workspace. Add the first day of your most recent period, if you know it.",
      "ಪಾಸ್‌ವರ್ಡ್ ರಕ್ಷಿತ ಪ್ರೊಫೈಲ್ ರಚಿಸಿ ಅಥವಾ ಅತಿಥಿ ಕಾರ್ಯಸ್ಥಳ ಬಳಸಿ. ಕೊನೆಯ ಮುಟ್ಟಿನ ಆರಂಭದ ದಿನಾಂಕ ಸೇರಿಸಿ.",
    ],
    [
      "Check in, your way",
      "ನಿಮ್ಮ ಗತಿಯಲ್ಲಿ ದಾಖಲಿಸಿ",
      "Log period dates and choose the moods, symptoms, or wellness details you want to remember. Everything beyond a date is optional.",
      "ಮುಟ್ಟಿನ ದಿನಾಂಕ, ಮನಸ್ಥಿತಿ ಮತ್ತು ಲಕ್ಷಣಗಳನ್ನು ದಾಖಲಿಸಿ. ಪ್ರತಿ ಹೆಚ್ಚುವರಿ ವಿವರವೂ ಐಚ್ಛಿಕ.",
    ],
    [
      "Get to know your patterns",
      "ಮಾದರಿಗಳನ್ನು ತಿಳಿಯಿರಿ",
      "Review your calendar, explore your cycle fingerprint, and download a monthly summary. Estimates and recorded information are always distinguished.",
      "ಕ್ಯಾಲೆಂಡರ್, ಚಕ್ರದ ಮಾದರಿ ಮತ್ತು ಮಾಸಿಕ ಸಾರಾಂಶ ನೋಡಿ. ಅಂದಾಜು ಮತ್ತು ದಾಖಲೆಗಳನ್ನು ಪ್ರತ್ಯೇಕವಾಗಿ ತೋರಿಸಲಾಗುತ್ತದೆ.",
    ],
  ];
  return (
    <div className="container public-page">
      <div className="editorial-intro">
        <Eyebrow>{t("HOW IT WORKS", "ಹೇಗೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ")}</Eyebrow>
        <h1>
          {t("A simpler way to", "ಸರಳವಾಗಿ")}{" "}
          <em>{t("tune in.", "ಅರಿತುಕೊಳ್ಳಿ.")}</em>
        </h1>
        <p>
          {t(
            "Three gentle steps. No wearables, subscriptions, or perfect routines required.",
            "ಮೂರು ಸರಳ ಹಂತಗಳು. ವಿಶೇಷ ಸಾಧನ ಅಥವಾ ಚಂದಾದಾರಿಕೆ ಅಗತ್ಯವಿಲ್ಲ.",
          )}
        </p>
      </div>
      <div className="how-grid">
        {steps.map((s, i) => (
          <div
            key={i}
            className={"how-card " + ["lavender", "peach", "sage"][i]}
          >
            <span>0{i + 1}</span>
            <h2>{t(s[0], s[1])}</h2>
            <p>{t(s[2], s[3])}</p>
          </div>
        ))}
      </div>
      <div className="center-cta">
        <ButtonLink to="/register">{t("Get Started", "ಆರಂಭಿಸಿ")}</ButtonLink>
        <Link to="/app" className="text-link">
          {t("Try the local workspace", "ಸ್ಥಳೀಯ ಕಾರ್ಯಸ್ಥಳ ಪ್ರಯತ್ನಿಸಿ")}
          <ArrowRight size={14} />
        </Link>
      </div>
      <PhaseExplorer />
    </div>
  );
}
export function About() {
  const { t } = useApp();
  return (
    <div className="container public-page">
      <div className="about-hero">
        <div>
          <Eyebrow>{t("THE STORY OF RITUSENSE", "ರಿತುಸೆನ್ಸ್‌ನ ಕಥೆ")}</Eyebrow>
          <h1>
            {t("Understanding begins", "ಅರಿವಿನ ಆರಂಭ")}{" "}
            <em>{t("with you.", "ನಿಮ್ಮಿಂದ.")}</em>
          </h1>
          <p>
            {t(
              "Your body does not need another score. It deserves a space to be understood.",
              "ನಿಮ್ಮ ದೇಹಕ್ಕೆ ಮತ್ತೊಂದು ಅಂಕ ಬೇಕಿಲ್ಲ. ಅದನ್ನು ಅರ್ಥಮಾಡಿಕೊಳ್ಳಲು ಸ್ಥಳ ಬೇಕು.",
            )}
          </p>
        </div>
        <img
          src="/images/ritu-hero.webp"
          alt="A quiet moment in natural light"
        />
      </div>
      <div className="prose">
        <h2>
          {t(
            "A more thoughtful kind of cycle companion",
            "ಚಕ್ರದ ಅರಿವಿಗೆ ವಿಚಾರಶೀಲ ಸಂಗಾತಿ",
          )}
        </h2>
        <p>
          {t(
            "RituSense brings cycle tracking, personal reflection, and accessible health education together. It is designed for women with different rhythms, needs, and levels of experience—not just people with a textbook 28-day cycle.",
            "ರಿತುಸೆನ್ಸ್ ಚಕ್ರದ ದಾಖಲೆ, ವೈಯಕ್ತಿಕ ಅನುಭವ ಮತ್ತು ಸುಲಭ ಆರೋಗ್ಯ ಶಿಕ್ಷಣವನ್ನು ಒಂದೆಡೆ ತರುತ್ತದೆ. ಇದು ಎಲ್ಲ ರೀತಿಯ ಮಹಿಳೆಯರಿಗಾಗಿ ವಿನ್ಯಾಸಗೊಂಡಿದೆ.",
          )}
        </p>
        <h2>{t("Built around three principles", "ಮೂರು ಮೂಲ ತತ್ವಗಳು")}</h2>
        {[
          [
            t("Clarity over certainty", "ಖಚಿತತೆಯ ಬದಲು ಸ್ಪಷ್ಟತೆ"),
            t(
              "Calendar estimates are always labeled. We do not claim to confirm ovulation, diagnose conditions, or predict your emotions.",
              "ಕ್ಯಾಲೆಂಡರ್ ಅಂದಾಜುಗಳಿಗೆ ಸ್ಪಷ್ಟ ಗುರುತು ಇರುತ್ತದೆ. ನಾವು ರೋಗನಿರ್ಣಯ ಅಥವಾ ಅಂಡೋತ್ಪತ್ತಿಯ ಖಚಿತೀಕರಣ ಮಾಡುವುದಿಲ್ಲ.",
            ),
          ],
          [
            t("Privacy as a starting point", "ಮೊದಲ ಆದ್ಯತೆ ಗೌಪ್ಯತೆ"),
            t(
              "You can keep an offline, device-only journal. Password-protected profiles encrypt your records, and your data is never used for advertising.",
              "ಆಫ್‌ಲೈನ್ ಸ್ಥಳೀಯ ದಿನಚರಿ ಇಟ್ಟುಕೊಳ್ಳಬಹುದು. ಪಾಸ್‌ವರ್ಡ್ ಪ್ರೊಫೈಲ್‌ನಲ್ಲಿ ದತ್ತಾಂಶ ಎನ್‌ಕ್ರಿಪ್ಟ್ ಆಗುತ್ತದೆ. ಜಾಹೀರಾತಿಗಾಗಿ ಬಳಸುವುದಿಲ್ಲ.",
            ),
          ],
          [
            t("Knowledge in your language", "ನಿಮ್ಮ ಭಾಷೆಯಲ್ಲಿ ಜ್ಞಾನ"),
            t(
              "English and Kannada are part of the experience, from the first check-in to an educational conversation with Ritu.",
              "ಮೊದಲ ದಾಖಲೆಯಿಂದ ರಿತು ಜೊತೆಗಿನ ಕಲಿಕೆಯವರೆಗೆ ಇಂಗ್ಲಿಷ್ ಮತ್ತು ಕನ್ನಡ ಲಭ್ಯ.",
            ),
          ],
        ].map(([a, b]) => (
          <section key={a}>
            <h3>{a}</h3>
            <p>{b}</p>
          </section>
        ))}
        <ButtonLink to="/register">
          {t("Find your rhythm", "ನಿಮ್ಮ ಲಯವನ್ನು ಕಂಡುಕೊಳ್ಳಿ")}
        </ButtonLink>
      </div>
    </div>
  );
}
export function Privacy() {
  const { t } = useApp();
  const sections = [
    [
      "What stays on this device",
      "ಈ ಸಾಧನದಲ್ಲಿ ಉಳಿಯುವ ಮಾಹಿತಿ",
      "Period dates, diary entries, preferences, and saved calculations are stored in your browser’s IndexedDB. A guest workspace is not encrypted. Anyone with access to the browser can open a guest journal.",
      "ಮುಟ್ಟಿನ ದಿನಾಂಕಗಳು, ದಿನಚರಿ ಮತ್ತು ಆಯ್ಕೆಗಳು ಬ್ರೌಸರ್‌ನ IndexedDBಯಲ್ಲಿ ಉಳಿಯುತ್ತವೆ. ಅತಿಥಿ ದಿನಚರಿ ಎನ್‌ಕ್ರಿಪ್ಟ್ ಆಗಿರುವುದಿಲ್ಲ.",
    ],
    [
      "How a private profile works",
      "ಖಾಸಗಿ ಪ್ರೊಫೈಲ್ ಹೇಗೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ",
      "Registered local journals use AES-GCM encryption with a key derived from your password using PBKDF2. Your password is not saved locally. The unlocked key is kept in session storage until logout or the browser session ends. App lock is available in Settings.",
      "ಸ್ಥಳೀಯ ಪ್ರೊಫೈಲ್‌ಗಳು PBKDF2 ಮತ್ತು AES-GCM ಎನ್‌ಕ್ರಿಪ್ಷನ್ ಬಳಸುತ್ತವೆ. ಪಾಸ್‌ವರ್ಡ್ ಸ್ಥಳೀಯವಾಗಿ ಉಳಿಯುವುದಿಲ್ಲ. ಹೊರಬರುವವರೆಗೆ ಕೀ ಸೆಷನ್ ಸಂಗ್ರಹದಲ್ಲಿರುತ್ತದೆ.",
    ],
    [
      "Local mode and optional backups",
      "ಸ್ಥಳೀಯ ಮೋಡ್ ಮತ್ತು ಬ್ಯಾಕಪ್",
      "Without a configured cloud database, sign-in is device-specific and there is no password recovery or automatic cloud sync. If optional cloud backup is available and you choose it, only an encrypted vault, account identifier, and encryption salt are backed up. Delete remote backups separately in Settings.",
      "ಕ್ಲೌಡ್ ಸಂಪರ್ಕವಿಲ್ಲದೆ ಪ್ರವೇಶ ಈ ಸಾಧನಕ್ಕೆ ಸೀಮಿತ. ಪಾಸ್‌ವರ್ಡ್ ಮರುಪಡೆಯುವಿಕೆ ಅಥವಾ ಸ್ವಯಂ ಸಿಂಕ್ ಇಲ್ಲ. ಐಚ್ಛಿಕ ಬ್ಯಾಕಪ್ ಲಭ್ಯವಿದ್ದರೆ ಎನ್‌ಕ್ರಿಪ್ಟ್ ಆದ ದಾಖಲೆ ಮಾತ್ರ ಉಳಿಯುತ್ತದೆ.",
    ],
    [
      "Your choices and controls",
      "ನಿಮ್ಮ ಆಯ್ಕೆ ಮತ್ತು ನಿಯಂತ್ರಣ",
      "Export your full journal as JSON or download a monthly PDF. Exports are not encrypted, so store them carefully. You can delete individual entries, your guest journal, or your local account. Clearing browser data also removes your records.",
      "JSON ಅಥವಾ PDF ರಫ್ತು ಮಾಡಬಹುದು. ರಫ್ತು ಕಡತಗಳು ಎನ್‌ಕ್ರಿಪ್ಟ್ ಆಗಿರುವುದಿಲ್ಲ. ಪ್ರತ್ಯೇಕ ದಾಖಲೆಯನ್ನು ಅಥವಾ ಇಡೀ ಖಾತೆಯನ್ನು ಅಳಿಸಬಹುದು.",
    ],
    [
      "Education, analytics, and feedback",
      "ಶಿಕ್ಷಣ ಮತ್ತು ಪ್ರತಿಕ್ರಿಯೆ",
      "Ask Ritu runs a rule-based library in your browser; chat messages are not sent to an AI provider. There are no advertising trackers. The admin interface has access to content, submitted feedback, and aggregate backup counts, not the contents of your encrypted journal. Avoid including health details in contact messages.",
      "ಆಸ್ಕ್ ರಿತು ಬ್ರೌಸರ್‌ನಲ್ಲೇ ಕಾರ್ಯನಿರ್ವಹಿಸುತ್ತದೆ. AI ಸೇವೆಗೆ ಸಂದೇಶ ಕಳುಹಿಸುವುದಿಲ್ಲ. ಜಾಹೀರಾತು ಟ್ರ್ಯಾಕರ್‌ಗಳಿಲ್ಲ. ಆಡಳಿತಗಾರರಿಗೆ ನಿಮ್ಮ ಖಾಸಗಿ ದಿನಚರಿಯ ವಿಷಯ ಕಾಣುವುದಿಲ್ಲ.",
    ],
  ];
  return (
    <div className="container public-page">
      <div className="editorial-intro">
        <Eyebrow leaf>{t("PRIVATE BY DESIGN", "ಗೌಪ್ಯತೆಗೆ ಆದ್ಯತೆ")}</Eyebrow>
        <h1>
          {t("Your data.", "ನಿಮ್ಮ ದತ್ತಾಂಶ.")}{" "}
          <em>{t("Your decision.", "ನಿಮ್ಮ ನಿರ್ಧಾರ.")}</em>
        </h1>
        <p>
          {t(
            "Clear information about what is stored, where it lives, and how you stay in control.",
            "ನಿಮ್ಮ ಮಾಹಿತಿ ಎಲ್ಲಿ ಉಳಿಯುತ್ತದೆ ಮತ್ತು ಅದರ ನಿಯಂತ್ರಣ ಹೇಗೆ ನಿಮ್ಮಲ್ಲಿರುತ್ತದೆ ಎಂದು ತಿಳಿಯಿರಿ.",
          )}
        </p>
      </div>
      <div className="prose privacy-prose">
        {sections.map((s, i) => (
          <section key={s[0]}>
            <span className="section-number">0{i + 1}</span>
            <h2>{t(s[0], s[1])}</h2>
            <p>{t(s[2], s[3])}</p>
          </section>
        ))}
        <ButtonLink to="/app/settings">
          {t("Open privacy controls", "ಗೌಪ್ಯತೆ ನಿಯಂತ್ರಣ ತೆರೆಯಿರಿ")}
        </ButtonLink>
      </div>
    </div>
  );
}
export function Contact() {
  const { t, cloud } = useApp();
  const [name, sn] = useState("");
  const [email, se] = useState("");
  const [message, sm] = useState("");
  const [subject, ss] = useState("Product feedback");
  const [done, sd] = useState(false);
  const [error, sErr] = useState("");
  const [busy, sb] = useState(false);
  return (
    <div className="container public-page">
      <div className="editorial-intro">
        <Eyebrow>{t("GET IN TOUCH", "ಸಂಪರ್ಕಿಸಿ")}</Eyebrow>
        <h1>
          {t("We’re here to", "ನಿಮ್ಮ ಮಾತನ್ನು")}{" "}
          <em>{t("listen.", "ಕೇಳುತ್ತೇವೆ.")}</em>
        </h1>
        <p>
          {t(
            "Share a question about RituSense, a suggestion, or feedback on your experience.",
            "ರಿತುಸೆನ್ಸ್ ಕುರಿತು ಪ್ರಶ್ನೆ, ಸಲಹೆ ಅಥವಾ ಅನುಭವವನ್ನು ಹಂಚಿಕೊಳ್ಳಿ.",
          )}
        </p>
      </div>
      <div className="contact-grid">
        <div className="panel">
          {done ? (
            <Empty
              icon={Check}
              title={
                cloud
                  ? t("Feedback received", "ಪ್ರತಿಕ್ರಿಯೆ ಸ್ವೀಕರಿಸಲಾಗಿದೆ")
                  : t(
                      "Your feedback draft is saved.",
                      "ನಿಮ್ಮ ಪ್ರತಿಕ್ರಿಯೆ ಕರಡು ಉಳಿಸಲಾಗಿದೆ.",
                    )
              }
              action={
                <div className="button-row">
                  <button
                    className="btn btn-secondary"
                    onClick={() =>
                      downloadFile(
                        `${subject}\n${name} <${email}>\n\n${message}`,
                        "RituSense-feedback.txt",
                        "text/plain",
                      )
                    }
                  >
                    <Download size={15} />
                    {t("Download copy", "ಪ್ರತಿ ಡೌನ್‌ಲೋಡ್")}
                  </button>
                  <button
                    className="text-link"
                    onClick={() => {
                      sd(false);
                      sm("");
                    }}
                  >
                    {t("New message", "ಹೊಸ ಸಂದೇಶ")}
                  </button>
                </div>
              }
            >
              {cloud
                ? t(
                    "Thank you for helping improve RituSense.",
                    "ರಿತುಸೆನ್ಸ್ ಸುಧಾರಣೆಗೆ ಧನ್ಯವಾದಗಳು.",
                  )
                : t(
                    "Local mode is active. This message stays on your device and has not been sent. Download a copy for your records.",
                    "ಸ್ಥಳೀಯ ಮೋಡ್ ಸಕ್ರಿಯ. ಇದು ನಿಮ್ಮ ಸಾಧನದಲ್ಲಿ ಮಾತ್ರ ಉಳಿದಿದೆ, ಕಳುಹಿಸಿಲ್ಲ. ಪ್ರತಿ ಡೌನ್‌ಲೋಡ್ ಮಾಡಬಹುದು.",
                  )}
            </Empty>
          ) : (
            <form
              className="form-stack"
              onSubmit={async (e) => {
                e.preventDefault();
                if (!message.trim()) return;
                sErr("");
                sb(true);
                const feedback = {
                  id: newId(),
                  name: name.trim(),
                  email: email.trim(),
                  topic: subject,
                  message: message.trim(),
                  date: dayKey(),
                };
                try {
                  if (cloud) await api("feedback", "POST", feedback);
                  else
                    await set("ritu:feedback", [
                      ...((await get("ritu:feedback")) || []),
                      feedback,
                    ]);
                  sd(true);
                } catch (e) {
                  sErr((e as Error).message);
                } finally {
                  sb(false);
                }
              }}
            >
              <h2>{t("Leave a note", "ಸಂದೇಶ ಬರೆಯಿರಿ")}</h2>
              <div className="form-grid">
                <label>
                  {t("Name", "ಹೆಸರು")}
                  <input
                    required
                    maxLength={80}
                    value={name}
                    onChange={(e) => sn(e.target.value)}
                  />
                </label>
                <label>
                  {t("Email", "ಇಮೇಲ್")}
                  <input
                    required
                    type="email"
                    maxLength={254}
                    value={email}
                    onChange={(e) => se(e.target.value)}
                  />
                </label>
              </div>
              <label>
                {t("Topic", "ವಿಷಯ")}
                <select value={subject} onChange={(e) => ss(e.target.value)}>
                  {[
                    ["Product feedback", "ಉತ್ಪನ್ನದ ಪ್ರತಿಕ್ರಿಯೆ"],
                    ["Privacy question", "ಗೌಪ್ಯತೆ ಪ್ರಶ್ನೆ"],
                    ["Accessibility", "ಬಳಕೆಯ ಸುಲಭತೆ"],
                    ["Content correction", "ವಿಷಯ ತಿದ್ದುಪಡಿ"],
                  ].map(([en, kn]) => (
                    <option value={en} key={en}>
                      {t(en, kn)}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                {t("Your message", "ನಿಮ್ಮ ಸಂದೇಶ")}
                <textarea
                  rows={5}
                  required
                  maxLength={3000}
                  value={message}
                  onChange={(e) => sm(e.target.value)}
                  placeholder={t(
                    "How can the experience be better?",
                    "ಅನುಭವವನ್ನು ಹೇಗೆ ಸುಧಾರಿಸಬಹುದು?",
                  )}
                />
              </label>
              {!cloud && (
                <Notice>
                  {t(
                    "Local demo: this form saves a feedback draft on your device. It does not send an email or contact a support team.",
                    "ಸ್ಥಳೀಯ ಡೆಮೊ: ಈ ಫಾರ್ಮ್ ಸಾಧನದಲ್ಲಿ ಕರಡು ಉಳಿಸುತ್ತದೆ. ಇಮೇಲ್ ಕಳುಹಿಸುವುದಿಲ್ಲ.",
                  )}
                </Notice>
              )}
              {error && <div className="form-error">{error}</div>}
              <button className="btn btn-primary" disabled={busy}>
                {cloud
                  ? t("Send feedback", "ಪ್ರತಿಕ್ರಿಯೆ ಕಳುಹಿಸಿ")
                  : t("Save feedback draft", "ಪ್ರತಿಕ್ರಿಯೆ ಕರಡು ಉಳಿಸಿ")}
                <ArrowRight size={15} />
              </button>
            </form>
          )}
        </div>
        <aside className="panel sage-panel">
          <ShieldCheck size={28} />
          <h2>
            {t(
              "Keep health details private.",
              "ಆರೋಗ್ಯ ವಿವರಗಳನ್ನು ಖಾಸಗಿಯಾಗಿಡಿ.",
            )}
          </h2>
          <p>
            {t(
              "Please do not include personal health records or sensitive medical information. This form is for product feedback, not clinical advice.",
              "ವೈಯಕ್ತಿಕ ಆರೋಗ್ಯ ದಾಖಲೆಗಳನ್ನು ಇಲ್ಲಿ ಹಂಚಿಕೊಳ್ಳಬೇಡಿ. ಇದು ಉತ್ಪನ್ನದ ಪ್ರತಿಕ್ರಿಯೆಗಾಗಿ, ವೈದ್ಯಕೀಯ ಸಲಹೆಗಲ್ಲ.",
            )}
          </p>
          <Link className="text-link" to="/privacy">
            {t("Read our privacy policy", "ಗೌಪ್ಯತೆ ನೀತಿ ಓದಿ")}
            <ArrowRight size={14} />
          </Link>
        </aside>
      </div>
    </div>
  );
}
