import {
  ArrowRight,
  CalendarDays,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock3,
  Droplets,
  Flower2,
  History,
  Leaf,
  NotebookPen,
  Pencil,
  Plus,
  Save,
  Smile,
  Sparkles,
  Trash2,
} from "lucide-react";
import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Empty, Modal, Notice, PageTitle } from "../components/UI";
import type { Entry, Period } from "../lib/model";
import {
  dayKey,
  daysBetween,
  emptyEntry,
  estimate,
  fmt,
  healthNote,
  intervals,
  mean,
  moodNames,
  newId,
  periodError,
  plusDays,
  readDay,
  sortedPeriods,
  symptomNames,
  translateValue,
} from "../lib/model";
import { useApp } from "../lib/store";
import { fertilitySafetyGuide, fertilitySafetyNotice } from "../lib/education";
export function PeriodDialog({
  date,
  period,
  close,
}: {
  date: string;
  period?: Period;
  close: () => void;
}) {
  const { data, save, t, toast } = useApp();
  const [start, ss] = useState(period?.start || date);
  const [end, se] = useState(period?.end || "");
  const [error, serr] = useState("");
  const [busy, sb] = useState(false);
  const [confirm, sc] = useState(false);
  return (
    <Modal
      title={
        period
          ? t("Edit period entry", "ಮುಟ್ಟಿನ ದಾಖಲೆ ತಿದ್ದಿ")
          : t("Log your period", "ಮುಟ್ಟನ್ನು ದಾಖಲಿಸಿ")
      }
      onClose={close}
    >
      <p className="muted">
        {t(
          "Record what happened. Leave the end date blank if your period is ongoing.",
          "ನಡೆದದ್ದನ್ನು ದಾಖಲಿಸಿ. ಮುಟ್ಟು ಮುಂದುವರೆದಿದ್ದರೆ ಅಂತ್ಯದ ದಿನಾಂಕವನ್ನು ಖಾಲಿ ಬಿಡಿ.",
        )}
      </p>
      <form
        className="form-stack"
        onSubmit={async (e) => {
          e.preventDefault();
          const err = periodError(data.periods, start, end, period?.id);
          if (err) {
            serr(err);
            return;
          }
          sb(true);
          try {
            await save((d) => ({
              ...d,
              periods: sortedPeriods([
                ...d.periods.filter((p) => p.id !== period?.id),
                { id: period?.id || newId(), start, end },
              ]),
            }));
            toast(
              t("Period entry saved privately.", "ಮುಟ್ಟಿನ ದಾಖಲೆ ಉಳಿಸಲಾಗಿದೆ."),
            );
            close();
          } catch (e) {
            serr((e as Error).message);
          } finally {
            sb(false);
          }
        }}
      >
        <label>
          {t("Period start date", "ಮುಟ್ಟಿನ ಆರಂಭದ ದಿನಾಂಕ")}
          <input
            type="date"
            value={start}
            required
            max={dayKey()}
            onChange={(e) => ss(e.target.value)}
          />
        </label>
        <label>
          {t("End date", "ಅಂತ್ಯದ ದಿನಾಂಕ")}{" "}
          <small>{t("optional", "ಐಚ್ಛಿಕ")}</small>
          <input
            type="date"
            value={end}
            min={start}
            max={dayKey()}
            onChange={(e) => se(e.target.value)}
          />
        </label>
        {error && (
          <div className="form-error" role="alert">
            {error}
          </div>
        )}
        <div className="button-row">
          <button className="btn btn-primary" disabled={busy}>
            <Save size={15} />
            {t("Save period", "ದಾಖಲೆ ಉಳಿಸಿ")}
          </button>
          {period && (
            <button
              className="btn btn-quiet danger"
              type="button"
              onClick={() => sc(true)}
            >
              <Trash2 size={15} />
              {t("Delete", "ಅಳಿಸಿ")}
            </button>
          )}
        </div>
        {confirm && (
          <div className="confirm-box">
            <p>
              {t(
                "Permanently delete this period entry?",
                "ಈ ದಾಖಲೆಯನ್ನು ಶಾಶ್ವತವಾಗಿ ಅಳಿಸಬೇಕೇ?",
              )}
            </p>
            <button
              type="button"
              className="btn btn-danger"
              onClick={async () => {
                await save((d) => ({
                  ...d,
                  periods: d.periods.filter((p) => p.id !== period?.id),
                }));
                toast(t("Entry deleted.", "ದಾಖಲೆ ಅಳಿಸಲಾಗಿದೆ."));
                close();
              }}
            >
              {t("Yes, delete entry", "ಹೌದು, ಅಳಿಸಿ")}
            </button>
          </div>
        )}
      </form>
    </Modal>
  );
}
export function Calendar() {
  const { data, t, lang } = useApp();
  const today = dayKey();
  const [params] = useSearchParams();
  const [editing, se] = useState<Period | true | null>(null);
  const ps = sortedPeriods(data.periods);
  const lengths = intervals(ps);
  const len = lengths.length
    ? Math.round(mean(lengths.slice(-6).map((x) => x.length)))
    : data.profile.cycle;
  const latest = ps.at(-1);
  const windowEstimate = latest && len >= 15 && len <= 90 ? estimate(latest.start, len) : null;
  const focusDate = params.get("view") === "fertility" && windowEstimate ? windowEstimate.ovulation : today;
  const [month, sm] = useState(() => readDay(focusDate.slice(0, 7) + "-01"));
  const [selected, ss] = useState(focusDate);
  const monthStart = dayKey(month);
  const first = plusDays(monthStart, -((month.getDay() + 6) % 7));
  const changeMonth = (n: number) =>
    sm(new Date(month.getFullYear(), month.getMonth() + n, 1, 12));
  function stateOf(date: string) {
    const period = ps.find(
      (p) => date >= p.start && date <= (p.end || p.start),
    );
    const last = ps.filter((p) => p.start <= date).at(-1);
    const diary = data.diary.find((d) => d.date === date);
    let kind = "",
      label = "";
    if (period) {
      kind = "period";
      label = t("Recorded period", "ದಾಖಲಿತ ಮುಟ್ಟು");
    } else if (last && len >= 15 && len <= 90) {
      const e = estimate(last.start, len);
      if (date === e.ovulation) {
        kind = "ovulation";
        label = t("Estimated ovulation", "ಅಂದಾಜು ಅಂಡೋತ್ಪತ್ತಿ");
      } else if (date >= e.fertileStart && date < e.ovulation) {
        kind = "fertile";
        label = t("Estimated fertile window", "ಅಂದಾಜು ಫಲವತ್ತತೆಯ ಅವಧಿ");
      } else if (
        date >= e.next &&
        date < plusDays(e.next, data.profile.duration)
      ) {
        kind = "expected";
        label = t("Estimated period", "ಅಂದಾಜು ಮುಟ್ಟು");
      }
    }
    return { period, diary, kind, label };
  }
  const details = stateOf(selected);
  const labels = [
    [t("Period", "ಮುಟ್ಟು"), "period"],
    [t("Fertile estimate", "ಫಲವತ್ತತೆ ಅಂದಾಜು"), "fertile"],
    [t("Ovulation estimate", "ಅಂಡೋತ್ಪತ್ತಿ ಅಂದಾಜು"), "ovulation"],
    [t("Period estimate", "ಮುಟ್ಟು ಅಂದಾಜು"), "expected"],
    [t("Check-in", "ದಿನದ ದಾಖಲೆ"), "diary"],
  ];
  return (
    <>
      <PageTitle
        kicker={t("YOUR PERSONAL TIMELINE", "ನಿಮ್ಮ ವೈಯಕ್ತಿಕ ಕಾಲರೇಖೆ")}
        title={t("Cycle Calendar", "ಚಕ್ರದ ಕ್ಯಾಲೆಂಡರ್")}
        subtitle={t(
          "Your recorded days and estimated windows, thoughtfully organized.",
          "ದಾಖಲಿತ ದಿನಗಳು ಮತ್ತು ಅಂದಾಜು ಅವಧಿಗಳು ಒಂದೇ ಸ್ಥಳದಲ್ಲಿ.",
        )}
        action={
          <button className="btn btn-primary" onClick={() => se(true)}>
            <Plus size={16} />
            {t("Log Period", "ಮುಟ್ಟು ದಾಖಲಿಸಿ")}
          </button>
        }
      />
      <div className="calendar-layout">
        <div className="panel calendar-panel">
          <div className="month-heading">
            <h2>
              {month.toLocaleDateString(lang === "kn" ? "kn-IN" : "en-GB", {
                month: "long",
                year: "numeric",
              })}
            </h2>
            <div className="button-row">
              <button
                className="btn mini btn-secondary"
                onClick={() => {
                  sm(
                    new Date(
                      new Date().getFullYear(),
                      new Date().getMonth(),
                      1,
                      12,
                    ),
                  );
                  ss(today);
                }}
              >
                {t("Today", "ಇಂದು")}
              </button>
              <button
                className="icon-button"
                aria-label="Previous month"
                onClick={() => changeMonth(-1)}
              >
                <ChevronLeft size={18} />
              </button>
              <button
                className="icon-button"
                aria-label="Next month"
                onClick={() => changeMonth(1)}
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
          <div className="calendar-grid">
            {(lang === "en"
              ? ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
              : ["ಸೋಮ", "ಮಂಗಳ", "ಬುಧ", "ಗುರು", "ಶುಕ್ರ", "ಶನಿ", "ಭಾನು"]
            ).map((s) => (
              <b className="weekday" key={s}>
                {s}
              </b>
            ))}
            {Array.from({ length: 42 }, (_, i) => {
              const key = plusDays(first, i),
                d = readDay(key),
                s = stateOf(key);
              return (
                <button
                  key={key}
                  className={`calendar-cell ${s.kind} ${key === selected ? "selected" : ""} ${key === today ? "is-today" : ""} ${d.getMonth() !== month.getMonth() ? "out-month" : ""}`}
                  aria-label={`${fmt(key, lang, { day: "numeric", month: "long", year: "numeric" })} ${s.label}`}
                  aria-pressed={key === selected}
                  onClick={() => ss(key)}
                >
                  <span>{d.getDate()}</span>
                  {s.diary && <i />}
                </button>
              );
            })}
          </div>
          <div className="legend">
            {labels.map(([l, k]) => (
              <span key={k}>
                <i className={k} />
                {l}
              </span>
            ))}
          </div>
          <div className="day-note">
            <div className="section-title-row">
              <b>{t("Fertility calendar", "ಫಲವತ್ತತೆಯ ಕ್ಯಾಲೆಂಡರ್")}</b>
              {windowEstimate && <button className="text-link" onClick={() => {
                sm(readDay(windowEstimate.ovulation.slice(0, 7) + "-01"));
                ss(windowEstimate.ovulation);
              }}>{t("Find my window", "ನನ್ನ ಅವಧಿಯನ್ನು ನೋಡಿ")}<ArrowRight size={13} /></button>}
            </div>
            <p>{windowEstimate
              ? t("Green marks estimated fertile days; purple marks estimated ovulation. Select a date for details.", "ಹಸಿರು ಬಣ್ಣ ಅಂದಾಜು ಫಲವತ್ತತೆಯ ದಿನಗಳನ್ನು, ನೇರಳೆ ಬಣ್ಣ ಅಂದಾಜು ಅಂಡೋತ್ಪತ್ತಿಯನ್ನು ಸೂಚಿಸುತ್ತದೆ. ವಿವರಗಳಿಗೆ ದಿನಾಂಕ ಆರಿಸಿ.")
              : t("Log a period start and a valid cycle length to see your estimated fertile days and ovulation.", "ಅಂದಾಜು ಫಲವತ್ತತೆಯ ದಿನಗಳು ಮತ್ತು ಅಂಡೋತ್ಪತ್ತಿ ನೋಡಲು ಮುಟ್ಟಿನ ಆರಂಭ ಮತ್ತು ಮಾನ್ಯ ಚಕ್ರದ ಉದ್ದ ದಾಖಲಿಸಿ.")}</p>
          </div>
          <Notice>{t(...fertilitySafetyNotice)}</Notice>
          <Link className="text-link top-gap" to={"/academy/" + fertilitySafetyGuide.id}>{t(fertilitySafetyGuide.title, fertilitySafetyGuide.titleKn)}<ArrowRight size={14} /></Link>
        </div>
        <div className="panel day-panel">
          <span className="icon-tile lavender">
            <CalendarDays size={23} />
          </span>
          <div className="eyebrow">{t("SELECTED DAY", "ಆಯ್ದ ದಿನ")}</div>
          <h2>
            {fmt(selected, lang, {
              weekday: "long",
              day: "numeric",
              month: "long",
            })}
          </h2>
          {details.label ? (
            <span className={"status-tag " + details.kind}>
              {details.label}
            </span>
          ) : (
            <p className="muted">
              {t(
                "No cycle event recorded for this day.",
                "ಈ ದಿನ ಚಕ್ರದ ದಾಖಲೆ ಇಲ್ಲ.",
              )}
            </p>
          )}
          {details.diary && (
            <div className="day-note">
              <b>{t("Daily check-in", "ದಿನದ ದಾಖಲೆ")}</b>
              <p>
                {translateValue(details.diary.mood, moodNames, lang)}{" "}
                {details.diary.symptoms
                  .map((s) => translateValue(s, symptomNames, lang))
                  .join(" · ")}
              </p>
              {details.diary.notes && <p>{details.diary.notes}</p>}
            </div>
          )}
          {selected <= today && (
            <div className="stack">
              <button
                className="btn btn-secondary"
                onClick={() => se(details.period || true)}
              >
                <Pencil size={14} />
                {details.period
                  ? t("Edit period", "ತಿದ್ದುಪಡಿ")
                  : t("Log a period", "ಮುಟ್ಟು ದಾಖಲಿಸಿ")}
              </button>
              <Link className="text-link" to={"/app/diary?date=" + selected}>
                {details.diary
                  ? t("Edit check-in", "ದಾಖಲೆ ತಿದ್ದಿ")
                  : t("Add a check-in", "ದಿನದ ದಾಖಲೆ ಸೇರಿಸಿ")}
                <ArrowRight size={14} />
              </Link>
            </div>
          )}
        </div>
      </div>
      <div className="panel top-gap">
        <div className="panel-heading">
          <History size={18} />
          <h2>{t("Period history", "ಮುಟ್ಟಿನ ಇತಿಹಾಸ")}</h2>
        </div>
        {ps.length ? (
          <div className="record-list">
            {[...ps].reverse().map((p) => (
              <div key={p.id}>
                <span>
                  <b>
                    {fmt(p.start, lang, {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                    })}
                  </b>
                  <small>
                    {p.end
                      ? `${daysBetween(p.start, p.end) + 1} ${t("recorded days", "ದಾಖಲಿತ ದಿನಗಳು")}`
                      : t(
                          "Start date recorded · no end date",
                          "ಆರಂಭ ದಾಖಲಾಗಿದೆ · ಅಂತ್ಯದ ದಿನಾಂಕ ಇಲ್ಲ",
                        )}
                  </small>
                </span>
                <button
                  className="icon-button"
                  aria-label="Edit period entry"
                  onClick={() => se(p)}
                >
                  <Pencil size={16} />
                </button>
              </div>
            ))}
          </div>
        ) : (
          <p className="muted">
            {t(
              "Your period history will appear here after your first entry.",
              "ಮೊದಲ ದಾಖಲೆಯ ನಂತರ ನಿಮ್ಮ ಮುಟ್ಟಿನ ಇತಿಹಾಸ ಇಲ್ಲಿ ಕಾಣುತ್ತದೆ.",
            )}
          </p>
        )}
      </div>
      {editing && (
        <PeriodDialog
          date={selected > today ? today : selected}
          period={editing === true ? undefined : editing}
          close={() => se(null)}
        />
      )}
    </>
  );
}
export function Diary() {
  const { data, t, lang, save, toast } = useApp();
  const [params] = useSearchParams();
  const initial = params.get("date");
  const [date, sd] = useState(
    initial && /^\d{4}-\d{2}-\d{2}$/.test(initial) && initial <= dayKey()
      ? initial
      : dayKey(),
  );
  const [entry, se] = useState<Entry>(
    () => data.diary.find((x) => x.date === date) || emptyEntry(date),
  );
  const [error, sErr] = useState("");
  const [busy, sb] = useState(false);
  const [remove, sr] = useState(false);
  const selectDate = (value: string) => {
    if (!value || value > dayKey()) return;
    sd(value);
    se(data.diary.find((x) => x.date === value) || emptyEntry(value));
    sErr("");
  };
  const field = (k: keyof Entry, v: string | string[]) =>
    se((e) => ({ ...e, [k]: v }));
  const prev = data.diary.find((e) => e.date === date);
  return (
    <>
      <PageTitle
        kicker={t("A MOMENT FOR YOU", "ನಿಮಗಾಗಿ ಒಂದು ಕ್ಷಣ")}
        title={t("Symptom Diary", "ಲಕ್ಷಣಗಳ ದಿನಚರಿ")}
        subtitle={t(
          "Notice how you feel. Every detail is optional, and every entry is yours.",
          "ನಿಮ್ಮ ಅನುಭವ ಗಮನಿಸಿ. ಪ್ರತಿಯೊಂದು ವಿವರವೂ ಐಚ್ಛಿಕ.",
        )}
      />
      <div className="diary-layout">
        <form
          className="panel form-stack"
          onSubmit={async (e) => {
            e.preventDefault();
            if (
              !entry.mood &&
              !entry.symptoms.length &&
              !entry.notes.trim() &&
              ![entry.sleep, entry.water, entry.energy, entry.exercise].some(
                (x) => x !== "",
              )
            ) {
              sErr(
                t(
                  "Choose a mood, add a symptom, or write a note before saving.",
                  "ಉಳಿಸುವ ಮೊದಲು ಕನಿಷ್ಠ ಒಂದು ವಿವರ ಸೇರಿಸಿ.",
                ),
              );
              return;
            }
            sb(true);
            try {
              await save((d) => ({
                ...d,
                diary: [
                  ...d.diary.filter((x) => x.date !== date),
                  { ...entry, date },
                ].sort((a, b) => b.date.localeCompare(a.date)),
              }));
              toast(
                t("Your daily check-in is saved.", "ದಿನದ ದಾಖಲೆ ಉಳಿಸಲಾಗಿದೆ."),
              );
              sErr("");
            } catch (e) {
              sErr((e as Error).message);
            } finally {
              sb(false);
            }
          }}
        >
          <div className="section-title-row">
            <h2>{t("Daily check-in", "ದಿನದ ದಾಖಲೆ")}</h2>
            <input
              type="date"
              aria-label="Check-in date"
              className="compact-input"
              value={date}
              max={dayKey()}
              required
              onChange={(e) => selectDate(e.target.value)}
            />
          </div>
          <fieldset>
            <legend>{t("How are you feeling?", "ನಿಮಗೆ ಹೇಗನಿಸುತ್ತಿದೆ?")}</legend>
            <div className="choice-wrap">
              {moodNames.map(([en, kn]) => (
                <button
                  className={"choice " + (entry.mood === en ? "selected" : "")}
                  type="button"
                  aria-pressed={entry.mood === en}
                  onClick={() => field("mood", entry.mood === en ? "" : en)}
                  key={en}
                >
                  <Smile size={15} />
                  {t(en, kn)}
                </button>
              ))}
            </div>
          </fieldset>
          <fieldset>
            <legend>{t("Body & symptoms", "ದೇಹ ಮತ್ತು ಲಕ್ಷಣಗಳು")}</legend>
            <div className="choice-wrap">
              {symptomNames.map(([en, kn]) => (
                <button
                  className={
                    "choice " + (entry.symptoms.includes(en) ? "selected" : "")
                  }
                  aria-pressed={entry.symptoms.includes(en)}
                  type="button"
                  onClick={() =>
                    field(
                      "symptoms",
                      entry.symptoms.includes(en)
                        ? entry.symptoms.filter((s) => s !== en)
                        : [...entry.symptoms, en],
                    )
                  }
                  key={en}
                >
                  {entry.symptoms.includes(en) ? (
                    <Check size={13} />
                  ) : (
                    <Plus size={13} />
                  )}{" "}
                  {t(en, kn)}
                </button>
              ))}
            </div>
          </fieldset>
          <div className="form-grid">
            <label>
              {t("Sleep (hours)", "ನಿದ್ರೆ (ಗಂಟೆ)")}
              <input
                type="number"
                min="0"
                max="24"
                step="0.5"
                placeholder="0–24"
                value={entry.sleep}
                onChange={(e) => field("sleep", e.target.value)}
              />
            </label>
            <label>
              {t("Energy level", "ಶಕ್ತಿಯ ಮಟ್ಟ")}
              <select
                value={entry.energy}
                onChange={(e) => field("energy", e.target.value)}
              >
                <option value="">{t("Not recorded", "ದಾಖಲಿಸಿಲ್ಲ")}</option>
                {[1, 2, 3, 4, 5].map((n) => (
                  <option key={n} value={n}>
                    {n} / 5{" "}
                    {n === 1
                      ? t("· Low", "· ಕಡಿಮೆ")
                      : n === 5
                        ? t("· High", "· ಹೆಚ್ಚು")
                        : ""}
                  </option>
                ))}
              </select>
            </label>
            <label>
              {t("Water (glasses)", "ನೀರು (ಲೋಟಗಳು)")}
              <input
                type="number"
                min="0"
                max="40"
                value={entry.water}
                placeholder="0–40"
                onChange={(e) => field("water", e.target.value)}
              />
            </label>
            <label>
              {t("Exercise (minutes)", "ವ್ಯಾಯಾಮ (ನಿಮಿಷ)")}
              <input
                type="number"
                min="0"
                max="1440"
                value={entry.exercise}
                placeholder={t("Minutes", "ನಿಮಿಷ")}
                onChange={(e) => field("exercise", e.target.value)}
              />
            </label>
          </div>
          <label>
            {t("Personal notes", "ವೈಯಕ್ತಿಕ ಟಿಪ್ಪಣಿಗಳು")}
            <textarea
              maxLength={3000}
              rows={3}
              value={entry.notes}
              placeholder={t(
                "Anything you would like to remember…",
                "ನೆನಪಿಟ್ಟುಕೊಳ್ಳಲು ಬಯಸುವ ವಿಷಯ…",
              )}
              onChange={(e) => field("notes", e.target.value)}
            />
          </label>
          {error && (
            <div className="form-error" role="alert">
              {error}
            </div>
          )}
          <div className="button-row">
            <button disabled={busy} className="btn btn-primary">
              <Save size={15} />
              {prev
                ? t("Update check-in", "ದಾಖಲೆ ನವೀಕರಿಸಿ")
                : t("Save check-in", "ದಾಖಲೆ ಉಳಿಸಿ")}
            </button>
            {prev && (
              <button
                type="button"
                className="icon-button danger"
                aria-label="Delete check-in"
                onClick={() => sr(true)}
              >
                <Trash2 size={16} />
              </button>
            )}
          </div>
        </form>
        <div className="panel">
          <div className="panel-heading">
            <History size={18} />
            <h2>{t("Past check-ins", "ಹಿಂದಿನ ದಾಖಲೆಗಳು")}</h2>
          </div>
          {data.diary.length ? (
            <div className="record-list">
              {data.diary.map((d) => (
                <button
                  className={
                    "record-button " + (d.date === date ? "current" : "")
                  }
                  key={d.date}
                  onClick={() => {
                    selectDate(d.date);
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                >
                  <span>
                    <b>
                      {fmt(d.date, lang, {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </b>
                    <small>
                      {translateValue(d.mood, moodNames, lang) ||
                        t("Daily entry", "ದಿನದ ದಾಖಲೆ")}{" "}
                      · {d.symptoms.length} {t("symptoms", "ಲಕ್ಷಣಗಳು")}
                    </small>
                  </span>
                  <Pencil size={14} />
                </button>
              ))}
            </div>
          ) : (
            <Empty icon={NotebookPen} title={t("A fresh page", "ಹೊಸ ಪುಟ")}>
              {t(
                "Your saved check-ins will appear here.",
                "ಉಳಿಸಿದ ದಿನದ ದಾಖಲೆಗಳು ಇಲ್ಲಿ ಕಾಣುತ್ತವೆ.",
              )}
            </Empty>
          )}
        </div>
      </div>
      {remove && (
        <Modal
          title={t("Delete this check-in?", "ಈ ದಾಖಲೆಯನ್ನು ಅಳಿಸುವುದೇ?")}
          onClose={() => sr(false)}
        >
          <p>
            {t(
              "This removes the mood, symptoms, and notes for this date. This cannot be undone.",
              "ಈ ದಿನದ ಮನಸ್ಥಿತಿ, ಲಕ್ಷಣಗಳು ಮತ್ತು ಟಿಪ್ಪಣಿಗಳು ಶಾಶ್ವತವಾಗಿ ಅಳಿಸಲಾಗುತ್ತದೆ.",
            )}
          </p>
          <button
            className="btn btn-danger"
            onClick={async () => {
              await save((d) => ({
                ...d,
                diary: d.diary.filter((e) => e.date !== date),
              }));
              sr(false);
              se(emptyEntry(date));
              toast(t("Check-in deleted.", "ದಾಖಲೆ ಅಳಿಸಲಾಗಿದೆ."));
            }}
          >
            {t("Delete check-in", "ದಾಖಲೆ ಅಳಿಸಿ")}
          </button>
        </Modal>
      )}
    </>
  );
}
export function Ovulation() {
  const { data, save, t, lang, toast } = useApp();
  const ps = sortedPeriods(data.periods);
  const [start, ss] = useState(ps.at(-1)?.start || "");
  const [length, sl] = useState(String(data.profile.cycle));
  const [luteal, sL] = useState("14");
  const [method, sm] = useState("manual");
  const [previous, sp] = useState(ps.at(-2)?.start || "");
  const [err, se] = useState("");
  const history = intervals(ps);
  const n =
    method === "dates" && start && previous
      ? daysBetween(previous, start)
      : method === "history" && history.length
        ? Math.round(mean(history.slice(-6).map((x) => x.length)))
        : Number(length);
  const valid =
    !!start &&
    start <= dayKey() &&
    n >= 15 &&
    n <= 90 &&
    +luteal >= 7 &&
    +luteal <= 20 &&
    n > +luteal &&
    (method !== "dates" || (!!previous && previous < start)) &&
    (method !== "history" || history.length > 0);
  const e = valid ? estimate(start, n, +luteal) : null;
  const varying =
    history.length > 1 &&
    Math.max(...history.map((x) => x.length)) -
      Math.min(...history.map((x) => x.length)) >
      7;
  const saveCalc = async () => {
    if (!e) {
      se(
        t(
          "Check your dates and cycle length. Use a cycle of 15–90 days, longer than the luteal phase.",
          "ದಿನಾಂಕ ಮತ್ತು ಚಕ್ರದ ಉದ್ದ ಪರಿಶೀಲಿಸಿ. ಚಕ್ರವು 15–90 ದಿನಗಳಿರಬೇಕು.",
        ),
      );
      return;
    }
    await save((d) => ({
      ...d,
      calculations: [
        { id: newId(), start, length: n, luteal: +luteal, created: dayKey() },
        ...d.calculations,
      ].slice(0, 100),
    }));
    se("");
    toast(
      t("Calculation saved to your history.", "ಲೆಕ್ಕಾಚಾರವನ್ನು ಉಳಿಸಲಾಗಿದೆ."),
    );
  };
  return (
    <>
      <PageTitle
        kicker={t("OVULATION INTELLIGENCE", "ಅಂಡೋತ್ಪತ್ತಿಯ ಅರಿವು")}
        title={t("Ovulation Calculator", "ಅಂಡೋತ್ಪತ್ತಿ ಲೆಕ್ಕಾಚಾರ")}
        subtitle={t(
          "Explore your estimated fertile window, with the calculation made clear.",
          "ಸರಳ ಲೆಕ್ಕಾಚಾರದ ಮೂಲಕ ಅಂದಾಜು ಫಲವತ್ತತೆಯ ಅವಧಿಯನ್ನು ತಿಳಿಯಿರಿ.",
        )}
      />
      <div className="two-col">
        <form
          className="panel form-stack"
          onSubmit={(ev) => {
            ev.preventDefault();
            void saveCalc();
          }}
        >
          <div className="panel-heading">
            <Flower2 size={20} />
            <h2>{t("Your cycle details", "ನಿಮ್ಮ ಚಕ್ರದ ವಿವರಗಳು")}</h2>
          </div>
          <label>
            {t("Last period start date", "ಕೊನೆಯ ಮುಟ್ಟಿನ ಆರಂಭ")}
            <input
              required
              type="date"
              max={dayKey()}
              value={start}
              onChange={(v) => ss(v.target.value)}
            />
          </label>
          <label>
            {t("Cycle length method", "ಚಕ್ರದ ಉದ್ದದ ವಿಧಾನ")}
            <select value={method} onChange={(v) => sm(v.target.value)}>
              <option value="manual">
                {t("Enter average length", "ಸರಾಸರಿ ಉದ್ದ ನಮೂದಿಸಿ")}
              </option>
              <option value="dates">
                {t(
                  "Calculate from two start dates",
                  "ಎರಡು ಆರಂಭದ ದಿನಾಂಕಗಳಿಂದ ಲೆಕ್ಕಿಸಿ",
                )}
              </option>
              <option value="history" disabled={!history.length}>
                {t("Use recorded cycle history", "ದಾಖಲಿತ ಚಕ್ರದ ಇತಿಹಾಸ ಬಳಸಿ")}
              </option>
            </select>
          </label>
          {method === "manual" ? (
            <label>
              {t("Average cycle length (days)", "ಸರಾಸರಿ ಚಕ್ರದ ಉದ್ದ (ದಿನ)")}
              <input
                type="number"
                required
                min={15}
                max={90}
                value={length}
                onChange={(v) => sl(v.target.value)}
              />
            </label>
          ) : method === "dates" ? (
            <label>
              {t("Previous period start date", "ಹಿಂದಿನ ಮುಟ್ಟಿನ ಆರಂಭ")}
              <input
                type="date"
                required
                value={previous}
                max={start ? plusDays(start, -1) : dayKey()}
                onChange={(v) => sp(v.target.value)}
              />
            </label>
          ) : (
            <div className="notice sage">
              <History size={15} />
              {n}{" "}
              {t(
                "days, averaged from your last six or fewer recorded intervals.",
                "ದಿನಗಳು, ಇತ್ತೀಚಿನ ಆರು ಅಥವಾ ಕಡಿಮೆ ದಾಖಲಿತ ಚಕ್ರಗಳ ಸರಾಸರಿ.",
              )}
            </div>
          )}
          <label>
            {t("Luteal phase assumption (days)", "ಲೂಟಿಯಲ್ ಹಂತದ ಅಂದಾಜು (ದಿನ)")}
            <input
              type="number"
              min="7"
              max="20"
              value={luteal}
              required
              onChange={(v) => sL(v.target.value)}
            />
            <small>
              {t(
                "14 days is an educational default, not a measurement.",
                "14 ದಿನಗಳು ಕಲಿಕೆಗಾಗಿ ಬಳಸುವ ಅಂದಾಜು ಮಾತ್ರ.",
              )}
            </small>
          </label>
          {err && <div className="form-error">{err}</div>}
          <button className="btn btn-primary">
            <Save size={15} />
            {t("Save calculation", "ಲೆಕ್ಕಾಚಾರ ಉಳಿಸಿ")}
          </button>
        </form>
        <div className="panel estimate-panel">
          <div className="panel-eyebrow">
            <Sparkles size={14} />
            {t("YOUR ESTIMATES", "ನಿಮ್ಮ ಅಂದಾಜುಗಳು")}
          </div>
          {e ? (
            <>
              <span className="big-ov-icon">
                <Flower2 size={32} />
              </span>
              <p>{t("Estimated ovulation", "ಅಂದಾಜು ಅಂಡೋತ್ಪತ್ತಿ")}</p>
              <h2>
                {fmt(e.ovulation, lang, { day: "numeric", month: "long" })}
              </h2>
              <span className="tag">
                {t("Cycle day", "ಚಕ್ರದ ದಿನ")} {e.ovDay}
              </span>
              <div className="detail-rows">
                <div>
                  <span>
                    <Leaf size={15} />
                    {t("Fertile window", "ಫಲವತ್ತತೆಯ ಅವಧಿ")}
                  </span>
                  <b>
                    {fmt(e.fertileStart, lang)} – {fmt(e.fertileEnd, lang)}
                  </b>
                </div>
                <div>
                  <span>
                    <Droplets size={15} />
                    {t("Next expected period", "ಮುಂದಿನ ಅಂದಾಜು ಮುಟ್ಟು")}
                  </span>
                  <b>{fmt(e.next, lang)}</b>
                </div>
                <div>
                  <span>
                    <Clock3 size={15} />
                    {t("Time until next period", "ಮುಂದಿನ ಮುಟ್ಟಿನವರೆಗಿನ ಸಮಯ")}
                  </span>
                  <b>
                    {e.remaining < 0
                      ? t("Estimate has passed", "ಅಂದಾಜು ದಿನ ದಾಟಿದೆ")
                      : e.remaining === 0
                        ? t("Estimated today", "ಇಂದು ಅಂದಾಜು")
                        : `${e.remaining} ${t("days", "ದಿನಗಳು")}`}
                  </b>
                </div>
              </div>
            </>
          ) : (
            <Empty
              icon={Flower2}
              title={t("A little context first", "ಮೊದಲು ಕೆಲವು ವಿವರಗಳು")}
            >
              {t(
                "Choose your last period date and a valid cycle length. Your estimates update as you type.",
                "ಕೊನೆಯ ಮುಟ್ಟಿನ ದಿನಾಂಕ ಮತ್ತು ಸರಿಯಾದ ಚಕ್ರದ ಉದ್ದ ನಮೂದಿಸಿ. ಅಂದಾಜುಗಳು ತಕ್ಷಣ ನವೀಕರಣಗೊಳ್ಳುತ್ತವೆ.",
              )}
            </Empty>
          )}
        </div>
      </div>
      {(varying || (e && (n < 24 || n > 38))) && (
        <Notice tone="warm">
          {t(
            "Your entered lengths vary or fall outside a common adult range. Calendar estimates may be especially unreliable. Consider discussing changes with a clinician.",
            "ಚಕ್ರದ ಉದ್ದ ವ್ಯತ್ಯಾಸ ಹೊಂದಿದೆ. ಕ್ಯಾಲೆಂಡರ್ ಅಂದಾಜು ಕಡಿಮೆ ವಿಶ್ವಾಸಾರ್ಹವಾಗಬಹುದು. ಬದಲಾವಣೆಗಳ ಬಗ್ಗೆ ವೈದ್ಯರನ್ನು ಸಂಪರ್ಕಿಸಿ.",
          )}
        </Notice>
      )}
      <div className="panel top-gap">
        <div className="panel-heading">
          <NotebookPen size={18} />
          <h2>{t("The calculation, step by step", "ಹಂತ ಹಂತದ ಲೆಕ್ಕಾಚಾರ")}</h2>
        </div>
        <div className="steps-grid">
          {[
            [
              t("Start with your cycle", "ಚಕ್ರದ ಉದ್ದ"),
              e
                ? `${n} ${t("days", "ದಿನಗಳು")}`
                : t("30-day example", "30 ದಿನಗಳ ಉದಾಹರಣೆ"),
              t(
                "Count the days between consecutive period starts.",
                "ಎರಡು ಮುಟ್ಟಿನ ಆರಂಭಗಳ ನಡುವಿನ ದಿನಗಳನ್ನು ಎಣಿಸಿ.",
              ),
            ],
            [
              t("Estimate the cycle day", "ಚಕ್ರದ ದಿನ ಅಂದಾಜಿಸಿ"),
              `${e ? n : 30} − ${e ? luteal : 14} = ${e ? e.ovDay : 16}`,
              t(
                "Subtract the assumed luteal phase from cycle length.",
                "ಚಕ್ರದ ಉದ್ದದಿಂದ ಲೂಟಿಯಲ್ ಹಂತವನ್ನು ಕಳೆಯಿರಿ.",
              ),
            ],
            [
              t("Find the calendar date", "ದಿನಾಂಕ ಕಂಡುಹಿಡಿಯಿರಿ"),
              e
                ? fmt(e.ovulation, lang)
                : t("Start + 15 days", "ಆರಂಭ + 15 ದಿನ"),
              t(
                "Add the estimated cycle day minus one to your start date.",
                "ಆರಂಭದ ದಿನಕ್ಕೆ ಅಂದಾಜು ಚಕ್ರದ ದಿನದಿಂದ ಒಂದು ಕಳೆದು ಸೇರಿಸಿ.",
              ),
            ],
          ].map(([s, v, p], i) => (
            <div key={s}>
              <small>
                0{i + 1} / {s}
              </small>
              <strong>{v}</strong>
              <p>{p}</p>
            </div>
          ))}
        </div>
      </div>
      <Notice>{t(...(healthNote as [string, string]))}</Notice>
      {data.calculations.length > 0 && (
        <div className="panel top-gap">
          <h2>{t("Calculation history", "ಲೆಕ್ಕಾಚಾರದ ಇತಿಹಾಸ")}</h2>
          <div className="record-list">
            {data.calculations.map((c) => (
              <button
                className="record-button"
                key={c.id}
                onClick={() => {
                  ss(c.start);
                  sl(String(c.length));
                  sL(String(c.luteal));
                  sm("manual");
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
              >
                <span>
                  <b>
                    {fmt(c.start, lang, {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}{" "}
                    · {c.length} {t("day cycle", "ದಿನಗಳ ಚಕ್ರ")}
                  </b>
                  <small>
                    {t("Estimated ovulation", "ಅಂದಾಜು ಅಂಡೋತ್ಪತ್ತಿ")}:{" "}
                    {fmt(estimate(c.start, c.length, c.luteal).ovulation, lang)}
                  </small>
                </span>
                <ArrowRight size={15} />
              </button>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
