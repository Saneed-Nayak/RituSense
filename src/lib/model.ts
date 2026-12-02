export type Lang = "en" | "kn";
export type Period = { id: string; start: string; end: string };
export type Entry = {
  date: string;
  mood: string;
  symptoms: string[];
  sleep: string;
  energy: string;
  water: string;
  exercise: string;
  notes: string;
};
export type Calc = {
  id: string;
  start: string;
  length: number;
  luteal: number;
  created: string;
};
export type Profile = {
  name: string;
  birth: string;
  email: string;
  cycle: number;
  duration: number;
  mode: string;
  reminders: boolean;
  lock: boolean;
};
export type Journal = {
  profile: Profile;
  periods: Period[];
  diary: Entry[];
  calculations: Calc[];
};
export const modes = [
  ["General cycle awareness", "ಸಾಮಾನ್ಯ ಚಕ್ರ ಅರಿವು"],
  ["Period wellness", "ಮುಟ್ಟಿನ ಸ್ವಾಸ್ಥ್ಯ"],
  ["Trying-to-conceive education", "ಗರ್ಭಧಾರಣೆಯ ಅರಿವು"],
  ["Personal wellness tracking", "ವೈಯಕ್ತಿಕ ಸ್ವಾಸ್ಥ್ಯ ದಾಖಲೆ"],
];
export const symptomNames = [
  ["Cramps", "ಸೆಳೆತ"],
  ["Headache", "ತಲೆನೋವು"],
  ["Bloating", "ಹೊಟ್ಟೆ ಉಬ್ಬರ"],
  ["Back pain", "ಬೆನ್ನು ನೋವು"],
  ["Acne", "ಮೊಡವೆ"],
  ["Breast tenderness", "ಸ್ತನದ ನೋವು"],
];
export const moodNames = [
  ["Calm", "ಶಾಂತ"],
  ["Happy", "ಸಂತೋಷ"],
  ["Low", "ಬೇಸರ"],
  ["Anxious", "ಆತಂಕ"],
  ["Irritable", "ಕಿರಿಕಿರಿ"],
];
export const blankJournal = (): Journal => ({
  profile: {
    name: "",
    birth: "",
    email: "",
    cycle: 28,
    duration: 5,
    mode: modes[0][0],
    reminders: false,
    lock: false,
  },
  periods: [],
  diary: [],
  calculations: [],
});
export const dayKey = (d = new Date()) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
export const readDay = (s: string) => new Date(`${s}T12:00:00`);
export const plusDays = (s: string, n: number) => {
  const d = readDay(s);
  d.setDate(d.getDate() + n);
  return dayKey(d);
};
export const daysBetween = (a: string, b: string) =>
  Math.round(
    (Date.parse(b + "T12:00:00Z") - Date.parse(a + "T12:00:00Z")) / 86400000,
  );
export const fmt = (
  s: string,
  lang: Lang = "en",
  options: Intl.DateTimeFormatOptions = { day: "numeric", month: "short" },
) =>
  s
    ? readDay(s).toLocaleDateString(lang === "kn" ? "kn-IN" : "en-GB", options)
    : "—";
export const sortedPeriods = (p: Period[]) =>
  [...p].sort((a, b) => a.start.localeCompare(b.start));
export function intervals(p: Period[]) {
  const sorted = sortedPeriods(p);
  return sorted.slice(1).map((r, i) => ({
    date: r.start,
    length: daysBetween(sorted[i].start, r.start),
  }));
}
export const mean = (n: number[]) =>
  n.length ? n.reduce((a, b) => a + b, 0) / n.length : 0;
export function estimate(start: string, length: number, luteal = 14) {
  const ovDay = length - luteal;
  const ovulation = plusDays(start, ovDay - 1);
  return {
    ovDay,
    ovulation,
    fertileStart: plusDays(ovulation, -5),
    fertileEnd: ovulation,
    next: plusDays(start, length),
    cycleDay: daysBetween(start, dayKey()) + 1,
    remaining: daysBetween(dayKey(), plusDays(start, length)),
  };
}
export function cycleInfo(data: Journal) {
  const last = sortedPeriods(data.periods).at(-1);
  if (!last) return null;
  const history = intervals(data.periods);
  const length = history.length
    ? Math.round(mean(history.slice(-6).map((x) => x.length)))
    : data.profile.cycle;
  if (length < 15 || length > 90) return null;
  return { ...estimate(last.start, length), length, start: last.start };
}
export function periodError(
  periods: Period[],
  start: string,
  end: string,
  id = "",
) {
  if (!start || start > dayKey())
    return "Choose a period start date on or before today.";
  if (end && (end < start || end > dayKey()))
    return "The end date must be between the start date and today.";
  if (
    periods.some(
      (p) =>
        p.id !== id && p.start <= (end || start) && (p.end || p.start) >= start,
    )
  )
    return "This entry overlaps a recorded period. Edit the existing entry instead.";
  return "";
}
export const emptyEntry = (date = dayKey()): Entry => ({
  date,
  mood: "",
  symptoms: [],
  sleep: "",
  energy: "",
  water: "",
  exercise: "",
  notes: "",
});
export const translateValue = (value: string, values: string[][], lang: Lang) =>
  values.find((v) => v[0] === value)?.[lang === "en" ? 0 : 1] || value;
export function downloadFile(
  data: string,
  name: string,
  type = "application/json",
) {
  const url = URL.createObjectURL(new Blob([data], { type }));
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}
export const newId = () => crypto.randomUUID();
export const healthNote = [
  "Calendar estimates cannot confirm ovulation or guarantee fertile days. Do not use them as contraception.",
  "ಕ್ಯಾಲೆಂಡರ್ ಅಂದಾಜುಗಳು ಅಂಡೋತ್ಪತ್ತಿಯನ್ನು ಖಚಿತಪಡಿಸುವುದಿಲ್ಲ. ಇವುಗಳನ್ನು ಗರ್ಭನಿರೋಧಕವಾಗಿ ಬಳಸಬೇಡಿ.",
];
