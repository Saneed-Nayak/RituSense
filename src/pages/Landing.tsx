import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CalendarDays,
  ChartNoAxesCombined,
  ChevronDown,
  CircleDot,
  Flower2,
  HeartPulse,
  Languages,
  LockKeyhole,
  MessagesSquare,
  NotebookPen,
  Orbit,
  ShieldCheck,
  Sparkles,
  Sprout,
} from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { Botanical, ButtonLink, Eyebrow, Flower, Ring } from "../components/UI";
import LandingLab from "../components/LandingLab";
import { articles, prompts } from "../lib/education";
import { useApp } from "../lib/store";
export const features = [
  {
    title: "Cycle Calendar",
    kn: "ಚಕ್ರದ ಕ್ಯಾಲೆಂಡರ್",
    desc: "Your periods, phases, and fertile window in one clear view.",
    descKn: "ಮುಟ್ಟು, ಚಕ್ರದ ಹಂತಗಳು ಮತ್ತು ಫಲವತ್ತತೆಯ ಅವಧಿ ಒಂದೇ ನೋಟದಲ್ಲಿ.",
    icon: CalendarDays,
    color: "lavender",
    path: "/app/calendar",
  },
  {
    title: "Ovulation Calculator",
    kn: "ಅಂಡೋತ್ಪತ್ತಿ ಲೆಕ್ಕಾಚಾರ",
    desc: "Understand your fertile days with personalized estimates.",
    descKn: "ವೈಯಕ್ತಿಕ ಅಂದಾಜುಗಳೊಂದಿಗೆ ಫಲವತ್ತತೆಯ ದಿನಗಳನ್ನು ತಿಳಿಯಿರಿ.",
    icon: Flower2,
    color: "peach",
    path: "/app/ovulation",
  },
  {
    title: "Symptom Diary",
    kn: "ಲಕ್ಷಣಗಳ ದಿನಚರಿ",
    desc: "A little daily check-in for your mood, symptoms, and energy.",
    descKn: "ಮನಸ್ಥಿತಿ, ಲಕ್ಷಣಗಳು ಮತ್ತು ಶಕ್ತಿಯ ದಿನನಿತ್ಯದ ದಾಖಲೆ.",
    icon: NotebookPen,
    color: "sage",
    path: "/app/diary",
  },
  {
    title: "Cycle Insights",
    kn: "ಚಕ್ರದ ಒಳನೋಟಗಳು",
    desc: "Discover the patterns that make your cycle uniquely yours.",
    descKn: "ನಿಮ್ಮ ಚಕ್ರದ ವೈಯಕ್ತಿಕ ಮಾದರಿಗಳನ್ನು ಗುರುತಿಸಿ.",
    icon: ChartNoAxesCombined,
    color: "lilac",
    path: "/app/insights",
  },
];
export function FeatureCards() {
  const { t } = useApp();
  return (
    <div className="feature-grid">
      {features.map((f) => (
        <Link to={f.path} className={"feature-card " + f.color} key={f.title}>
          <div className="feature-top">
            <span className={"icon-tile " + f.color}>
              <f.icon size={25} strokeWidth={1.6} />
            </span>
            <ArrowUpRight size={17} />
          </div>
          <h3>{t(f.title, f.kn)}</h3>
          <p>{t(f.desc, f.descKn)}</p>
        </Link>
      ))}
    </div>
  );
}
const phases = [
  [
    "Menstrual",
    "ಮುಟ್ಟಿನ ಹಂತ",
    "Days 1–5",
    "ದಿನ 1–5",
    "Your period marks the beginning of a new cycle. The uterine lining sheds, and the next follicular phase is already beginning.",
    "ಮುಟ್ಟು ಹೊಸ ಚಕ್ರದ ಆರಂಭ. ಗರ್ಭಾಶಯದ ಒಳಪದರ ಹೊರಬರುತ್ತದೆ ಮತ್ತು ಫಾಲಿಕ್ಯುಲರ್ ಹಂತ ಆರಂಭವಾಗುತ್ತದೆ.",
  ],
  [
    "Follicular",
    "ಫಾಲಿಕ್ಯುಲರ್",
    "Days 1–15",
    "ದಿನ 1–15",
    "A follicle develops in an ovary as estrogen rises. This phase begins with your period and continues until ovulation.",
    "ಈಸ್ಟ್ರೊಜೆನ್ ಹೆಚ್ಚಾದಂತೆ ಅಂಡಾಶಯದಲ್ಲಿ ಕೋಶಕ ಬೆಳೆಯುತ್ತದೆ. ಈ ಹಂತ ಮುಟ್ಟಿನ ಮೊದಲ ದಿನದಿಂದ ಅಂಡೋತ್ಪತ್ತಿವರೆಗೆ ಇರುತ್ತದೆ.",
  ],
  [
    "Ovulatory",
    "ಅಂಡೋತ್ಪತ್ತಿ",
    "Around day 16",
    "ದಿನ 16ರ ಸುಮಾರಿಗೆ",
    "An ovary releases an egg. The exact timing can vary, even in people whose cycles are usually regular.",
    "ಅಂಡಾಶಯವು ಅಂಡಾಣುವನ್ನು ಬಿಡುಗಡೆಮಾಡುತ್ತದೆ. ನಿಯಮಿತ ಚಕ್ರವಿದ್ದರೂ ಸಮಯ ಬದಲಾಗಬಹುದು.",
  ],
  [
    "Luteal",
    "ಲೂಟಿಯಲ್",
    "Days 17–30",
    "ದಿನ 17–30",
    "After ovulation, progesterone supports the uterine lining. If pregnancy does not occur, another period follows.",
    "ಅಂಡೋತ್ಪತ್ತಿಯ ನಂತರ ಪ್ರೊಜೆಸ್ಟೆರಾನ್ ಗರ್ಭಾಶಯದ ಒಳಪದರವನ್ನು ಬೆಂಬಲಿಸುತ್ತದೆ. ಗರ್ಭಧಾರಣೆ ಆಗದಿದ್ದರೆ ಮುಟ್ಟು ಬರುತ್ತದೆ.",
  ],
];
export function PhaseExplorer() {
  const { t } = useApp();
  const [phase, sp] = useState(1);
  return (
    <div className="explorer-panel">
      <div className="panel-eyebrow">
        <Orbit size={14} />
        {t("THE CYCLE EXPLORER", "ಚಕ್ರದ ಅನ್ವೇಷಣೆ")}
      </div>
      <div className="section-title-row">
        <h2>{t("A rhythm, not a rule.", "ಒಂದು ಲಯ, ನಿಯಮವಲ್ಲ.")}</h2>
        <span className="tag">
          {t("Interactive guide", "ಸಂವಾದಾತ್ಮಕ ಮಾರ್ಗದರ್ಶಿ")}
        </span>
      </div>
      <p>
        {t(
          "Get to know the four phases of your cycle.",
          "ನಿಮ್ಮ ಚಕ್ರದ ನಾಲ್ಕು ಹಂತಗಳನ್ನು ತಿಳಿಯಿರಿ.",
        )}
      </p>
      <div className="phase-tabs" role="tablist" aria-label="Cycle phases">
        {phases.map((p, i) => (
          <button
            role="tab"
            aria-selected={phase === i}
            className={"phase-tab phase-" + i + (phase === i ? " chosen" : "")}
            onClick={() => sp(i)}
            key={p[0]}
          >
            <i />
            {t(p[0], p[1])}
          </button>
        ))}
      </div>
      <div className="phase-detail" role="tabpanel">
        <span className="phase-symbol">
          <Sprout size={28} />
        </span>
        <div>
          <b>
            {t(phases[phase][2], phases[phase][3])}{" "}
            <small>· {t("30-day example", "30 ದಿನಗಳ ಉದಾಹರಣೆ")}</small>
          </b>
          <p>{t(phases[phase][4], phases[phase][5])}</p>
        </div>
      </div>
    </div>
  );
}
export function ArticleCard({ a }: { a: (typeof articles)[0] }) {
  const { t } = useApp();
  return (
    <Link to={"/academy/" + a.id} className="article-card">
      <div className={"article-cover cover-" + a.art}>
        {a.art === 0 ? (
          <img
            src="/images/journal.webp"
            alt="A quiet moment with a journal and tea"
            loading="lazy"
          />
        ) : a.art === 1 ? (
          <img
            src="/images/lavender.webp"
            alt="Lavender in soft natural light"
            loading="lazy"
          />
        ) : (
          <Botanical variant={a.art} />
        )}
        <span>{t(a.category, a.categoryKn)}</span>
      </div>
      <div className="article-copy">
        <div className="micro inline">
          <BookOpen size={13} />
          {t("2 min read", "2 ನಿಮಿಷಗಳ ಓದು")}
        </div>
        <h3>{t(a.title, a.titleKn)}</h3>
        <ArrowUpRight size={17} />
      </div>
    </Link>
  );
}
export default function Landing() {
  const { t, email } = useApp();
  const [faq, sf] = useState<number | null>(null);
  const cta = email ? "/app" : "/register";
  const faqs = [
    [
      "Is my cycle data private?",
      "ನನ್ನ ಚಕ್ರದ ಮಾಹಿತಿ ಖಾಸಗಿಯೇ?",
      "Yes. In local mode, your journal stays in this browser. A password-protected profile encrypts your journal. A guest workspace is not password protected. You can export or delete your records in Settings.",
      "ಸ್ಥಳೀಯ ಮೋಡ್‌ನಲ್ಲಿ ದಿನಚರಿ ಈ ಬ್ರೌಸರ್‌ನಲ್ಲೇ ಇರುತ್ತದೆ. ಪಾಸ್‌ವರ್ಡ್ ಪ್ರೊಫೈಲ್‌ನಲ್ಲಿ ದತ್ತಾಂಶ ಎನ್‌ಕ್ರಿಪ್ಟ್ ಆಗುತ್ತದೆ. ಅತಿಥಿ ಕಾರ್ಯಸ್ಥಳಕ್ಕೆ ಪಾಸ್‌ವರ್ಡ್ ಇಲ್ಲ. ಸೆಟ್ಟಿಂಗ್‌ಗಳಲ್ಲಿ ರಫ್ತು ಅಥವಾ ಅಳಿಸಬಹುದು.",
    ],
    [
      "How accurate are ovulation estimates?",
      "ಅಂಡೋತ್ಪತ್ತಿಯ ಅಂದಾಜು ಎಷ್ಟು ನಿಖರ?",
      "The calculator uses your recorded cycle length and a luteal-phase assumption. These are educational estimates, not measurements. They cannot confirm ovulation, guarantee fertile days, or be used as contraception.",
      "ಇವು ಚಕ್ರದ ಉದ್ದದ ಆಧಾರಿತ ಅಂದಾಜುಗಳು ಮಾತ್ರ. ಅಂಡೋತ್ಪತ್ತಿಯನ್ನು ಖಚಿತಪಡಿಸುವುದಿಲ್ಲ ಮತ್ತು ಗರ್ಭನಿರೋಧಕವಾಗಿ ಬಳಸಬಾರದು.",
    ],
    [
      "Can I use RituSense in Kannada?",
      "ಕನ್ನಡದಲ್ಲಿ ಬಳಸಬಹುದೇ?",
      "Yes. Use the language selector at the top of the page. Your journal, educational guides, and Ask Ritu support English and Kannada.",
      "ಹೌದು. ಪುಟದ ಮೇಲಿನ ಭಾಷೆಯ ಆಯ್ಕೆಯಲ್ಲಿ ಕನ್ನಡ ಆರಿಸಿ. ದಿನಚರಿ, ಲೇಖನಗಳು ಮತ್ತು ಆಸ್ಕ್ ರಿತು ಕನ್ನಡದಲ್ಲಿ ಲಭ್ಯ.",
    ],
    [
      "Does RituSense work offline?",
      "ಆಫ್‌ಲೈನ್‌ನಲ್ಲಿ ಬಳಸಬಹುದೇ?",
      "After the app has been loaded online, you can install it and keep logging periods and symptoms without a connection. Clearing browser data removes local records, so keep a private export.",
      "ಮೊದಲ ಬಾರಿ ಆನ್‌ಲೈನ್‌ನಲ್ಲಿ ತೆರೆದ ನಂತರ ಆಫ್‌ಲೈನ್‌ನಲ್ಲಿ ದಾಖಲೆಗಳನ್ನು ಉಳಿಸಬಹುದು. ಬ್ರೌಸರ್ ದತ್ತಾಂಶ ಅಳಿಸಿದರೆ ದಾಖಲೆಗಳು ಹೋಗುತ್ತವೆ; ರಫ್ತು ಪ್ರತಿಯನ್ನು ಉಳಿಸಿಕೊಳ್ಳಿ.",
    ],
  ];
  return (
    <>
      <section className="hero">
        <img
          className="hero-photo"
          src="/images/ritu-hero.webp"
          alt="A woman enjoying a quiet moment in natural sunlight"
          fetchPriority="high"
        />
        <div className="container hero-inner">
          <div className="hero-copy">
            <Eyebrow leaf>
              {t("PERSONAL CYCLE INTELLIGENCE", "ವೈಯಕ್ತಿಕ ಚಕ್ರದ ಅರಿವು")}
            </Eyebrow>
            <h1>
              {t("Understand Your Cycle.", "ನಿಮ್ಮ ಚಕ್ರವನ್ನು ಅರಿಯಿರಿ.")}
              <br />
              <em>{t("Understand Yourself.", "ನಿಮ್ಮನ್ನು ಅರಿಯಿರಿ.")}</em>
            </h1>
            <p>
              {t(
                "Your cycle is more than a date on a calendar. Track your rhythm, understand your patterns, and feel more in tune with your body.",
                "ನಿಮ್ಮ ಚಕ್ರ ಕೇವಲ ಕ್ಯಾಲೆಂಡರ್ ದಿನಾಂಕವಲ್ಲ. ನಿಮ್ಮ ಲಯ ಮತ್ತು ವೈಯಕ್ತಿಕ ಮಾದರಿಗಳನ್ನು ಅರಿತು ದೇಹದೊಂದಿಗೆ ಬೆರೆಯಿರಿ.",
              )}
            </p>
            <div className="hero-buttons">
              <ButtonLink to={cta}>
                {email
                  ? t("My workspace", "ನನ್ನ ಕಾರ್ಯಸ್ಥಳ")
                  : t("Get Started", "ಆರಂಭಿಸಿ")}
              </ButtonLink>
              <a className="btn btn-secondary" href="#wellness-toolkit">
                {t("Explore Features", "ವೈಶಿಷ್ಟ್ಯಗಳನ್ನು ನೋಡಿ")}
                <ArrowDownRight size={15} />
              </a>
            </div>
            <div className="hero-trust">
              <span>
                <ShieldCheck size={15} />
                {t("Private by design", "ಗೌಪ್ಯತೆಗೆ ಆದ್ಯತೆ")}
              </span>
              <i />
              <span>
                <Languages size={16} />
                {t("English & ಕನ್ನಡ", "ಕನ್ನಡ ಮತ್ತು English")}
              </span>
            </div>
          </div>
          <div className="hero-preview" aria-label="Illustrative cycle preview">
            <div className="preview-kicker">
              <span className="tiny-flower">
                <Flower size={17} />
              </span>
              {t("Cycle snapshot", "ಚಕ್ರದ ನೋಟ")}
              <i />
            </div>
            <Ring preview label={t("Follicular phase", "ಫಾಲಿಕ್ಯುಲರ್ ಹಂತ")} />
            <div className="preview-caption">
              <i />
              {t("Illustrative preview", "ವಿವರಣಾತ್ಮಕ ಉದಾಹರಣೆ")}
            </div>
          </div>
          <div className="window-preview">
            <span className="window-icon">
              <Sprout size={22} />
            </span>
            <div>
              <small>{t("ESTIMATED OVULATION", "ಅಂದಾಜು ಅಂಡೋತ್ಪತ್ತಿ")}</small>
              <b>{t("In 4 days", "4 ದಿನಗಳಲ್ಲಿ")}</b>
            </div>
          </div>
        </div>
      </section>
      <section
        className="container toolkit section-space"
        id="wellness-toolkit"
      >
        <div className="section-title-row">
          <div>
            <Eyebrow>{t("MADE FOR YOUR EVERYDAY", "ನಿಮ್ಮ ದಿನಚರಿಗಾಗಿ")}</Eyebrow>
            <h2>{t("Your wellness toolkit", "ನಿಮ್ಮ ಸ್ವಾಸ್ಥ್ಯದ ಪರಿಕರಗಳು")}</h2>
          </div>
          <Link className="text-link" to="/features">
            {t("View all features", "ಎಲ್ಲಾ ವೈಶಿಷ್ಟ್ಯಗಳು")}
            <ArrowRight size={15} />
          </Link>
        </div>
        <FeatureCards />
      </section>
      <section className="container explore-grid">
        <PhaseExplorer />
        <div className="ritu-panel">
          <Botanical />
          <div className="panel-eyebrow">
            <Sparkles size={14} />
            {t("YOUR WELLNESS COMPANION", "ನಿಮ್ಮ ಸ್ವಾಸ್ಥ್ಯ ಸಂಗಾತಿ")}
          </div>
          <h2>
            {t("Ask Ritu", "ರಿತುಗೆ ಕೇಳಿ")}
            <span className="chat-orb">
              <MessagesSquare size={22} />
            </span>
          </h2>
          <p>
            {t(
              "A safe space for your cycle questions.",
              "ನಿಮ್ಮ ಚಕ್ರದ ಪ್ರಶ್ನೆಗಳಿಗೆ ಸುರಕ್ಷಿತ ಸ್ಥಳ.",
            )}
          </p>
          <div className="prompt-list">
            {prompts.slice(0, 2).map((p) => (
              <Link
                key={p[0]}
                to={"/app/ask?q=" + encodeURIComponent(t(p[0], p[1]))}
              >
                {t(p[0], p[1])}
                <ArrowUpRight size={14} />
              </Link>
            ))}
          </div>
          <Link to="/app/ask" className="text-link">
            {t("Start a conversation", "ಸಂಭಾಷಣೆ ಆರಂಭಿಸಿ")}
            <ArrowRight size={14} />
          </Link>
        </div>
      </section>
      <LandingLab />
      <section className="container section-space">
        <div className="section-title-row">
          <div>
            <Eyebrow>
              {t("LEARN AT YOUR OWN PACE", "ನಿಮ್ಮ ಗತಿಯಲ್ಲಿ ಕಲಿಯಿರಿ")}
            </Eyebrow>
            <h2>{t("The Health Academy", "ಆರೋಗ್ಯ ಅಕಾಡೆಮಿ")}</h2>
          </div>
          <Link className="text-link" to="/academy">
            {t("Explore the academy", "ಅಕಾಡೆಮಿ ಅನ್ವೇಷಿಸಿ")}
            <ArrowRight size={15} />
          </Link>
        </div>
        <div className="article-grid">
          {articles.slice(0, 3).map((a) => (
            <ArticleCard key={a.id} a={a} />
          ))}
        </div>
      </section>
      <section className="container privacy-banner">
        <div className="privacy-mark">
          <LockKeyhole size={29} />
        </div>
        <div>
          <Eyebrow>{t("ALWAYS YOURS", "ಯಾವಾಗಲೂ ನಿಮ್ಮದು")}</Eyebrow>
          <h2>
            {t(
              "Your health data belongs to you.",
              "ನಿಮ್ಮ ಆರೋಗ್ಯದ ಮಾಹಿತಿ ನಿಮ್ಮದೇ.",
            )}
          </h2>
          <p>
            {t(
              "Device-first storage. No advertising trackers. You choose what to record, export, or delete.",
              "ಸಾಧನದಲ್ಲೇ ಸಂಗ್ರಹಣೆ. ಜಾಹೀರಾತು ಟ್ರ್ಯಾಕರ್‌ಗಳಿಲ್ಲ. ನಿಮ್ಮ ದಾಖಲೆಗಳ ನಿಯಂತ್ರಣ ನಿಮ್ಮಲ್ಲೇ.",
            )}
          </p>
        </div>
        <Link to="/privacy" className="text-link">
          {t("Our privacy promise", "ನಮ್ಮ ಗೌಪ್ಯತೆ ನೀತಿ")}
          <ArrowRight size={15} />
        </Link>
      </section>
      <section className="container faq-section">
        <div>
          <Eyebrow>{t("A LITTLE MORE CLARITY", "ಇನ್ನಷ್ಟು ಸ್ಪಷ್ಟತೆ")}</Eyebrow>
          <h2>{t("Common questions", "ಸಾಮಾನ್ಯ ಪ್ರಶ್ನೆಗಳು")}</h2>
          <p>
            {t(
              "Thoughtful answers, without the overwhelm.",
              "ನಿಮ್ಮ ಪ್ರಶ್ನೆಗಳಿಗೆ ಸರಳ ಉತ್ತರಗಳು.",
            )}
          </p>
        </div>
        <div>
          {faqs.map((q, i) => (
            <div className="faq" key={q[0]}>
              <button
                onClick={() => sf(faq === i ? null : i)}
                aria-expanded={faq === i}
              >
                {t(q[0], q[1])}
                <ChevronDown size={17} className={faq === i ? "rotate" : ""} />
              </button>
              {faq === i && <p>{t(q[2], q[3])}</p>}
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
export const extraFeatures = [
  {
    icon: MessagesSquare,
    title: "Ask Ritu",
    kn: "ರಿತುಗೆ ಕೇಳಿ",
    path: "/app/ask",
  },
  {
    icon: BookOpen,
    title: "Health Academy",
    kn: "ಆರೋಗ್ಯ ಅಕಾಡೆಮಿ",
    path: "/academy",
  },
  {
    icon: HeartPulse,
    title: "Wellness reports",
    kn: "ಸ್ವಾಸ್ಥ್ಯ ವರದಿಗಳು",
    path: "/app/reports",
  },
  {
    icon: CircleDot,
    title: "Personal preferences",
    kn: "ವೈಯಕ್ತಿಕ ಆಯ್ಕೆಗಳು",
    path: "/app/settings",
  },
];
