import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Calculator, Fingerprint, LockKeyhole } from "lucide-react";
import { dayKey, estimate, fmt, healthNote } from "../lib/model";
import { useApp } from "../lib/store";
export default function LandingLab() {
  const { t, lang } = useApp();
  const [start, setStart] = useState(""),
    [length, setLength] = useState("28"),
    [shown, setShown] = useState(false);
  const e =
    shown && start && +length >= 15 && +length <= 90
      ? estimate(start, +length)
      : null;
  return (
    <section className="container landing-lab">
      <div className="panel landing-calculator">
        <div className="panel-eyebrow">
          <Calculator size={14} />
          {t("A LITTLE CYCLE MATH", "ಚಕ್ರದ ಸರಳ ಲೆಕ್ಕಾಚಾರ")}
        </div>
        <h2>
          {t(
            "Explore your ovulation estimate.",
            "ಅಂಡೋತ್ಪತ್ತಿಯ ಅಂದಾಜು ತಿಳಿಯಿರಿ.",
          )}
        </h2>
        <p>
          {t(
            "Choose a start date and a cycle length. We’ll show you how the estimate works.",
            "ಆರಂಭದ ದಿನಾಂಕ ಮತ್ತು ಚಕ್ರದ ಉದ್ದ ಆಯ್ಕೆಮಾಡಿ. ಅಂದಾಜನ್ನು ಹೇಗೆ ಲೆಕ್ಕಿಸುತ್ತೇವೆ ಎಂದು ತಿಳಿಯಿರಿ.",
          )}
        </p>
        <form
          className="form-stack"
          onSubmit={(ev) => {
            ev.preventDefault();
            setShown(true);
          }}
        >
          <div className="form-grid">
            <label>
              {t("Last period start", "ಕೊನೆಯ ಮುಟ್ಟಿನ ಆರಂಭ")}
              <input
                type="date"
                required
                value={start}
                max={dayKey()}
                onChange={(x) => {
                  setStart(x.target.value);
                  setShown(false);
                }}
              />
            </label>
            <label>
              {t("Cycle length (days)", "ಚಕ್ರದ ಉದ್ದ (ದಿನ)")}
              <input
                type="number"
                min="15"
                max="90"
                required
                value={length}
                onChange={(x) => {
                  setLength(x.target.value);
                  setShown(false);
                }}
              />
            </label>
          </div>
          <div className="button-row">
            <button className="btn btn-primary">
              {t("Calculate estimate", "ಅಂದಾಜು ಲೆಕ್ಕಿಸಿ")}
              <ArrowRight size={14} />
            </button>
            <span className="micro inline">
              <LockKeyhole size={12} />
              {t("Not saved", "ಉಳಿಸುವುದಿಲ್ಲ")}
            </span>
          </div>
        </form>
        {e && (
          <div className="landing-result" aria-live="polite">
            <b>
              {t("Estimated ovulation", "ಅಂದಾಜು ಅಂಡೋತ್ಪತ್ತಿ")}:{" "}
              {fmt(e.ovulation, lang)}
            </b>
            <p>
              {length} − 14 = {e.ovDay} ·{" "}
              {t("Estimated fertile window", "ಅಂದಾಜು ಫಲವತ್ತತೆಯ ಅವಧಿ")}:{" "}
              {fmt(e.fertileStart, lang)} – {fmt(e.fertileEnd, lang)}.
            </p>
            <p>{t(healthNote[0], healthNote[1])}</p>
            {(+length < 24 || +length > 38) && (
              <p>
                {t(
                  "This cycle length is outside a common adult range, so this estimate may be less reliable.",
                  "ಚಕ್ರದ ಉದ್ದ ಸಾಮಾನ್ಯ ವ್ಯಾಪ್ತಿಗಿಂತ ಭಿನ್ನವಾಗಿದೆ; ಅಂದಾಜು ಕಡಿಮೆ ವಿಶ್ವಾಸಾರ್ಹವಾಗಿರಬಹುದು.",
                )}
              </p>
            )}
          </div>
        )}
        <Link className="text-link" to="/app/ovulation">
          {t("Open the step-by-step calculator", "ಹಂತ ಹಂತದ ಲೆಕ್ಕಾಚಾರ ತೆರೆಯಿರಿ")}
          <ArrowRight size={13} />
        </Link>
      </div>
      <div className="panel pattern-teaser">
        <div className="panel-eyebrow">
          <Fingerprint size={14} />
          {t("THE RITUSENSE SIGNATURE", "ರಿತುಸೆನ್ಸ್‌ನ ವೈಶಿಷ್ಟ್ಯ")}
        </div>
        <div className="pattern-art" aria-hidden="true">
          <svg viewBox="0 0 270 130">
            {Array.from({ length: 12 }, (_, i) => (
              <path
                key={i}
                d={`M${80 - i * 3} ${100 + i * 0.8}C${48 - i * 3} ${25 - i * 2},${143 + i * 1.8} ${5 - i * 0.5},${163 + i * 4} ${44 + i * 0.8}S${205 + i * 3.5} ${101 + i},${133 + i * 0.4} ${98 + i * 2.1}`}
                fill="none"
                stroke={i % 3 === 0 ? "#94849d" : "#b8a9bd"}
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            ))}
          </svg>
        </div>
        <h2>
          {t("Your Cycle Pattern Fingerprint", "ನಿಮ್ಮ ಚಕ್ರ ಮಾದರಿಯ ಬೆರಳಚ್ಚು")}
        </h2>
        <p>
          {t(
            "Your recorded cycles, symptoms, and small daily changes, brought together in one personal visual. No scores or predictions.",
            "ಚಕ್ರಗಳು, ಲಕ್ಷಣಗಳು ಮತ್ತು ದಿನದ ಬದಲಾವಣೆಗಳು ಒಂದೇ ವೈಯಕ್ತಿಕ ದೃಶ್ಯದಲ್ಲಿ. ಅಂಕಗಳು ಅಥವಾ ಭವಿಷ್ಯವಾಣಿಗಳಿಲ್ಲ.",
          )}
        </p>
        <Link className="text-link" to="/app/insights">
          {t("Explore your insights", "ನಿಮ್ಮ ಒಳನೋಟಗಳನ್ನು ನೋಡಿ")}
          <ArrowRight size={14} />
        </Link>
      </div>
    </section>
  );
}
