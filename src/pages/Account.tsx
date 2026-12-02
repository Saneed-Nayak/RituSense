import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronRight,
  Download,
  Eye,
  EyeOff,
  HardDrive,
  Leaf,
  LogOut,
  ShieldCheck,
  Trash2,
  UserRound,
} from "lucide-react";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { InstallButton } from "../components/Site";
import {
  Botanical,
  CheckRow,
  Eyebrow,
  Loading,
  Modal,
  Notice,
  PageTitle,
} from "../components/UI";
import type { Lang } from "../lib/model";
import {
  blankJournal,
  dayKey,
  downloadFile,
  modes,
  newId,
  plusDays,
} from "../lib/model";
import { api, useApp } from "../lib/store";
export function Auth({ loginMode = false }: { loginMode?: boolean }) {
  const {
    data,
    t,
    lang,
    setLang,
    register,
    login,
    ready,
    email: activeEmail,
    toast,
  } = useApp();
  const go = useNavigate();
  const [step, ss] = useState(0);
  const [name, sn] = useState("");
  const [email, se] = useState("");
  const [pass, sp] = useState("");
  const [show, sShow] = useState(false);
  const [birth, sb] = useState("");
  const [last, sl] = useState("");
  const [previous, sPrev] = useState("");
  const [cycle, sc] = useState("28");
  const [duration, sd] = useState("5");
  const [mode, sm] = useState(modes[0][0]);
  const [consent, sConsent] = useState(false);
  const [include, si] = useState(false);
  const [busy, sBusy] = useState(false);
  const [err, sErr] = useState("");
  const [help, sh] = useState(false);
  const guestData =
    !activeEmail &&
    data.periods.length + data.diary.length + data.calculations.length > 0;
  async function submit(e: React.FormEvent) {
    e.preventDefault();
    sErr("");
    if (!loginMode && step < 2) {
      if (step === 0 && !name.trim()) {
        sErr(t("Please enter your name.", "ಹೆಸರು ನಮೂದಿಸಿ."));
        return;
      }
      if (step === 1 && previous && (!last || previous >= last)) {
        sErr(
          t(
            "The previous start must be before your last period date.",
            "ಹಿಂದಿನ ದಿನಾಂಕವು ಕೊನೆಯ ಮುಟ್ಟಿನ ಆರಂಭಕ್ಕಿಂತ ಮುಂಚಿತವಾಗಿರಬೇಕು.",
          ),
        );
        return;
      }
      ss(step + 1);
      return;
    }
    sBusy(true);
    try {
      if (loginMode) await login(email, pass);
      else {
        const j = include && guestData ? structuredClone(data) : blankJournal();
        j.profile = {
          ...j.profile,
          name: name.trim(),
          email: email.trim().toLowerCase(),
          birth,
          cycle: +cycle,
          duration: +duration,
          mode,
        };
        for (const start of [previous, last])
          if (start && !j.periods.some((p) => p.start === start))
            j.periods.push({ id: newId(), start, end: "" });
        await register(email, pass, j);
      }
      toast(
        loginMode
          ? t(
              "Welcome back. Your journal is unlocked.",
              "ಮರಳಿ ಸ್ವಾಗತ. ದಿನಚರಿ ತೆರೆಯಲಾಗಿದೆ.",
            )
          : t(
              "Your private workspace is ready.",
              "ನಿಮ್ಮ ಖಾಸಗಿ ಕಾರ್ಯಸ್ಥಳ ಸಿದ್ಧವಾಗಿದೆ.",
            ),
      );
      go("/app");
    } catch (e) {
      sErr((e as Error).message);
    } finally {
      sBusy(false);
    }
  }
  if (!ready) return <Loading />;
  return (
    <section className="auth-page container">
      <aside className="auth-story">
        <div className="auth-photo" />
        <div className="auth-story-copy">
          <Eyebrow leaf>
            {t("A SPACE THAT IS YOURS", "ನಿಮ್ಮದೇ ಆದ ಸ್ಥಳ")}
          </Eyebrow>
          <h2>
            {t("Your body.", "ನಿಮ್ಮ ದೇಹ.")}
            <br />
            <em>{t("Your understanding.", "ನಿಮ್ಮ ಅರಿವು.")}</em>
          </h2>
          <p>
            {t(
              "A private journal for your cycle, your questions, and your everyday wellbeing.",
              "ಚಕ್ರ, ಪ್ರಶ್ನೆಗಳು ಮತ್ತು ದಿನನಿತ್ಯದ ಸ್ವಾಸ್ಥ್ಯಕ್ಕಾಗಿ ಖಾಸಗಿ ದಿನಚರಿ.",
            )}
          </p>
          <div className="auth-checks">
            <CheckRow>
              {t(
                "Password-encrypted local journal",
                "ಪಾಸ್‌ವರ್ಡ್ ರಕ್ಷಿತ ಸ್ಥಳೀಯ ದಿನಚರಿ",
              )}
            </CheckRow>
            <CheckRow>
              {t("Designed for English & Kannada", "ಕನ್ನಡ ಮತ್ತು ಇಂಗ್ಲಿಷ್‌ಗಾಗಿ")}
            </CheckRow>
            <CheckRow>
              {t(
                "Your records, in your control",
                "ನಿಮ್ಮ ದಾಖಲೆಗಳ ನಿಯಂತ್ರಣ ನಿಮ್ಮಲ್ಲೇ",
              )}
            </CheckRow>
          </div>
        </div>
        <Botanical />
      </aside>
      <div className="auth-form">
        <Eyebrow>
          {loginMode
            ? t("WELCOME BACK", "ಮರಳಿ ಸ್ವಾಗತ")
            : t("YOUR RITUSENSE JOURNEY", "ನಿಮ್ಮ ರಿತುಸೆನ್ಸ್ ಪಯಣ")}
        </Eyebrow>
        <h1>
          {loginMode
            ? t("Open your private space.", "ಖಾಸಗಿ ಸ್ಥಳ ತೆರೆಯಿರಿ.")
            : [
                t("Let’s get to know you.", "ನಿಮ್ಮ ಪರಿಚಯ ಮಾಡಿಕೊಳ್ಳೋಣ."),
                t("Start with your cycle.", "ನಿಮ್ಮ ಚಕ್ರದಿಂದ ಆರಂಭಿಸಿ."),
                t("Make this space yours.", "ನಿಮ್ಮ ಆಯ್ಕೆಗಳನ್ನು ಹೊಂದಿಸಿ."),
              ][step]}
        </h1>
        <p className="muted">
          {loginMode
            ? t(
                "Log in to the profile you created on this device.",
                "ಈ ಸಾಧನದಲ್ಲಿ ರಚಿಸಿದ ಪ್ರೊಫೈಲ್‌ಗೆ ಪ್ರವೇಶಿಸಿ.",
              )
            : t(
                "A few simple steps to your personal wellness journal.",
                "ನಿಮ್ಮ ಸ್ವಾಸ್ಥ್ಯ ದಿನಚರಿಗೆ ಕೆಲವು ಸರಳ ಹಂತಗಳು.",
              )}
        </p>
        {!loginMode && (
          <div className="step-indicator">
            {[
              t("Profile", "ಪ್ರೊಫೈಲ್"),
              t("Your cycle", "ನಿಮ್ಮ ಚಕ್ರ"),
              t("Preferences", "ಆಯ್ಕೆಗಳು"),
            ].map((s, i) => (
              <div className={i <= step ? "active" : ""} key={s}>
                <span>{i < step ? <Check size={11} /> : i + 1}</span>
                {s}
              </div>
            ))}
          </div>
        )}
        <form className="form-stack" onSubmit={submit}>
          {(loginMode || step === 0) && (
            <>
              {!loginMode && (
                <label>
                  {t("Your name", "ನಿಮ್ಮ ಹೆಸರು")}
                  <input
                    autoComplete="given-name"
                    required
                    maxLength={60}
                    value={name}
                    onChange={(e) => sn(e.target.value)}
                    placeholder={t(
                      "What should we call you?",
                      "ನಿಮ್ಮನ್ನು ಹೇಗೆ ಕರೆಯಬೇಕು?",
                    )}
                  />
                </label>
              )}
              <label>
                {t("Email address", "ಇಮೇಲ್ ವಿಳಾಸ")}
                <input
                  type="email"
                  required
                  autoComplete="email"
                  maxLength={254}
                  value={email}
                  onChange={(e) => se(e.target.value)}
                  placeholder="you@example.com"
                />
              </label>
              <label>
                {t("Password", "ಪಾಸ್‌ವರ್ಡ್")}
                <div className="password-field">
                  <input
                    required
                    autoComplete={
                      loginMode ? "current-password" : "new-password"
                    }
                    minLength={loginMode ? 1 : 10}
                    maxLength={256}
                    value={pass}
                    type={show ? "text" : "password"}
                    onChange={(e) => sp(e.target.value)}
                    placeholder={t(
                      "Your private password",
                      "ನಿಮ್ಮ ಖಾಸಗಿ ಪಾಸ್‌ವರ್ಡ್",
                    )}
                  />
                  <button
                    type="button"
                    aria-label={show ? "Hide password" : "Show password"}
                    onClick={() => sShow(!show)}
                  >
                    {show ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
                {!loginMode && (
                  <small>
                    {t(
                      "At least 10 characters. Local passwords cannot be reset.",
                      "ಕನಿಷ್ಠ 10 ಅಕ್ಷರ. ಸ್ಥಳೀಯ ಪಾಸ್‌ವರ್ಡ್ ಮರುಹೊಂದಿಸಲು ಸಾಧ್ಯವಿಲ್ಲ.",
                    )}
                  </small>
                )}
              </label>
              {!loginMode && (
                <div className="form-grid">
                  <label>
                    {t("Date of birth", "ಜನ್ಮ ದಿನಾಂಕ")}{" "}
                    <small>{t("optional", "ಐಚ್ಛಿಕ")}</small>
                    <input
                      type="date"
                      value={birth}
                      max={dayKey()}
                      onChange={(e) => sb(e.target.value)}
                    />
                  </label>
                  <label>
                    {t("Language", "ಭಾಷೆ")}
                    <select
                      value={lang}
                      onChange={(e) => setLang(e.target.value as Lang)}
                    >
                      <option value="en">English</option>
                      <option value="kn">ಕನ್ನಡ</option>
                    </select>
                  </label>
                </div>
              )}
              {loginMode && (
                <button
                  type="button"
                  className="text-link"
                  onClick={() => sh(true)}
                >
                  {t(
                    "Need help accessing your profile?",
                    "ಪ್ರೊಫೈಲ್ ತೆರೆಯಲು ಸಹಾಯ ಬೇಕೇ?",
                  )}
                </button>
              )}
            </>
          )}
          {!loginMode && step === 1 && (
            <>
              <Notice>
                {t(
                  "Dates are optional. You can add them later. Cycle length and period duration are preferences, not recorded events.",
                  "ದಿನಾಂಕಗಳು ಐಚ್ಛಿಕ. ಉದ್ದ ಮತ್ತು ಅವಧಿ ನಿಮ್ಮ ಆಯ್ಕೆಗಳು, ದಾಖಲಿತ ಘಟನೆಗಳಲ್ಲ.",
                )}
              </Notice>
              <label>
                {t("Last period start date", "ಕೊನೆಯ ಮುಟ್ಟಿನ ಆರಂಭ")}{" "}
                <small>{t("optional", "ಐಚ್ಛಿಕ")}</small>
                <input
                  type="date"
                  max={dayKey()}
                  value={last}
                  onChange={(e) => sl(e.target.value)}
                />
              </label>
              <div className="form-grid">
                <label>
                  {t("Cycle length (days)", "ಚಕ್ರದ ಉದ್ದ (ದಿನ)")}
                  <input
                    type="number"
                    required
                    min="15"
                    max="90"
                    value={cycle}
                    onChange={(e) => sc(e.target.value)}
                  />
                </label>
                <label>
                  {t("Period duration (days)", "ಮುಟ್ಟಿನ ಅವಧಿ (ದಿನ)")}
                  <input
                    type="number"
                    required
                    min="1"
                    max="15"
                    value={duration}
                    onChange={(e) => sd(e.target.value)}
                  />
                </label>
              </div>
              <label>
                {t("Previous period start", "ಹಿಂದಿನ ಮುಟ್ಟಿನ ಆರಂಭ")}{" "}
                <small>{t("optional history", "ಐಚ್ಛಿಕ ಇತಿಹಾಸ")}</small>
                <input
                  type="date"
                  value={previous}
                  max={last ? plusDays(last, -1) : dayKey()}
                  onChange={(e) => sPrev(e.target.value)}
                />
              </label>
            </>
          )}
          {!loginMode && step === 2 && (
            <>
              <fieldset>
                <legend>
                  {t(
                    "Choose your wellness focus",
                    "ನಿಮ್ಮ ಸ್ವಾಸ್ಥ್ಯ ಆದ್ಯತೆ ಆರಿಸಿ",
                  )}
                </legend>
                <div className="mode-list">
                  {modes.map(([en, kn], i) => (
                    <label className={mode === en ? "selected" : ""} key={en}>
                      <input
                        type="radio"
                        name="wellness-mode"
                        value={en}
                        checked={mode === en}
                        onChange={() => sm(en)}
                      />
                      <span>{t(en, kn)}</span>
                      <Leaf size={15 + (i % 2)} />
                    </label>
                  ))}
                </div>
              </fieldset>
              {guestData && (
                <label className="checkbox">
                  <input
                    type="checkbox"
                    checked={include}
                    onChange={(e) => si(e.target.checked)}
                  />
                  {t(
                    "Copy my existing guest records into this encrypted profile. The guest copy remains until deleted separately.",
                    "ಅತಿಥಿ ದಾಖಲೆಗಳನ್ನು ಈ ಪ್ರೊಫೈಲ್‌ಗೆ ನಕಲಿಸಿ. ಮೂಲ ಪ್ರತಿಯನ್ನು ಪ್ರತ್ಯೇಕವಾಗಿ ಅಳಿಸಬೇಕು.",
                  )}
                </label>
              )}
              <label className="checkbox">
                <input
                  type="checkbox"
                  required
                  checked={consent}
                  onChange={(e) => sConsent(e.target.checked)}
                />
                <span>
                  {t(
                    "I understand that this profile is stored on this device, and that cycle estimates are educational, not medical advice.",
                    "ಈ ಪ್ರೊಫೈಲ್ ಈ ಸಾಧನದಲ್ಲೇ ಇರುತ್ತದೆ ಮತ್ತು ಚಕ್ರದ ಅಂದಾಜುಗಳು ವೈದ್ಯಕೀಯ ಸಲಹೆಯಲ್ಲ ಎಂದು ಒಪ್ಪುತ್ತೇನೆ.",
                  )}{" "}
                  <Link to="/privacy" target="_blank">
                    {t("Privacy details", "ಗೌಪ್ಯತೆ ವಿವರಗಳು")}
                  </Link>
                </span>
              </label>
            </>
          )}
          {err && (
            <div className="form-error" role="alert">
              {err}
            </div>
          )}
          <div className="button-row">
            {!loginMode && step > 0 && (
              <button
                className="btn btn-secondary"
                type="button"
                onClick={() => {
                  ss(step - 1);
                  sErr("");
                }}
              >
                <ArrowLeft size={15} />
                {t("Back", "ಹಿಂದೆ")}
              </button>
            )}
            <button className="btn btn-primary grow" disabled={busy}>
              {busy
                ? t("Opening your journal…", "ದಿನಚರಿ ತೆರೆಯಲಾಗುತ್ತಿದೆ…")
                : loginMode
                  ? t("Log in", "ಪ್ರವೇಶಿಸಿ")
                  : step === 2
                    ? t("Create my workspace", "ಕಾರ್ಯಸ್ಥಳ ರಚಿಸಿ")
                    : t("Continue", "ಮುಂದುವರಿಸಿ")}
              <ArrowRight size={15} />
            </button>
          </div>
        </form>
        <p className="auth-switch">
          {loginMode
            ? t("New to RituSense?", "ರಿತುಸೆನ್ಸ್‌ಗೆ ಹೊಸಬರೇ?")
            : t("Already have a profile?", "ಈಗಾಗಲೇ ಪ್ರೊಫೈಲ್ ಇದೆಯೇ?")}{" "}
          <Link to={loginMode ? "/register" : "/login"}>
            {loginMode ? t("Get started", "ಆರಂಭಿಸಿ") : t("Log in", "ಪ್ರವೇಶಿಸಿ")}
          </Link>
        </p>
        <Link className="guest-link" to="/app">
          {t(
            "Explore the local workspace without a profile",
            "ಪ್ರೊಫೈಲ್ ಇಲ್ಲದೆ ಕಾರ್ಯಸ್ಥಳ ಅನ್ವೇಷಿಸಿ",
          )}
          <ArrowRight size={13} />
        </Link>
      </div>
      {help && (
        <Modal
          title={t("Accessing a local profile", "ಸ್ಥಳೀಯ ಪ್ರೊಫೈಲ್ ತೆರೆಯುವುದು")}
          onClose={() => sh(false)}
        >
          <p>
            {t(
              "Use the same browser, device, email, and password used at registration. In local mode no email is sent, and there is no password reset: your password encrypts your journal. Clearing browser storage removes local profiles.",
              "ನೋಂದಣಿಯ ಸಮಯದ ಬ್ರೌಸರ್, ಸಾಧನ, ಇಮೇಲ್ ಮತ್ತು ಪಾಸ್‌ವರ್ಡ್ ಬಳಸಿ. ಸ್ಥಳೀಯ ಮೋಡ್‌ನಲ್ಲಿ ಪಾಸ್‌ವರ್ಡ್ ಮರುಹೊಂದಿಸಲು ಸಾಧ್ಯವಿಲ್ಲ. ಬ್ರೌಸರ್ ದತ್ತಾಂಶ ಅಳಿಸಿದರೆ ಪ್ರೊಫೈಲ್ ಹೋಗುತ್ತದೆ.",
            )}
          </p>
          <button className="btn btn-secondary" onClick={() => sh(false)}>
            {t("Understood", "ಅರ್ಥವಾಯಿತು")}
          </button>
        </Modal>
      )}
    </section>
  );
}
function Toggle({
  value,
  onChange,
  label,
}: {
  value: boolean;
  onChange: () => void;
  label: string;
}) {
  return (
    <button
      className={"toggle " + (value ? "on" : "")}
      role="switch"
      aria-checked={value}
      aria-label={label}
      onClick={onChange}
    >
      <i />
    </button>
  );
}
export function SettingsPage() {
  const {
    data,
    email,
    save,
    t,
    lang,
    setLang,
    discreet,
    setDiscreet,
    dark,
    setDark,
    toast,
    logout,
    remove,
    cloud,
    backup,
  } = useApp();
  const go = useNavigate();
  const [p, sp] = useState({ ...data.profile });
  const [dialog, sd] = useState("");
  const [confirm, sc] = useState("");
  const [password, sPass] = useState("");
  const [error, se] = useState("");
  const [busy, sb] = useState(false);
  const change = (key: "lock" | "reminders", value: boolean) =>
    save((d) => ({ ...d, profile: { ...d.profile, [key]: value } }));
  return (
    <>
      <PageTitle
        kicker={t("YOUR SPACE, YOUR CHOICES", "ನಿಮ್ಮ ಸ್ಥಳ, ನಿಮ್ಮ ಆಯ್ಕೆಗಳು")}
        title={t("Profile & Settings", "ಪ್ರೊಫೈಲ್ ಮತ್ತು ಸೆಟ್ಟಿಂಗ್‌ಗಳು")}
        subtitle={t(
          "Make RituSense feel right for you.",
          "ರಿತುಸೆನ್ಸ್ ಅನ್ನು ನಿಮಗೆ ಅನುಕೂಲವಾಗುವಂತೆ ಹೊಂದಿಸಿ.",
        )}
      />
      <div className="settings-layout">
        <form
          className="panel form-stack"
          onSubmit={async (e) => {
            e.preventDefault();
            await save((d) => ({
              ...d,
              profile: {
                ...d.profile,
                name: p.name.trim(),
                birth: p.birth,
                cycle: p.cycle,
                duration: p.duration,
                mode: p.mode,
              },
            }));
            toast(
              t("Profile preferences saved.", "ಪ್ರೊಫೈಲ್ ಆಯ್ಕೆಗಳು ಉಳಿದಿವೆ."),
            );
          }}
        >
          <div className="panel-heading">
            <UserRound size={18} />
            <h2>{t("Your profile", "ನಿಮ್ಮ ಪ್ರೊಫೈಲ್")}</h2>
          </div>
          <label>
            {t("Name", "ಹೆಸರು")}
            <input
              maxLength={60}
              value={p.name}
              onChange={(e) => sp({ ...p, name: e.target.value })}
              placeholder={t("Your name", "ನಿಮ್ಮ ಹೆಸರು")}
            />
          </label>
          <label>
            {t("Date of birth", "ಜನ್ಮ ದಿನಾಂಕ")}{" "}
            <small>{t("optional", "ಐಚ್ಛಿಕ")}</small>
            <input
              type="date"
              max={dayKey()}
              value={p.birth}
              onChange={(e) => sp({ ...p, birth: e.target.value })}
            />
          </label>
          {email && <p className="micro">{email}</p>}
          <div className="form-grid">
            <label>
              {t("Cycle length (days)", "ಚಕ್ರದ ಉದ್ದ (ದಿನ)")}
              <input
                type="number"
                required
                min="15"
                max="90"
                value={p.cycle || ""}
                onChange={(e) => sp({ ...p, cycle: +e.target.value })}
              />
            </label>
            <label>
              {t("Period duration (days)", "ಮುಟ್ಟಿನ ಅವಧಿ (ದಿನ)")}
              <input
                type="number"
                required
                min="1"
                max="15"
                value={p.duration || ""}
                onChange={(e) => sp({ ...p, duration: +e.target.value })}
              />
            </label>
          </div>
          <label>
            {t("Wellness mode", "ಸ್ವಾಸ್ಥ್ಯ ಮೋಡ್")}
            <select
              value={p.mode}
              onChange={(e) => sp({ ...p, mode: e.target.value })}
            >
              {modes.map(([en, kn]) => (
                <option key={en} value={en}>
                  {t(en, kn)}
                </option>
              ))}
            </select>
          </label>
          <button className="btn btn-primary">
            <Check size={15} />
            {t("Save preferences", "ಆಯ್ಕೆಗಳನ್ನು ಉಳಿಸಿ")}
          </button>
        </form>
        <div className="stack">
          <div className="panel">
            <h2>{t("Experience", "ಅನುಭವ")}</h2>
            <div className="setting-row">
              <span>
                <b>{t("Language", "ಭಾಷೆ")}</b>
                <small>English / ಕನ್ನಡ</small>
              </span>
              <select
                className="compact-input"
                aria-label="Preferred language"
                value={lang}
                onChange={(e) => setLang(e.target.value as Lang)}
              >
                <option value="en">English</option>
                <option value="kn">ಕನ್ನಡ</option>
              </select>
            </div>
            <div className="setting-row">
              <span>
                <b>{t("Dark mode", "ಗಾಢ ಮೋಡ್")}</b>
                <small>
                  {t(
                    "A softer view in low light.",
                    "ಕಡಿಮೆ ಬೆಳಕಿಗಾಗಿ ಮೃದುವಾದ ಪ್ರದರ್ಶನ.",
                  )}
                </small>
              </span>
              <Toggle
                label="Dark mode"
                value={dark}
                onChange={() => setDark(!dark)}
              />
            </div>
            <div className="setting-row">
              <span>
                <b>{t("Discreet mode", "ಗೌಪ್ಯ ಪ್ರದರ್ಶನ")}</b>
                <small>
                  {t(
                    "Hide overview values and use a neutral tab title.",
                    "ಅವಲೋಕನ ಮೌಲ್ಯಗಳನ್ನು ಮರೆಮಾಡಿ.",
                  )}
                </small>
              </span>
              <Toggle
                label="Discreet mode"
                value={discreet}
                onChange={() => setDiscreet(!discreet)}
              />
            </div>
            <div className="setting-row">
              <span>
                <b>{t("Check-in reminder", "ದಿನದ ಜ್ಞಾಪನೆ")}</b>
                <small>
                  {t(
                    "A gentle reminder when the app is open. No background alerts.",
                    "ಆ್ಯಪ್ ತೆರೆದಾಗ ಮಾತ್ರ ಜ್ಞಾಪನೆ.",
                  )}
                </small>
              </span>
              <Toggle
                label="Check-in reminder"
                value={data.profile.reminders}
                onChange={async () => {
                  await change("reminders", !data.profile.reminders);
                  toast(
                    t(
                      "Reminder preference updated.",
                      "ಜ್ಞಾಪನೆ ಆಯ್ಕೆ ನವೀಕರಿಸಲಾಗಿದೆ.",
                    ),
                  );
                }}
              />
            </div>
            <div className="setting-row">
              <span>
                <b>{t("Install RituSense", "ರಿತುಸೆನ್ಸ್ ಸ್ಥಾಪಿಸಿ")}</b>
                <small>
                  {t(
                    "A home-screen shortcut with offline logging.",
                    "ಆಫ್‌ಲೈನ್ ದಿನಚರಿಗಾಗಿ ಮುಖಪುಟದಲ್ಲಿ ಸೇರಿಸಿ.",
                  )}
                </small>
              </span>
              <InstallButton />
            </div>
          </div>
          <div className="panel">
            <h2>{t("Privacy & storage", "ಗೌಪ್ಯತೆ ಮತ್ತು ಸಂಗ್ರಹಣೆ")}</h2>
            <div className="setting-row">
              <span>
                <b>{t("Storage mode", "ಸಂಗ್ರಹಣೆಯ ಮೋಡ್")}</b>
                <small>
                  {email
                    ? t(
                        "Password-encrypted journal on this device.",
                        "ಈ ಸಾಧನದಲ್ಲಿ ಎನ್‌ಕ್ರಿಪ್ಟ್ ಆದ ದಿನಚರಿ.",
                      )
                    : t(
                        "Guest records on this browser are not password protected.",
                        "ಈ ಬ್ರೌಸರ್‌ನ ಅತಿಥಿ ದಾಖಲೆಗಳಿಗೆ ಪಾಸ್‌ವರ್ಡ್ ರಕ್ಷಣೆ ಇಲ್ಲ.",
                      )}
                </small>
              </span>
              <HardDrive size={18} />
            </div>
            {email ? (
              <div className="setting-row">
                <span>
                  <b>{t("Automatic app lock", "ಸ್ವಯಂಚಾಲಿತ ಲಾಕ್")}</b>
                  <small>
                    {t(
                      "Lock your profile after 5 minutes of inactivity.",
                      "5 ನಿಮಿಷ ನಿಷ್ಕ್ರಿಯತೆಯ ನಂತರ ಲಾಕ್ ಮಾಡಿ.",
                    )}
                  </small>
                </span>
                <Toggle
                  label="Automatic app lock"
                  value={data.profile.lock}
                  onChange={() => void change("lock", !data.profile.lock)}
                />
              </div>
            ) : (
              <Link className="text-link" to="/register">
                {t(
                  "Create a password-protected profile",
                  "ಪಾಸ್‌ವರ್ಡ್ ರಕ್ಷಿತ ಪ್ರೊಫೈಲ್ ರಚಿಸಿ",
                )}
                <ArrowRight size={14} />
              </Link>
            )}
            <button className="settings-action" onClick={() => sd("export")}>
              <Download size={16} />
              {t("Export all my data", "ನನ್ನ ದತ್ತಾಂಶ ರಫ್ತು ಮಾಡಿ")}
              <ChevronRight size={14} />
            </button>
            {cloud && email && (
              <>
                <button
                  className="settings-action"
                  onClick={() => {
                    sd("backup");
                    se("");
                    sPass("");
                  }}
                >
                  <ShieldCheck size={16} />
                  {t(
                    "Create encrypted cloud backup",
                    "ಎನ್‌ಕ್ರಿಪ್ಟ್ ಮಾಡಿದ ಬ್ಯಾಕಪ್ ರಚಿಸಿ",
                  )}
                  <ChevronRight size={14} />
                </button>
                <button
                  className="settings-action"
                  onClick={() => {
                    sd("delete-backup");
                    sPass("");
                    se("");
                  }}
                >
                  <Trash2 size={16} />
                  {t("Delete cloud backup", "ಬ್ಯಾಕಪ್ ಅಳಿಸಿ")}
                  <ChevronRight size={14} />
                </button>
              </>
            )}
            {email && (
              <button
                className="settings-action"
                onClick={async () => {
                  await logout();
                  go("/login");
                }}
              >
                <LogOut size={16} />
                {t("Lock & log out", "ಲಾಕ್ ಮಾಡಿ ಮತ್ತು ಹೊರಬನ್ನಿ")}
                <ChevronRight size={14} />
              </button>
            )}
            <button
              className="settings-action danger"
              onClick={() => {
                sd("delete");
                sc("");
              }}
            >
              <Trash2 size={16} />
              {email
                ? t("Delete local account", "ಸ್ಥಳೀಯ ಖಾತೆ ಅಳಿಸಿ")
                : t("Delete guest records", "ಅತಿಥಿ ದಾಖಲೆ ಅಳಿಸಿ")}
              <ChevronRight size={14} />
            </button>
          </div>
        </div>
      </div>
      <Notice>
        {cloud
          ? t(
              "Cloud backup is optional and manual. No health record is sent until you explicitly create an encrypted backup.",
              "ಕ್ಲೌಡ್ ಬ್ಯಾಕಪ್ ಐಚ್ಛಿಕ ಮತ್ತು ಹಸ್ತಚಾಲಿತ.",
            )
          : t(
              "Local mode: no cloud database is connected. Data does not sync between devices. Clearing browser storage deletes your local journal. Keep exports somewhere safe.",
              "ಸ್ಥಳೀಯ ಮೋಡ್: ಕ್ಲೌಡ್ ಸಂಪರ್ಕವಿಲ್ಲ. ಸಾಧನಗಳ ನಡುವೆ ಸಿಂಕ್ ಆಗುವುದಿಲ್ಲ. ಬ್ರೌಸರ್ ದತ್ತಾಂಶ ಅಳಿಸಿದರೆ ದಿನಚರಿ ಹೋಗುತ್ತದೆ.",
            )}
      </Notice>
      {dialog === "export" && (
        <Modal
          title={t(
            "Export your private journal",
            "ನಿಮ್ಮ ಖಾಸಗಿ ದಿನಚರಿ ರಫ್ತು ಮಾಡಿ",
          )}
          onClose={() => sd("")}
        >
          <p>
            {t(
              "The JSON file includes your profile, periods, diary notes, and saved calculations. This export is not encrypted. Store it privately and share it carefully.",
              "JSON ಕಡತದಲ್ಲಿ ಪ್ರೊಫೈಲ್, ಮುಟ್ಟು, ಟಿಪ್ಪಣಿಗಳು ಮತ್ತು ಲೆಕ್ಕಾಚಾರಗಳಿವೆ. ಇದು ಎನ್‌ಕ್ರಿಪ್ಟ್ ಆಗಿರುವುದಿಲ್ಲ; ಸುರಕ್ಷಿತವಾಗಿ ಉಳಿಸಿ.",
            )}
          </p>
          <button
            className="btn btn-primary"
            onClick={() => {
              downloadFile(
                JSON.stringify(
                  { format: "ritusense-v1", exported: dayKey(), ...data },
                  null,
                  2,
                ),
                `RituSense-private-${dayKey()}.json`,
              );
              sd("");
              toast(
                t("Private data exported.", "ಖಾಸಗಿ ಮಾಹಿತಿ ರಫ್ತು ಮಾಡಲಾಗಿದೆ."),
              );
            }}
          >
            <Download size={15} />
            {t("Download JSON", "JSON ಡೌನ್‌ಲೋಡ್")}
          </button>
        </Modal>
      )}
      {dialog === "delete" && (
        <Modal
          title={t(
            "Permanently delete local data?",
            "ಸ್ಥಳೀಯ ಮಾಹಿತಿಯನ್ನು ಶಾಶ್ವತವಾಗಿ ಅಳಿಸುವುದೇ?",
          )}
          onClose={() => sd("")}
        >
          <p>
            {t(
              "This removes this profile and its records from this browser. This cannot be undone. Other profiles are not affected. Any optional cloud backup must be deleted separately.",
              "ಈ ಬ್ರೌಸರ್‌ನ ಈ ಪ್ರೊಫೈಲ್ ಮತ್ತು ದಾಖಲೆಗಳು ಶಾಶ್ವತವಾಗಿ ಅಳಿಯುತ್ತವೆ. ಇತರ ಪ್ರೊಫೈಲ್‌ಗಳಿಗೆ ಪರಿಣಾಮವಿಲ್ಲ. ಕ್ಲೌಡ್ ಬ್ಯಾಕಪ್ ಪ್ರತ್ಯೇಕವಾಗಿ ಅಳಿಸಿ.",
            )}
          </p>
          <label>
            {t("Type DELETE to confirm", "ಖಚಿತಪಡಿಸಲು DELETE ನಮೂದಿಸಿ")}
            <input
              value={confirm}
              onChange={(e) => sc(e.target.value)}
              autoComplete="off"
            />
          </label>
          <button
            className="btn btn-danger top-gap"
            disabled={confirm !== "DELETE"}
            onClick={async () => {
              await remove();
              sd("");
              go("/");
              toast(
                t("Local records deleted.", "ಸ್ಥಳೀಯ ದಾಖಲೆಗಳನ್ನು ಅಳಿಸಲಾಗಿದೆ."),
              );
            }}
          >
            {t("Delete permanently", "ಶಾಶ್ವತವಾಗಿ ಅಳಿಸಿ")}
          </button>
        </Modal>
      )}
      {(dialog === "backup" || dialog === "delete-backup") && (
        <Modal
          title={
            dialog === "backup"
              ? t("Encrypted cloud backup", "ಎನ್‌ಕ್ರಿಪ್ಟ್ ಆದ ಬ್ಯಾಕಪ್")
              : t("Delete cloud backup", "ಕ್ಲೌಡ್ ಬ್ಯಾಕಪ್ ಅಳಿಸಿ")
          }
          onClose={() => sd("")}
        >
          <form
            className="form-stack"
            onSubmit={async (e) => {
              e.preventDefault();
              sb(true);
              try {
                if (dialog === "backup") await backup(password);
                else await api("backup/delete", "POST", { email, password });
                sd("");
                toast(
                  t("Backup action completed.", "ಬ್ಯಾಕಪ್ ಕಾರ್ಯ ಪೂರ್ಣಗೊಂಡಿದೆ."),
                );
              } catch (e) {
                se((e as Error).message);
              } finally {
                sb(false);
              }
            }}
          >
            <p>
              {dialog === "backup"
                ? t(
                    "Only your encrypted journal, email and encryption salt are stored remotely. This replaces your previous backup.",
                    "ನಿಮ್ಮ ಎನ್‌ಕ್ರಿಪ್ಟ್ ಆದ ದಿನಚರಿ, ಇಮೇಲ್ ಮತ್ತು ಸಾಲ್ಟ್ ಮಾತ್ರ ಸರ್ವರ್‌ನಲ್ಲಿ ಉಳಿಯುತ್ತವೆ.",
                  )
                : t(
                    "This permanently deletes the remote backup. Your local journal remains.",
                    "ದೂರಸ್ಥ ಬ್ಯಾಕಪ್ ಶಾಶ್ವತವಾಗಿ ಅಳಿಯುತ್ತದೆ. ಸ್ಥಳೀಯ ದಿನಚರಿ ಉಳಿಯುತ್ತದೆ.",
                  )}
            </p>
            <label>
              {t("Confirm profile password", "ಪ್ರೊಫೈಲ್ ಪಾಸ್‌ವರ್ಡ್ ಖಚಿತಪಡಿಸಿ")}
              <input
                type="password"
                required
                value={password}
                onChange={(e) => sPass(e.target.value)}
              />
            </label>
            {error && <div className="form-error">{error}</div>}
            <button className="btn btn-primary" disabled={busy}>
              {t("Confirm", "ಖಚಿತಪಡಿಸಿ")}
            </button>
          </form>
        </Modal>
      )}
    </>
  );
}
