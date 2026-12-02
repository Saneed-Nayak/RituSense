import {
  ArrowRight,
  ChartNoAxesCombined,
  Download,
  FileText,
  Fingerprint,
  Leaf,
  LoaderCircle,
  NotebookPen,
} from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Empty, Notice, PageTitle } from "../components/UI";
import {
  cycleInfo,
  dayKey,
  daysBetween,
  fmt,
  intervals,
  mean,
  moodNames,
  sortedPeriods,
  symptomNames,
  translateValue,
} from "../lib/model";
import { useApp } from "../lib/store";
const colors = [
  "#8b7095",
  "#cf9baf",
  "#95b3a1",
  "#cfb390",
  "#b7a0ca",
  "#acbcc1",
];
function metric(n: number, unit: string) {
  return n ? `${Math.round(n * 10) / 10} ${unit}` : "—";
}
function Patterns() {
  const { data, t, lang } = useApp();
  const cycles = intervals(data.periods);
  const ps = sortedPeriods(data.periods);
  const [selected, ss] = useState(0);
  const last = cycles.slice(-6);
  const shown = Math.min(selected, last.length - 1);
  const selectedCycle = last[shown];
  const idx = cycles.length - last.length + shown;
  return (
    <div className="panel fingerprint-panel">
      <div className="panel-eyebrow">
        <Fingerprint size={15} />
        {t("YOUR SIGNATURE VISUAL", "ನಿಮ್ಮ ವಿಶಿಷ್ಟ ದೃಶ್ಯ")}
      </div>
      <h2>{t("Cycle Pattern Fingerprint", "ಚಕ್ರ ಮಾದರಿಯ ಬೆರಳಚ್ಚು")}</h2>
      <p>
        {t(
          "One contour for each completed cycle. Shape reflects length, daily check-ins, and recorded symptoms—not a medical score.",
          "ಪ್ರತಿ ಪೂರ್ಣ ಚಕ್ರಕ್ಕೆ ಒಂದು ರೇಖೆ. ಆಕಾರವು ಉದ್ದ, ದಿನದ ದಾಖಲೆ ಮತ್ತು ಲಕ್ಷಣಗಳನ್ನು ತೋರಿಸುತ್ತದೆ; ಇದು ವೈದ್ಯಕೀಯ ಅಂಕವಲ್ಲ.",
        )}
      </p>
      {!last.length ? (
        <Empty
          icon={Fingerprint}
          title={t("A pattern takes time", "ಮಾದರಿ ರೂಪುಗೊಳ್ಳಲು ಸಮಯ ಬೇಕು")}
        >
          {t(
            "Log two period start dates to create your first contour.",
            "ಮೊದಲ ರೇಖೆಗಾಗಿ ಎರಡು ಮುಟ್ಟಿನ ಆರಂಭದ ದಿನಾಂಕ ದಾಖಲಿಸಿ.",
          )}
        </Empty>
      ) : (
        <div className="fingerprint-content">
          <svg
            viewBox="0 0 280 210"
            role="img"
            aria-label="Fingerprint visualization of your recorded cycles"
          >
            {last.map((c, i) => {
              const start = ps[cycles.length - last.length + i].start;
              const entries = data.diary.filter(
                (e) => e.date >= start && e.date < c.date,
              );
              const vals = Array.from({ length: 12 }, (_, n) => {
                const segment = entries.filter(
                  (d) =>
                    Math.floor((daysBetween(start, d.date) / c.length) * 12) ===
                    n,
                );
                return (
                  segment.length +
                  segment.reduce((s, e) => s + e.symptoms.length, 0)
                );
              });
              const points = Array.from({ length: 241 }, (_, n) => {
                const a = (n / 240) * Math.PI * 2;
                const f = (n / 240) * 12;
                const k = Math.floor(f) % 12;
                const blend = (1 - Math.cos((f - Math.floor(f)) * Math.PI)) / 2;
                const amp = vals[k] * (1 - blend) + vals[(k + 1) % 12] * blend;
                const r =
                  35 +
                  i * 7 +
                  Math.min(c.length, 70) * 0.35 +
                  Math.min(amp, 8) * 2.5;
                // A fixed organic silhouette gives every real cycle its own contour.
                // Only recorded length and diary observations change its scale and relief.
                const x = Math.cos(a) * r * (1.18 + 0.16 * Math.sin(a));
                const y = Math.sin(a) * r * (0.96 - 0.12 * Math.cos(a));
                return `${140 + x * 0.94 + y * 0.342},${105 - x * 0.342 + y * 0.94}`;
              });
              return (
                <path
                  key={c.date}
                  d={"M" + points.join(" L") + "Z"}
                  fill="none"
                  stroke={colors[i]}
                  strokeWidth={i === shown ? 3.5 : 1.7}
                  opacity={i === shown ? 1 : 0.6}
                />
              );
            })}
            <text
              x="140"
              y="102"
              textAnchor="middle"
              fill="currentColor"
              fontSize="23"
              fontFamily="Playfair Display"
            >
              {selectedCycle.length}
            </text>
            <text
              x="140"
              y="121"
              textAnchor="middle"
              fill="currentColor"
              fontSize="10"
            >
              {t("RECORDED DAYS", "ದಾಖಲಿತ ದಿನಗಳು")}
            </text>
          </svg>
          <div>
            <b>{t("Explore a recorded cycle", "ದಾಖಲಿತ ಚಕ್ರ ಆಯ್ಕೆಮಾಡಿ")}</b>
            <div className="choice-wrap">
              {last.map((c, i) => (
                <button
                  className={"choice " + (i === shown ? "selected" : "")}
                  key={c.date}
                  onClick={() => ss(i)}
                >
                  {fmt(c.date, lang)}
                </button>
              ))}
            </div>
            <p>
              {fmt(ps[idx].start, lang)} → {fmt(selectedCycle.date, lang)} ·{" "}
              {
                data.diary.filter(
                  (d) => d.date >= ps[idx].start && d.date < selectedCycle.date,
                ).length
              }{" "}
              {t("check-ins", "ದಿನದ ದಾಖಲೆಗಳು")}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
export function Insights() {
  const { data, t, lang } = useApp();
  const cycles = intervals(data.periods);
  const durations = data.periods
    .filter((p) => p.end)
    .map((p) => daysBetween(p.start, p.end) + 1);
  const chart = cycles
    .slice(-12)
    .map((c) => ({ name: fmt(c.date, lang), days: c.length }));
  const symptoms = symptomNames
    .map(([en, kn]) => ({
      name: t(en, kn),
      count: data.diary.filter((e) => e.symptoms.includes(en)).length,
    }))
    .filter((s) => s.count > 0);
  const moods = moodNames
    .map(([en, kn]) => ({
      name: t(en, kn),
      count: data.diary.filter((e) => e.mood === en).length,
    }))
    .filter((s) => s.count);
  const d = t("days", "ದಿನ");
  const variation =
    cycles.length > 1
      ? Math.max(...cycles.map((c) => c.length)) -
        Math.min(...cycles.map((c) => c.length))
      : null;
  return (
    <>
      <PageTitle
        kicker={t("CYCLE INTELLIGENCE", "ಚಕ್ರದ ಅರಿವು")}
        title={t("Your Cycle Insights", "ನಿಮ್ಮ ಚಕ್ರದ ಒಳನೋಟಗಳು")}
        subtitle={t(
          "A picture of your patterns, built only from what you record.",
          "ನೀವು ದಾಖಲಿಸಿದ ಮಾಹಿತಿಯಿಂದ ಮಾತ್ರ ನಿಮ್ಮ ಮಾದರಿಗಳ ನೋಟ.",
        )}
      />
      <div className="stat-grid no-top">
        {[
          [
            t("Average cycle length", "ಸರಾಸರಿ ಚಕ್ರದ ಉದ್ದ"),
            metric(mean(cycles.map((c) => c.length)), d),
            `${cycles.length} ${t("completed intervals", "ಪೂರ್ಣ ಚಕ್ರಗಳು")}`,
          ],
          [
            t("Average period duration", "ಸರಾಸರಿ ಮುಟ್ಟಿನ ಅವಧಿ"),
            metric(mean(durations), d),
            `${durations.length} ${t("completed periods", "ಅಂತ್ಯ ದಾಖಲಿಸಿದ ಮುಟ್ಟುಗಳು")}`,
          ],
          [
            t("Cycle variation", "ಚಕ್ರದ ವ್ಯತ್ಯಾಸ"),
            variation !== null
              ? `${variation} ${variation === 1 ? t("day", "ದಿನ") : d}`
              : "—",
            t(
              "Longest minus shortest recorded cycle",
              "ದಾಖಲಿತ ಅತಿ ಉದ್ದ ಮತ್ತು ಚಿಕ್ಕ ಚಕ್ರದ ವ್ಯತ್ಯಾಸ",
            ),
          ],
        ].map(([a, b, c]) => (
          <div className="stat-card" key={a}>
            <small>{a}</small>
            <strong>{b}</strong>
            <p>{c}</p>
          </div>
        ))}
      </div>
      <Patterns />
      <div className="panel top-gap">
        <div className="section-title-row">
          <h2>{t("Cycle length over time", "ಕಾಲಕ್ರಮದಲ್ಲಿ ಚಕ್ರದ ಉದ್ದ")}</h2>
          <span className="tag">{t("Recorded data", "ದಾಖಲಿತ ಮಾಹಿತಿ")}</span>
        </div>
        {chart.length ? (
          <div className="chart-box">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart
                data={chart}
                margin={{ top: 15, right: 20, bottom: 10, left: -15 }}
              >
                <CartesianGrid
                  vertical={false}
                  strokeDasharray="3 5"
                  stroke="#e7dfe6"
                />
                <XAxis dataKey="name" tickLine={false} axisLine={false} />
                <YAxis
                  allowDecimals={false}
                  tickLine={false}
                  axisLine={false}
                />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="days"
                  name={t("Cycle length (days)", "ಚಕ್ರದ ಉದ್ದ (ದಿನ)")}
                  stroke="#805b89"
                  strokeWidth={3}
                  dot={{ fill: "#805b89", r: 5 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        ) : (
          <Empty
            icon={ChartNoAxesCombined}
            title={t(
              "Your chart will grow with you.",
              "ದಾಖಲೆಗಳೊಂದಿಗೆ ಚಾರ್ಟ್ ಬೆಳೆಯುತ್ತದೆ.",
            )}
            action={
              <Link className="text-link" to="/app/calendar">
                {t("Open calendar", "ಕ್ಯಾಲೆಂಡರ್ ತೆರೆಯಿರಿ")}
                <ArrowRight size={14} />
              </Link>
            }
          >
            {t(
              "Add at least two period starts to see a recorded cycle length.",
              "ಚಕ್ರದ ಉದ್ದ ನೋಡಲು ಕನಿಷ್ಠ ಎರಡು ಆರಂಭದ ದಿನಾಂಕ ಸೇರಿಸಿ.",
            )}
          </Empty>
        )}
      </div>
      <div className="two-col top-gap">
        <div className="panel">
          <h2>{t("Symptom frequency", "ಲಕ್ಷಣಗಳ ಆವರ್ತನ")}</h2>
          <p className="muted">
            {t(
              "Number of diary days with each symptom.",
              "ಪ್ರತಿ ಲಕ್ಷಣ ದಾಖಲಿಸಿದ ದಿನಗಳ ಸಂಖ್ಯೆ.",
            )}
          </p>
          {symptoms.length ? (
            <div className="chart-box">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={symptoms}
                  layout="vertical"
                  margin={{ left: 0, right: 20 }}
                >
                  <XAxis type="number" allowDecimals={false} />
                  <YAxis
                    type="category"
                    width={100}
                    dataKey="name"
                    tick={{ fontSize: 11 }}
                  />
                  <Tooltip />
                  <Bar
                    dataKey="count"
                    name={t("Recorded days", "ದಾಖಲಿತ ದಿನಗಳು")}
                    radius={[0, 5, 5, 0]}
                  >
                    {symptoms.map((s, i) => (
                      <Cell key={s.name} fill={colors[i % colors.length]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <Empty
              icon={NotebookPen}
              title={t("No symptoms recorded yet", "ಇನ್ನೂ ಲಕ್ಷಣಗಳಿಲ್ಲ")}
            >
              {t(
                "Your diary entries will build this chart.",
                "ದಿನಚರಿಯ ದಾಖಲೆಗಳು ಈ ಚಾರ್ಟ್ ನಿರ್ಮಿಸುತ್ತವೆ.",
              )}
            </Empty>
          )}
        </div>
        <div className="panel">
          <h2>{t("Mood patterns", "ಮನಸ್ಥಿತಿಯ ಮಾದರಿಗಳು")}</h2>
          <p className="muted">
            {t(
              "A summary of your recorded moods, without assumptions.",
              "ನಿಮ್ಮ ದಾಖಲಿತ ಮನಸ್ಥಿತಿಗಳ ಸಾರಾಂಶ.",
            )}
          </p>
          {moods.length ? (
            <div className="mood-bars">
              {moods.map((m, i) => (
                <div key={m.name}>
                  <div>
                    <b>{m.name}</b>
                    <span>
                      {m.count} {t("days", "ದಿನ")}
                    </span>
                  </div>
                  <div className="bar-track">
                    <i
                      style={{
                        width: `${(m.count / Math.max(...moods.map((x) => x.count))) * 100}%`,
                        background: colors[i],
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <Empty
              icon={Leaf}
              title={t("A space for your moods", "ಮನಸ್ಥಿತಿಗೆ ಒಂದು ಸ್ಥಳ")}
            >
              {t(
                "Choose a mood in a daily check-in to begin.",
                "ದಿನದ ದಾಖಲೆಯಲ್ಲಿ ಮನಸ್ಥಿತಿ ಆಯ್ಕೆಮಾಡಿ.",
              )}
            </Empty>
          )}
        </div>
      </div>
      <Notice>
        {t(
          "These are descriptive records, not predictions or diagnoses. Missing entries mean no data, not an absence of symptoms.",
          "ಇವು ದಾಖಲಿತ ವಿವರಣೆಗಳು, ರೋಗನಿರ್ಣಯ ಅಥವಾ ಭವಿಷ್ಯವಾಣಿಗಳಲ್ಲ. ದಾಖಲೆ ಇಲ್ಲದಿರುವುದು ಲಕ್ಷಣವಿಲ್ಲ ಎಂದಲ್ಲ.",
        )}
      </Notice>
    </>
  );
}
export function Reports() {
  const { data, t, lang, toast } = useApp();
  const [month, sm] = useState(dayKey().slice(0, 7));
  const [busy, sb] = useState(false);
  const periods = sortedPeriods(data.periods).filter(
    (p) => p.start.slice(0, 7) === month,
  );
  const entries = data.diary
    .filter((d) => d.date.startsWith(month))
    .sort((a, b) => a.date.localeCompare(b.date));
  const cycles = intervals(data.periods).filter((c) =>
    c.date.startsWith(month),
  );
  const info = cycleInfo(data);
  const dur = periods
    .filter((p) => p.end)
    .map((p) => daysBetween(p.start, p.end) + 1);
  const prevDate = new Date(`${month}-15T12:00:00`);
  prevDate.setMonth(prevDate.getMonth() - 1);
  const prevMonth = dayKey(prevDate).slice(0, 7);
  const prevCycles = intervals(data.periods).filter((c) =>
    c.date.startsWith(prevMonth),
  );
  const comparison =
    cycles.length && prevCycles.length
      ? mean(cycles.map((x) => x.length)) -
        mean(prevCycles.map((x) => x.length))
      : null;
  async function pdf() {
    sb(true);
    try {
      const { createMonthlyReport } = await import("../lib/monthlyReport");
      const doc = createMonthlyReport({
        month, periods, entries, cycles, prevMonth, prevCycles, info, dur,
        comparison, calendarPeriods: data.periods,
      });
      doc.save(`RituSense-${month}-report.pdf`);
      toast(t("Your private PDF is ready.", "ನಿಮ್ಮ ಖಾಸಗಿ PDF ಸಿದ್ಧವಾಗಿದೆ."));
    } catch {
      toast(
        t(
          "The PDF could not be generated. Please try again.",
          "PDF ರಚಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
        ),
      );
    } finally {
      sb(false);
    }
  }
  return (
    <>
      <PageTitle
        kicker={t("YOUR PRIVATE RECORD", "ನಿಮ್ಮ ಖಾಸಗಿ ದಾಖಲೆ")}
        title={t("Wellness Reports", "ಸ್ವಾಸ್ಥ್ಯ ವರದಿಗಳು")}
        subtitle={t(
          "A clear monthly summary to keep, reflect on, or share with your clinician.",
          "ಉಳಿಸಲು ಅಥವಾ ವೈದ್ಯರೊಂದಿಗೆ ಹಂಚಿಕೊಳ್ಳಲು ಮಾಸಿಕ ಸಾರಾಂಶ.",
        )}
      />
      <div className="panel report-toolbar">
        <label>
          {t("Report month", "ವರದಿಯ ತಿಂಗಳು")}
          <input
            type="month"
            value={month}
            max={dayKey().slice(0, 7)}
            onChange={(e) => e.target.value && sm(e.target.value)}
          />
        </label>
        <button className="btn btn-primary" onClick={pdf} disabled={busy}>
          {busy ? (
            <LoaderCircle className="spin" size={16} />
          ) : (
            <Download size={16} />
          )}{" "}
          {t("Download PDF", "PDF ಡೌನ್‌ಲೋಡ್")} <small>(EN)</small>
        </button>
      </div>
      <div className="report-paper">
        <div className="panel-eyebrow">
          <FileText size={15} /> RITUSENSE /{" "}
          {t("MONTHLY SUMMARY", "ಮಾಸಿಕ ಸಾರಾಂಶ")}
        </div>
        <h2>{fmt(month + "-01", lang, { month: "long", year: "numeric" })}</h2>
        <p>
          {t("Recorded information", "ದಾಖಲಿತ ಮಾಹಿತಿ")} ·{" "}
          {t("Prepared on this device", "ಈ ಸಾಧನದಲ್ಲಿ ಸಿದ್ಧಪಡಿಸಲಾಗಿದೆ")}
        </p>
        <div className="report-metrics">
          <div>
            <strong>{periods.length}</strong>
            <small>{t("Period starts", "ಮುಟ್ಟಿನ ಆರಂಭಗಳು")}</small>
          </div>
          <div>
            <strong>{entries.length}</strong>
            <small>{t("Daily check-ins", "ದಿನದ ದಾಖಲೆಗಳು")}</small>
          </div>
          <div>
            <strong>
              {metric(mean(cycles.map((c) => c.length)), t("days", "ದಿನ"))}
            </strong>
            <small>{t("Average cycle length", "ಸರಾಸರಿ ಚಕ್ರದ ಉದ್ದ")}</small>
          </div>
        </div>
        <h3>{t("Period history", "ಮುಟ್ಟಿನ ಇತಿಹಾಸ")}</h3>
        {periods.length ? (
          <div className="record-list">
            {periods.map((p) => (
              <div key={p.id}>
                <b>{fmt(p.start, lang)}</b>
                <span>
                  {p.end
                    ? fmt(p.end, lang)
                    : t("End not recorded", "ಅಂತ್ಯ ದಾಖಲಿಸಿಲ್ಲ")}
                </span>
              </div>
            ))}
          </div>
        ) : (
          <p className="muted">
            {t(
              "No period starts recorded in this month.",
              "ಈ ತಿಂಗಳಲ್ಲಿ ಮುಟ್ಟಿನ ಆರಂಭ ದಾಖಲಾಗಿಲ್ಲ.",
            )}
          </p>
        )}
        <h3>{t("Diary summary", "ದಿನಚರಿ ಸಾರಾಂಶ")}</h3>
        {entries.length ? (
          <div className="record-list">
            {entries.map((e) => (
              <div key={e.date}>
                <span>
                  <b>{fmt(e.date, lang)}</b>
                  <small>
                    {translateValue(e.mood, moodNames, lang) ||
                      t("Mood not recorded", "ಮನಸ್ಥಿತಿ ದಾಖಲಿಸಿಲ್ಲ")}
                  </small>
                </span>
                <span>
                  {e.symptoms
                    .map((x) => translateValue(x, symptomNames, lang))
                    .join(", ") || "—"}
                </span>
              </div>
            ))}
          </div>
        ) : (
          <p className="muted">
            {t(
              "No check-ins recorded in this month.",
              "ಈ ತಿಂಗಳಲ್ಲಿ ದಿನದ ದಾಖಲೆಗಳಿಲ್ಲ.",
            )}
          </p>
        )}
        <h3>{t("Monthly comparison", "ಮಾಸಿಕ ಹೋಲಿಕೆ")}</h3>
        <p>
          {comparison === null
            ? t(
                "Record a completed cycle in both this month and the previous month to compare averages.",
                "ಸರಾಸರಿಗಳನ್ನು ಹೋಲಿಸಲು ಈ ತಿಂಗಳು ಮತ್ತು ಹಿಂದಿನ ತಿಂಗಳಲ್ಲಿ ಪೂರ್ಣ ಚಕ್ರ ಬೇಕು.",
              )
            : `${comparison > 0 ? "+" : ""}${comparison.toFixed(1)} ${t("days compared with the previous month.", "ದಿನಗಳು ಹಿಂದಿನ ತಿಂಗಳಿಗೆ ಹೋಲಿಸಿದರೆ.")}`}
        </p>
        <Notice>
          {t(
            "Only recorded entries appear in your summary. Any calendar estimates in the PDF are listed separately. Personal notes are not included in the PDF.",
            "ವರದಿಯಲ್ಲಿ ದಾಖಲಿತ ಮಾಹಿತಿ ಮಾತ್ರ. PDFನಲ್ಲಿ ಅಂದಾಜುಗಳನ್ನು ಪ್ರತ್ಯೇಕವಾಗಿ ತೋರಿಸಲಾಗುತ್ತದೆ. ವೈಯಕ್ತಿಕ ಟಿಪ್ಪಣಿಗಳನ್ನು ಸೇರಿಸುವುದಿಲ್ಲ.",
          )}
        </Notice>
      </div>
    </>
  );
}
