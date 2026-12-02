import {
  ArrowRight,
  Check,
  ChevronDown,
  Globe2,
  Info,
  Leaf,
  LoaderCircle,
  X,
} from "lucide-react";
import type { ReactNode } from "react";
import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { useApp } from "../lib/store";
export function Flower({ size = 36 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
    >
      {[0, 60, 120, 180, 240, 300].map((r, i) => (
        <g key={r} transform={`rotate(${r} 24 24)`}>
          <path
            d="M24 25C11 19 16 6 24 3C32 9 34 19 24 25Z"
            fill={
              [
                "#805784",
                "#9c749b",
                "#ba8fa9",
                "#b28aa7",
                "#916c91",
                "#6f4b77",
              ][i]
            }
          />
          <path
            d="M24 24L24 9"
            stroke="#fff9f5"
            strokeWidth="1.1"
            opacity=".72"
          />
        </g>
      ))}
      <circle cx="24" cy="24" r="3" fill="#fff9f5" />
    </svg>
  );
}
export function Brand({ small = false }: { small?: boolean }) {
  return (
    <Link
      to="/"
      className={"brand " + (small ? "small" : "")}
      aria-label="RituSense home"
    >
      <Flower size={small ? 31 : 40} />
      <span>RituSense</span>
    </Link>
  );
}
export function LanguageMenu() {
  const { lang, setLang } = useApp();
  return (
    <label className="language-menu">
      <Globe2 size={16} />
      <span className="language-short" aria-hidden="true">
        {lang === "en" ? "EN" : "ಕ"}
      </span>
      <select
        aria-label="Language"
        value={lang}
        onChange={(e) => setLang(e.target.value as "en" | "kn")}
      >
        <option value="en">English</option>
        <option value="kn">ಕನ್ನಡ</option>
      </select>
      <ChevronDown size={12} />
    </label>
  );
}
export function Eyebrow({
  children,
  leaf = false,
}: {
  children: ReactNode;
  leaf?: boolean;
}) {
  return (
    <div className={"eyebrow " + (leaf ? "eyebrow-pill" : "")}>
      {leaf && <Leaf size={13} />} {children}
    </div>
  );
}
export function ButtonLink({
  to,
  children,
  secondary = false,
}: {
  to: string;
  children: ReactNode;
  secondary?: boolean;
}) {
  return (
    <Link
      className={"btn " + (secondary ? "btn-secondary" : "btn-primary")}
      to={to}
    >
      {children}
      <ArrowRight size={16} />
    </Link>
  );
}
export function Notice({
  children,
  tone = "soft",
}: {
  children: ReactNode;
  tone?: string;
}) {
  return (
    <div className={"notice " + tone}>
      <Info size={16} />
      <span>{children}</span>
    </div>
  );
}
export function Loading() {
  return (
    <div className="loading">
      <LoaderCircle className="spin" size={25} />
      <span>Opening RituSense…</span>
    </div>
  );
}
export function Empty({
  icon: Icon = Leaf,
  title,
  children,
  action,
}: {
  icon?: typeof Leaf;
  title: string;
  children?: ReactNode;
  action?: ReactNode;
}) {
  return (
    <div className="empty">
      <span className="icon-tile lavender">
        <Icon size={26} strokeWidth={1.4} />
      </span>
      <h3>{title}</h3>
      <p>{children}</p>
      {action}
    </div>
  );
}
export function PageTitle({
  kicker,
  title,
  subtitle,
  action,
}: {
  kicker: string;
  title: string;
  subtitle?: string;
  action?: ReactNode;
}) {
  return (
    <div className="page-title">
      <div>
        <Eyebrow>{kicker}</Eyebrow>
        <h1>{title}</h1>
        {subtitle && <p>{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}
export function Modal({
  title,
  onClose,
  children,
}: {
  title: string;
  onClose: () => void;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const close = useRef(onClose);
  useEffect(() => {
    close.current = onClose;
  }, [onClose]);
  useEffect(() => {
    const before = document.activeElement as HTMLElement;
    const old = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    ref.current
      ?.querySelector<HTMLElement>("button,input,select,textarea")
      ?.focus();
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") close.current();
      if (e.key === "Tab") {
        const els = ref.current?.querySelectorAll<HTMLElement>(
          'button:not(:disabled),a[href],input,select,textarea,[tabindex="0"]',
        );
        if (!els?.length) return;
        const first = els[0],
          last = els[els.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", handler);
    return () => {
      document.body.style.overflow = old;
      document.removeEventListener("keydown", handler);
      before?.focus();
    };
  }, []);
  return (
    <div
      className="modal-overlay"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-label={title}
        ref={ref}
      >
        <div className="modal-head">
          <h2>{title}</h2>
          <button
            className="icon-button"
            onClick={onClose}
            aria-label="Close dialog"
          >
            <X size={19} />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}
export function Ring({
  day = 12,
  total = 30,
  label = "Follicular phase",
  preview = false,
}: {
  day?: number;
  total?: number;
  label?: string;
  preview?: boolean;
}) {
  const { t } = useApp();
  const n = Math.min(Math.max(total, 15), 90);
  const ang = (i: number) => (((i / n) * 360 - 90) * Math.PI) / 180;
  const pos = (i: number, r: number) => [
    90 + Math.cos(ang(i)) * r,
    90 + Math.sin(ang(i)) * r,
  ];
  const dot = pos(Math.min(day - 1, n - 1) + 0.5, 74);
  return (
    <div className="cycle-ring">
      <svg
        viewBox="0 0 180 180"
        role="img"
        aria-label={`${preview ? "Illustrative cycle" : "Estimated cycle"}: day ${day} of ${total}`}
      >
        <circle
          cx="90"
          cy="90"
          r="62"
          fill="none"
          stroke="#d9d3d6"
          strokeWidth="1"
          strokeDasharray="1 5"
        />
        {Array.from({ length: n }, (_, i) => {
          const a = pos(i + 0.09, 74),
            b = pos(i + 0.88, 74);
          return (
            <path
              key={i}
              d={`M${a.join(",")} A74 74 0 0 1 ${b.join(",")}`}
              fill="none"
              stroke={
                i < 5
                  ? "#d794a4"
                  : i < n - 16
                    ? "#b5a1c8"
                    : i < n - 13
                      ? "#8cae9b"
                      : "#ddc5a6"
              }
              strokeWidth="12"
              strokeLinecap="butt"
            />
          );
        })}
        <circle
          cx={dot[0]}
          cy={dot[1]}
          r="7.8"
          fill="#68476d"
          stroke="white"
          strokeWidth="3"
        />
      </svg>
      <div className="ring-content">
        <span className="ring-mini">{t("CYCLE DAY", "ಚಕ್ರದ ದಿನ")}</span>
        <strong>{day}</strong>
        <span>{label}</span>
      </div>
    </div>
  );
}
export function CheckRow({ children }: { children: ReactNode }) {
  return (
    <p className="check-row">
      <span>
        <Check size={13} />
      </span>
      {children}
    </p>
  );
}
export function Botanical({ variant = 0 }: { variant?: number }) {
  return (
    <svg
      className="botanical"
      viewBox="0 0 220 150"
      fill="none"
      aria-hidden="true"
    >
      <g
        stroke="currentColor"
        strokeWidth="1.1"
        transform={`rotate(${variant * 12 - 18} 120 100)`}
      >
        <path d="M22 151C79 120 111 89 170 8M75 119Q63 80 59 65M111 84Q151 81 177 60M139 48Q120 30 119 8" />
        {[
          [61, 115, -54],
          [76, 102, 38],
          [91, 89, -42],
          [105, 72, 40],
          [121, 56, -42],
          [140, 34, 35],
          [155, 15, -28],
          [59, 78, -40],
          [145, 76, 49],
          [122, 26, -25],
        ].map(([x, y, r], i) => (
          <g transform={`translate(${x} ${y}) rotate(${r})`} key={i}>
            <path d="M0 10C-14 -1 -11 -20 0 -30C8 -17 11 -1 0 10Z" />
            <path d="M0 10L0 -25" />
          </g>
        ))}
      </g>
    </svg>
  );
}
