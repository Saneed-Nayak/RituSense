import {
  Activity,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CalendarDays,
  ChartNoAxesCombined,
  ChevronRight,
  CircleUserRound,
  CloudOff,
  Droplets,
  FileText,
  Flower2,
  House,
  Leaf,
  LockKeyhole,
  Menu,
  MessagesSquare,
  NotebookPen,
  Plus,
  Settings,
  ShieldCheck,
  Smile,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import {
  Brand,
  Empty,
  Eyebrow,
  LanguageMenu,
  Loading,
  Notice,
  PageTitle,
  Ring,
} from "../components/UI";
import {
  cycleInfo,
  dayKey,
  emptyEntry,
  fmt,
  modes,
  moodNames,
  symptomNames,
  translateValue,
} from "../lib/model";
import { useApp } from "../lib/store";
import { fertilitySafetyGuide, fertilitySafetyNotice } from "../lib/education";
import { PeriodDialog } from "./Tracking";
const links = [
  { to: "/app", en: "Overview", kn: "ಅವಲೋಕನ", icon: House },
  { to: "/app/calendar", en: "Calendar", kn: "ಕ್ಯಾಲೆಂಡರ್", icon: CalendarDays },
  { to: "/app/ovulation", en: "Ovulation", kn: "ಅಂಡೋತ್ಪತ್ತಿ", icon: Flower2 },
  {
    to: "/app/diary",
    en: "Symptom Diary",
    kn: "ಲಕ್ಷಣಗಳ ದಿನಚರಿ",
    icon: NotebookPen,
  },
  {
    to: "/app/insights",
    en: "Insights",
    kn: "ಒಳನೋಟಗಳು",
    icon: ChartNoAxesCombined,
  },
  { to: "/app/ask", en: "Ask Ritu", kn: "ರಿತುಗೆ ಕೇಳಿ", icon: MessagesSquare },
  { to: "/app/academy", en: "Academy", kn: "ಅಕಾಡೆಮಿ", icon: BookOpen },
  { to: "/app/reports", en: "Reports", kn: "ವರದಿಗಳು", icon: FileText },
  { to: "/app/settings", en: "Settings", kn: "ಸೆಟ್ಟಿಂಗ್‌ಗಳು", icon: Settings },
];
export default function Workspace() {
  const { t, lang, data, email, ready, discreet } = useApp();
  const loc = useLocation();
  const [menu, sm] = useState(false);
  const [online, so] = useState(navigator.onLine);
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [loc.pathname]);
  useEffect(() => {
    const cb = () => so(navigator.onLine);
    window.addEventListener("online", cb);
    window.addEventListener("offline", cb);
    return () => {
      window.removeEventListener("online", cb);
      window.removeEventListener("offline", cb);
    };
  }, []);
  const current = links.find((l) => l.to === loc.pathname) || links[0];
  return (
    <div className="workspace">
      {menu && (
        <button
          aria-label="Close navigation"
          className="sidebar-overlay"
          onClick={() => sm(false)}
        />
      )}
      <aside className={"sidebar " + (menu ? "open" : "")}>
        <div className="sidebar-brand">
          <Brand />
          <button
            className="icon-button sidebar-close"
            aria-label="Close menu"
            onClick={() => sm(false)}
          >
            <X size={18} />
          </button>
        </div>
        <div className="sidebar-kicker">
          {t("YOUR WELLNESS SPACE", "ನಿಮ್ಮ ಸ್ವಾಸ್ಥ್ಯ ಸ್ಥಳ")}
        </div>
        <nav aria-label="Workspace navigation">
          {links.map((l) => (
            <NavLink
              to={l.to}
              onClick={() => sm(false)}
              end
              key={l.to}
              className={({ isActive }) => (isActive ? "active" : "")}
            >
              <l.icon size={18} strokeWidth={1.65} />
              {t(l.en, l.kn)}
            </NavLink>
          ))}
        </nav>
        <div className="sidebar-foot">
          <div className="sidebar-privacy">
            <ShieldCheck size={21} />
            <b>{t("A space that’s yours", "ನಿಮ್ಮದೇ ಆದ ಸ್ಥಳ")}</b>
            <p>
              {email
                ? t(
                    "Your local journal is encrypted.",
                    "ಸ್ಥಳೀಯ ದಿನಚರಿ ಎನ್‌ಕ್ರಿಪ್ಟ್ ಆಗಿದೆ.",
                  )
                : t(
                    "Your guest journal stays on this device.",
                    "ಅತಿಥಿ ದಿನಚರಿ ಈ ಸಾಧನದಲ್ಲೇ ಇರುತ್ತದೆ.",
                  )}
            </p>
          </div>
          <Link to="/">
            <ArrowLeft size={14} />
            {t("Back to website", "ವೆಬ್‌ಸೈಟ್‌ಗೆ ಹಿಂತಿರುಗಿ")}
          </Link>
        </div>
      </aside>
      <div className="workspace-main">
        <header className="workspace-header">
          <div className="breadcrumb">
            <button
              className="icon-button workspace-menu"
              onClick={() => sm(!menu)}
              aria-label="Open workspace navigation"
            >
              <Menu size={20} />
            </button>
            <span>{t("My workspace", "ನನ್ನ ಕಾರ್ಯಸ್ಥಳ")}</span>
            <ChevronRight size={13} />
            <b>{t(current.en, current.kn)}</b>
          </div>
          <div className="workspace-tools">
            <span className="local-badge">
              {online ? <LockKeyhole size={12} /> : <CloudOff size={12} />}{" "}
              {online
                ? t("Local mode", "ಸ್ಥಳೀಯ ಮೋಡ್")
                : t("Offline", "ಆಫ್‌ಲೈನ್")}
            </span>
            <LanguageMenu />
            <Link
              to="/app/settings"
              className="avatar"
              aria-label="Profile settings"
            >
              {!discreet && data.profile.name ? (
                data.profile.name[0].toUpperCase()
              ) : (
                <CircleUserRound size={19} />
              )}
            </Link>
          </div>
        </header>
        <main id="main-content" className="workspace-content">
          {ready ? <Outlet /> : <Loading />}
        </main>
        <div className="workspace-foot">
          <ShieldCheck size={13} />
          {t(
            "Private by design · For awareness, not diagnosis.",
            "ಗೌಪ್ಯತೆಗೆ ಆದ್ಯತೆ · ಅರಿವಿಗಾಗಿ, ರೋಗನಿರ್ಣಯಕ್ಕಲ್ಲ.",
          )}
          <span>{fmt(dayKey(), lang, { month: "long", year: "numeric" })}</span>
        </div>
      </div>
      <nav className="bottom-nav" aria-label="Mobile navigation">
        {[links[0], links[1], links[4], links[6], links[8]].map((l, i) => (
          <NavLink key={l.to} to={l.to} end>
            <l.icon size={19} />
            <small>
              {t(
                ["Home", "Calendar", "Insights", "Learn", "Profile"][i],
                ["ಮುಖಪುಟ", "ಕ್ಯಾಲೆಂಡರ್", "ಒಳನೋಟ", "ಕಲಿಕೆ", "ಪ್ರೊಫೈಲ್"][i],
              )}
            </small>
          </NavLink>
        ))}
      </nav>
    </div>
  );
}
export function Overview() {
  const { data, t, lang, email, discreet, save, toast } = useApp();
  const [log, sl] = useState(false);
  const info = cycleInfo(data);
  const today = dayKey();
  const check = data.diary.find((e) => e.date === today);
  const phase = info
    ? info.cycleDay > info.length
      ? t("Awaiting new entry", "ಹೊಸ ದಾಖಲೆಯ ನಿರೀಕ್ಷೆ")
      : info.cycleDay <= data.profile.duration
        ? t("Menstrual phase", "ಮುಟ್ಟಿನ ಹಂತ")
        : info.cycleDay < info.ovDay
          ? t("Follicular phase", "ಫಾಲಿಕ್ಯುಲರ್ ಹಂತ")
          : info.cycleDay === info.ovDay
            ? t("Ovulatory phase", "ಅಂಡೋತ್ಪತ್ತಿ ಹಂತ")
            : t("Luteal phase", "ಲೂಟಿಯಲ್ ಹಂತ")
    : "";
  const preferred = modes.findIndex((m) => m[0] === data.profile.mode);
  const reco = [
    "your-cycle-in-four-phases",
    "everyday-period-care",
    "fertility-awareness",
    "hormones-and-your-cycle",
  ][Math.max(0, preferred)];
  const hide = (s: string) => (discreet ? "•••" : s);
  return (
    <>
      <PageTitle
        kicker={fmt(today, lang, {
          weekday: "long",
          month: "long",
          day: "numeric",
        })}
        title={
          discreet
            ? t("Your journal", "ನಿಮ್ಮ ದಿನಚರಿ")
            : data.profile.name
              ? `${t("Welcome back", "ಮರಳಿ ಸ್ವಾಗತ")}, ${data.profile.name.split(" ")[0]}.`
              : t(
                  "Welcome to your wellness space.",
                  "ನಿಮ್ಮ ಸ್ವಾಸ್ಥ್ಯ ಸ್ಥಳಕ್ಕೆ ಸ್ವಾಗತ.",
                )
        }
        subtitle={t(
          "A little clarity for your day, at your own pace.",
          "ನಿಮ್ಮ ದಿನಕ್ಕೆ ಸ್ವಲ್ಪ ಸ್ಪಷ್ಟತೆ, ನಿಮ್ಮದೇ ಗತಿಯಲ್ಲಿ.",
        )}
        action={
          <button onClick={() => sl(true)} className="btn btn-primary">
            <Plus size={16} />
            {t("Log Period", "ಮುಟ್ಟು ದಾಖಲಿಸಿ")}
          </button>
        }
      />
      {!email && (
        <div className="local-notice">
          <ShieldCheck size={17} />
          <span>
            {t(
              "You’re in a device-only guest space. No sample health records are used.",
              "ಇದು ಸಾಧನಕ್ಕೆ ಸೀಮಿತ ಅತಿಥಿ ಕಾರ್ಯಸ್ಥಳ. ಮಾದರಿ ಆರೋಗ್ಯ ದಾಖಲೆಗಳಿಲ್ಲ.",
            )}
          </span>
          <Link to="/register">
            {t("Create a private profile", "ಖಾಸಗಿ ಪ್ರೊಫೈಲ್ ರಚಿಸಿ")}
            <ArrowRight size={13} />
          </Link>
        </div>
      )}
      <div className="overview-grid">
        <div className="panel cycle-overview">
          <div className="panel-eyebrow">
            <Activity size={15} />
            {t("CYCLE OVERVIEW", "ಚಕ್ರದ ಅವಲೋಕನ")}
          </div>
          {info && !discreet ? (
            <div className="cycle-overview-inner">
              <Ring
                day={info.cycleDay}
                total={info.length}
                label={t("Estimated cycle day", "ಅಂದಾಜು ಚಕ್ರದ ದಿನ")}
              />
              <div>
                <span className="tag">
                  {t("Estimated phase", "ಅಂದಾಜು ಹಂತ")}
                </span>
                <h2>{phase}</h2>
                <p>
                  {t(
                    "Based on your latest recorded period starting",
                    "ಕೊನೆಯ ದಾಖಲಿತ ಮುಟ್ಟಿನ ಆರಂಭ",
                  )}{" "}
                  {fmt(info.start, lang)}.
                </p>
                <Link to="/app/calendar" className="text-link">
                  {t("Open calendar", "ಕ್ಯಾಲೆಂಡರ್ ತೆರೆಯಿರಿ")}
                  <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          ) : (
            <Empty
              icon={Leaf}
              title={
                discreet
                  ? t("Discreet mode is on", "ಗೌಪ್ಯ ಪ್ರದರ್ಶನ ಸಕ್ರಿಯ")
                  : t(
                      "Your story starts with one date.",
                      "ಒಂದು ದಿನಾಂಕದಿಂದ ಆರಂಭಿಸಿ.",
                    )
              }
              action={
                <button className="btn btn-secondary" onClick={() => sl(true)}>
                  <Plus size={14} />
                  {t("Log your period", "ಮುಟ್ಟು ದಾಖಲಿಸಿ")}
                </button>
              }
            >
              {discreet
                ? t(
                    "Overview values are hidden. Your records are available in the diary and calendar.",
                    "ಅವಲೋಕನ ಮೌಲ್ಯಗಳನ್ನು ಮರೆಮಾಡಲಾಗಿದೆ.",
                  )
                : t(
                    "Add a period start date to see your personal cycle overview.",
                    "ವೈಯಕ್ತಿಕ ಅವಲೋಕನಕ್ಕಾಗಿ ಮುಟ್ಟಿನ ಆರಂಭದ ದಿನಾಂಕ ಸೇರಿಸಿ.",
                  )}
            </Empty>
          )}
        </div>
        <div className="panel daily-card">
          <div className="panel-eyebrow">
            <Smile size={15} />
            {t("DAILY CHECK-IN", "ದಿನದ ದಾಖಲೆ")}
          </div>
          <h2>{t("How are you, really?", "ಇಂದು ಹೇಗಿದ್ದೀರಿ?")}</h2>
          <p>
            {t(
              "Take a moment to notice how you feel.",
              "ನಿಮ್ಮ ಅನುಭವವನ್ನು ಒಂದು ಕ್ಷಣ ಗಮನಿಸಿ.",
            )}
          </p>
          <div className="choice-wrap">
            {moodNames.slice(0, 4).map(([en, kn]) => (
              <button
                key={en}
                className={"choice " + (check?.mood === en ? "selected" : "")}
                onClick={async () => {
                  await save((d) => {
                    const old =
                      d.diary.find((e) => e.date === today) || emptyEntry();
                    return {
                      ...d,
                      diary: [
                        { ...old, mood: en },
                        ...d.diary.filter((e) => e.date !== today),
                      ],
                    };
                  });
                  toast(
                    t("Mood recorded for today.", "ಇಂದಿನ ಮನಸ್ಥಿತಿ ದಾಖಲಾಗಿದೆ."),
                  );
                }}
              >
                {t(en, kn)}
              </button>
            ))}
          </div>
          <Link to="/app/diary" className="text-link">
            {t("Open symptom diary", "ಲಕ್ಷಣಗಳ ದಿನಚರಿ ತೆರೆಯಿರಿ")}
            <ArrowRight size={14} />
          </Link>
        </div>
      </div>
      <div className="stat-grid">
        <div className="stat-card">
          <Droplets size={18} />
          <small>{t("Next period · estimate", "ಮುಂದಿನ ಮುಟ್ಟು · ಅಂದಾಜು")}</small>
          <strong>{hide(info ? fmt(info.next, lang) : "—")}</strong>
          <p>
            {info && info.remaining >= 0
              ? hide(
                  `${info.remaining} ${t("days remaining", "ದಿನಗಳು ಉಳಿದಿವೆ")}`,
                )
              : t("Based on recorded start dates", "ದಾಖಲಿತ ಆರಂಭದ ದಿನಾಂಕದ ಆಧಾರ")}
          </p>
        </div>
        <div className="stat-card">
          <Flower2 size={18} />
          <small>{t("Ovulation · estimate", "ಅಂಡೋತ್ಪತ್ತಿ · ಅಂದಾಜು")}</small>
          <strong>{hide(info ? fmt(info.ovulation, lang) : "—")}</strong>
          <p>{t("14-day luteal assumption", "14 ದಿನದ ಲೂಟಿಯಲ್ ಅಂದಾಜು")}</p>
        </div>
        <div className="stat-card">
          <Leaf size={18} />
          <small>
            {t("Fertile window · estimate", "ಫಲವತ್ತತೆ ಅವಧಿ · ಅಂದಾಜು")}
          </small>
          <strong>
            {hide(
              info
                ? fmt(info.fertileStart, lang) +
                    " – " +
                    fmt(info.fertileEnd, lang)
                : "—",
            )}
          </strong>
          <p>
            {t("Not a confirmed fertile window", "ಖಚಿತ ಫಲವತ್ತತೆಯ ಅವಧಿಯಲ್ಲ")}
          </p>
        </div>
      </div>
      <div className="panel">
        <div className="section-title-row">
          <h2>{t("Your quick actions", "ತ್ವರಿತ ಆಯ್ಕೆಗಳು")}</h2>
          <span className="tag">
            {translateValue(data.profile.mode, modes, lang)}
          </span>
        </div>
        <div className="quick-grid">
          {[links[1], links[2], links[3], links[4]].map((l) => (
            <Link to={l.to} key={l.to}>
              <l.icon size={21} />
              <b>{t(l.en, l.kn)}</b>
              <ArrowUpRight size={14} />
            </Link>
          ))}
        </div>
      </div>
      <div className="two-col top-gap">
        <div className="panel">
          <div className="panel-heading">
            <NotebookPen size={18} />
            <h2>{t("Recent check-ins", "ಇತ್ತೀಚಿನ ದಾಖಲೆಗಳು")}</h2>
          </div>
          {data.diary.length && !discreet ? (
            <div className="record-list">
              {data.diary.slice(0, 3).map((e) => (
                <Link to={"/app/diary?date=" + e.date} key={e.date}>
                  <span>
                    <b>{fmt(e.date, lang)}</b>
                    <small>
                      {[
                        translateValue(e.mood, moodNames, lang),
                        ...e.symptoms.map((s) =>
                          translateValue(s, symptomNames, lang),
                        ),
                      ]
                        .filter(Boolean)
                        .join(" · ") ||
                        t("Wellness check-in", "ಸ್ವಾಸ್ಥ್ಯ ದಾಖಲೆ")}
                    </small>
                  </span>
                  <ChevronRight size={15} />
                </Link>
              ))}
            </div>
          ) : (
            <p className="muted">
              {discreet
                ? t(
                    "Hidden in discreet mode.",
                    "ಗೌಪ್ಯ ಪ್ರದರ್ಶನದಲ್ಲಿ ಮರೆಮಾಡಲಾಗಿದೆ.",
                  )
                : t(
                    "Your recent moods and symptoms will appear as you check in.",
                    "ನಿಮ್ಮ ಮನಸ್ಥಿತಿ ಮತ್ತು ಲಕ್ಷಣಗಳು ದಾಖಲೆ ಸೇರಿಸಿದ ನಂತರ ಕಾಣುತ್ತವೆ.",
                  )}
            </p>
          )}
        </div>
        <div className="panel sage-panel">
          <Eyebrow>
            {t("SELECTED FOR YOUR WELLNESS MODE", "ನಿಮ್ಮ ಸ್ವಾಸ್ಥ್ಯ ಆಯ್ಕೆಗಾಗಿ")}
          </Eyebrow>
          <h2>{t("A little learning", "ಸ್ವಲ್ಪ ಕಲಿಕೆ")}</h2>
          <p>
            {t(
              "An educational guide to support your selected focus.",
              "ನಿಮ್ಮ ಆಯ್ಕೆಗೆ ಅನುಗುಣವಾದ ಶೈಕ್ಷಣಿಕ ಮಾರ್ಗದರ್ಶಿ.",
            )}
          </p>
          <Link to={"/academy/" + reco} className="text-link">
            {t("Read your guide", "ಮಾರ್ಗದರ್ಶಿ ಓದಿ")}
            <ArrowRight size={14} />
          </Link>
        </div>
      </div>
      <section className="panel top-gap" aria-labelledby="fertility-awareness-title">
        <div className="panel-heading">
          <ShieldCheck size={18} />
          <h2 id="fertility-awareness-title">{t(fertilitySafetyGuide.title, fertilitySafetyGuide.titleKn)}</h2>
        </div>
        <div className="steps-grid">
          <div>
            <b>{t("Fertile window", "ಫಲವತ್ತತೆಯ ಅವಧಿ")}</b>
            <p>{info && !discreet
              ? `${t("Estimated", "ಅಂದಾಜು")}: ${fmt(info.fertileStart, lang)} – ${fmt(info.fertileEnd, lang)}. ${t("Estimated ovulation", "ಅಂದಾಜು ಅಂಡೋತ್ಪತ್ತಿ")}: ${fmt(info.ovulation, lang)}.`
              : t("The five days before estimated ovulation, plus the estimated ovulation day.", "ಅಂದಾಜು ಅಂಡೋತ್ಪತ್ತಿಯ ಹಿಂದಿನ ಐದು ದಿನಗಳು ಮತ್ತು ಅಂದಾಜು ಅಂಡೋತ್ಪತ್ತಿಯ ದಿನ.")}</p>
          </div>
          <div>
            <b>{t("Pregnancy chances", "ಗರ್ಭಧಾರಣೆಯ ಸಾಧ್ಯತೆ")}</b>
            <p>{t("Pregnancy is most likely from sex just before ovulation. Timing can shift, so pregnancy is possible outside the highlighted dates.", "ಅಂಡೋತ್ಪತ್ತಿಗೆ ಸ್ವಲ್ಪ ಮೊದಲು ಲೈಂಗಿಕ ಸಂಪರ್ಕ ಹೊಂದಿದರೆ ಗರ್ಭಧಾರಣೆಯ ಸಾಧ್ಯತೆ ಹೆಚ್ಚು. ಸಮಯ ಬದಲಾಗುವುದರಿಂದ ಗುರುತಿಸಿದ ದಿನಗಳ ಹೊರಗೂ ಗರ್ಭಧಾರಣೆ ಸಾಧ್ಯ.")}</p>
          </div>
          <div>
            <b>{t("Safer sex, every day", "ಪ್ರತಿದಿನ ಸುರಕ್ಷಿತ ಲೈಂಗಿಕತೆ")}</b>
            <p>{t("Condoms reduce pregnancy risk and help protect against sexually transmitted infections (STIs). Pills and IUDs do not provide STI protection.", "ಕಾಂಡೋಮ್‌ಗಳು ಗರ್ಭಧಾರಣೆ ಮತ್ತು ಲೈಂಗಿಕವಾಗಿ ಹರಡುವ ಸೋಂಕುಗಳ (STI) ಅಪಾಯವನ್ನು ಕಡಿಮೆ ಮಾಡುತ್ತವೆ. ಗರ್ಭನಿರೋಧಕ ಮಾತ್ರೆಗಳು ಮತ್ತು IUDಗಳು ಸೋಂಕಿನಿಂದ ರಕ್ಷಿಸುವುದಿಲ್ಲ.")}</p>
          </div>
        </div>
        <Notice>{t(...fertilitySafetyNotice)}</Notice>
        <div className="button-row top-gap">
          <Link className="btn btn-secondary" to="/app/calendar?view=fertility"><CalendarDays size={15} />{t("View fertility calendar", "ಫಲವತ್ತತೆಯ ಕ್ಯಾಲೆಂಡರ್ ನೋಡಿ")}</Link>
          <Link className="text-link" to={"/academy/" + fertilitySafetyGuide.id}>{t("Read the guide & tips", "ಮಾರ್ಗದರ್ಶಿ ಮತ್ತು ಸಲಹೆಗಳನ್ನು ಓದಿ")}<ArrowRight size={14} /></Link>
        </div>
      </section>
      {log && <PeriodDialog date={today} close={() => sl(false)} />}
    </>
  );
}
