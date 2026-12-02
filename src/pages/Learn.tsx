import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Clock3,
  ExternalLink,
  Leaf,
  RotateCcw,
  Search,
  Send,
  ShieldCheck,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import {
  Botanical,
  Empty,
  Eyebrow,
  Flower,
  Notice,
  PageTitle,
} from "../components/UI";
import type { Article } from "../lib/education";
import { articles, fertilitySafetyGuide, fertilitySafetyNotice, prompts, reply } from "../lib/education";
import { api, useApp } from "../lib/store";
import { ArticleCard } from "./Landing";
function useLibrary() {
  const { cloud } = useApp();
  const [library, sl] = useState<Article[]>(articles);
  useEffect(() => {
    if (cloud)
      api("articles")
        .then((r) => {
          if (Array.isArray(r.articles)) {
            const merged = new Map(articles.map((a) => [a.id, a]));
            r.articles.forEach((a: Article) => merged.set(a.id, a));
            sl([...merged.values()]);
          }
        })
        .catch(() => {});
  }, [cloud]);
  return library;
}
export function Academy({ inside = false }: { inside?: boolean }) {
  const { t } = useApp();
  const library = useLibrary();
  const [q, sq] = useState("");
  const [cat, sc] = useState("All");
  const categories = [...new Map(library.map((a) => [a.category, a])).values()];
  const shown = library.filter(
    (a) =>
      (cat === "All" || a.category === cat) &&
      [a.title, a.titleKn, a.category, a.categoryKn, a.intro, a.introKn]
        .join(" ")
        .toLowerCase()
        .includes(q.trim().toLowerCase()),
  );
  return (
    <div className={inside ? "" : "container public-page"}>
      <div className="academy-intro">
        <div>
          <Eyebrow>
            {t("KNOWLEDGE, WITHOUT THE NOISE", "ಸರಳ ಮತ್ತು ಸ್ಪಷ್ಟ ಜ್ಞಾನ")}
          </Eyebrow>
          <h1>{t("The Health Academy", "ಆರೋಗ್ಯ ಅಕಾಡೆಮಿ")}</h1>
          <p>
            {t(
              "Thoughtful, accessible guides to your body and your cycle. Learn in English or Kannada, at your own pace.",
              "ನಿಮ್ಮ ದೇಹ ಮತ್ತು ಚಕ್ರದ ಸರಳ ಮಾರ್ಗದರ್ಶಿಗಳು. ಕನ್ನಡ ಅಥವಾ ಇಂಗ್ಲಿಷ್‌ನಲ್ಲಿ ನಿಮ್ಮ ಗತಿಯಲ್ಲಿ ಕಲಿಯಿರಿ.",
            )}
          </p>
        </div>
        <Botanical variant={1} />
      </div>
      <div className="library-tools">
        <label className="search-box">
          <Search size={17} />
          <input
            aria-label={t("Search articles", "ಲೇಖನಗಳನ್ನು ಹುಡುಕಿ")}
            placeholder={t("Search the academy…", "ಅಕಾಡೆಮಿಯಲ್ಲಿ ಹುಡುಕಿ…")}
            value={q}
            onChange={(e) => sq(e.target.value)}
          />
        </label>
        <div className="choice-wrap">
          <button
            className={"choice " + (cat === "All" ? "selected" : "")}
            onClick={() => sc("All")}
          >
            {t("All topics", "ಎಲ್ಲಾ ವಿಷಯಗಳು")}
          </button>
          {categories.map((a) => (
            <button
              key={a.category}
              onClick={() => sc(a.category)}
              className={"choice " + (cat === a.category ? "selected" : "")}
            >
              {t(a.category, a.categoryKn)}
            </button>
          ))}
        </div>
      </div>
      <div className="library-count">
        {shown.length} {t("guides to explore", "ಮಾರ್ಗದರ್ಶಿಗಳು")}
      </div>
      {shown.length ? (
        <div className="article-grid">
          {shown.map((a) => (
            <ArticleCard a={a} key={a.id} />
          ))}
        </div>
      ) : (
        <Empty
          icon={Search}
          title={t("No matching guides", "ಮಾರ್ಗದರ್ಶಿಗಳು ಸಿಗಲಿಲ್ಲ")}
          action={
            <button
              className="btn btn-secondary"
              onClick={() => {
                sq("");
                sc("All");
              }}
            >
              {t("Clear filters", "ಫಿಲ್ಟರ್‌ಗಳನ್ನು ತೆರವುಗೊಳಿಸಿ")}
            </button>
          }
        >
          {t(
            "Try another search or a different topic.",
            "ಇನ್ನೊಂದು ಶಬ್ದ ಅಥವಾ ವಿಷಯ ಪ್ರಯತ್ನಿಸಿ.",
          )}
        </Empty>
      )}
      <Notice>
        {t(
          "For education, not diagnosis. Each guide includes a source for further reading.",
          "ಶಿಕ್ಷಣಕ್ಕಾಗಿ ಮಾತ್ರ. ಪ್ರತಿ ಮಾರ್ಗದರ್ಶಿಯಲ್ಲಿ ಹೆಚ್ಚಿನ ಓದಿಗೆ ಮೂಲವಿದೆ.",
        )}
      </Notice>
    </div>
  );
}
export function ArticlePage() {
  const { id } = useParams();
  const { t } = useApp();
  const library = useLibrary();
  const a = library.find((a) => a.id === id);
  if (!a)
    return (
      <div className="container public-page">
        <Empty
          icon={BookOpen}
          title={t("Guide not found", "ಮಾರ್ಗದರ್ಶಿ ಸಿಗಲಿಲ್ಲ")}
          action={
            <Link to="/academy" className="btn btn-primary">
              {t("Back to academy", "ಅಕಾಡೆಮಿಗೆ ಮರಳಿ")}
            </Link>
          }
        />
      </div>
    );
  return (
    <article className="article-page container">
      <Link to="/academy" className="text-link">
        <ArrowLeft size={15} />
        {t("Health Academy", "ಆರೋಗ್ಯ ಅಕಾಡೆಮಿ")}
      </Link>
      <div className="article-meta">
        <span className="tag">{t(a.category, a.categoryKn)}</span>
        <span>
          <Clock3 size={13} />
          {t("2 min read", "2 ನಿಮಿಷಗಳ ಓದು")}
        </span>
      </div>
      <h1>{t(a.title, a.titleKn)}</h1>
      <p className="article-lead">{t(a.intro, a.introKn)}</p>
      {a.id === fertilitySafetyGuide.id && <Notice>{t(...fertilitySafetyNotice)}</Notice>}
      <div className={"article-illustration cover-" + a.art}>
        <Botanical variant={a.art} />
        <span>
          <Leaf size={20} />
          RituSense <i>Academy</i>
        </span>
      </div>
      {a.sections.map((s) => (
        <section key={s[0]}>
          <h2>{t(s[0], s[1])}</h2>
          <p>{t(s[2], s[3])}</p>
          {a.id === fertilitySafetyGuide.id && s[0] === "Reading your fertility calendar" && (
            <Link className="text-link top-gap" to="/app/calendar?view=fertility">{t("Open fertility calendar", "ಫಲವತ್ತತೆಯ ಕ್ಯಾಲೆಂಡರ್ ತೆರೆಯಿರಿ")}<ArrowRight size={14} /></Link>
          )}
        </section>
      ))}
      <div className="source-note">
        <BookOpen size={18} />
        <div>
          <b>{t("Further reading", "ಹೆಚ್ಚಿನ ಓದು")}</b>
          <a href={a.source} target="_blank" rel="noreferrer">
            {a.sourceName}
            <ExternalLink size={13} />
          </a>
        </div>
      </div>
      <Notice>
        {t(
          "This guide is for general education. A qualified healthcare professional can offer advice specific to your health.",
          "ಇದು ಸಾಮಾನ್ಯ ಶಿಕ್ಷಣಕ್ಕಾಗಿ. ನಿಮ್ಮ ಆರೋಗ್ಯಕ್ಕೆ ತಕ್ಕ ಸಲಹೆಗಾಗಿ ವೈದ್ಯರನ್ನು ಸಂಪರ್ಕಿಸಿ.",
        )}
      </Notice>
      <Link className="btn btn-secondary" to="/app/ask">
        {t("Ask a follow-up question", "ಇನ್ನೊಂದು ಪ್ರಶ್ನೆ ಕೇಳಿ")}
        <ArrowRight size={15} />
      </Link>
    </article>
  );
}
type Message = { who: "ritu" | "you"; text: string; article?: string };
export function AskRitu() {
  const { t, lang } = useApp();
  const [params] = useSearchParams();
  const [msgs, sm] = useState<Message[]>(() => {
    const q = params.get("q");
    if (!q) return [];
    const a = reply(q, lang);
    return [
      { who: "you", text: q },
      { who: "ritu", text: a.body, article: a.id },
    ];
  });
  const [q, sq] = useState("");
  const [thinking, st] = useState(false);
  const tail = useRef<HTMLDivElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const input = useRef<HTMLInputElement>(null);
  useEffect(() => () => clearTimeout(timer.current), []);
  useEffect(() => {
    if (msgs.length)
      tail.current?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }, [msgs, thinking]);
  function send(s: string) {
    const text = s.trim();
    if (!text || thinking) return;
    sq("");
    sm((a) => [...a, { who: "you", text }]);
    st(true);
    timer.current = setTimeout(() => {
      const a = reply(text, lang);
      sm((m) => [...m, { who: "ritu", text: a.body, article: a.id }]);
      st(false);
      input.current?.focus();
    }, 320);
  }
  return (
    <>
      <PageTitle
        kicker={t("YOUR EDUCATIONAL COMPANION", "ನಿಮ್ಮ ಶೈಕ್ಷಣಿಕ ಸಂಗಾತಿ")}
        title={t("Ask Ritu", "ರಿತುಗೆ ಕೇಳಿ")}
        subtitle={t(
          "A calm, judgment-free space for questions about your cycle.",
          "ನಿಮ್ಮ ಚಕ್ರದ ಪ್ರಶ್ನೆಗಳಿಗೆ ಶಾಂತವಾದ ಸ್ಥಳ.",
        )}
      />
      <div className="chat-shell">
        <div className="chat-head">
          <div className="chat-logo">
            <Flower size={30} />
          </div>
          <div>
            <b>Ritu</b>
            <small>
              <i />
              {t("Educational knowledge base", "ಶೈಕ್ಷಣಿಕ ಜ್ಞಾನಕೋಶ")}
            </small>
          </div>
          <button
            className="icon-button"
            aria-label="Start a new conversation"
            disabled={thinking || !msgs.length}
            onClick={() => sm([])}
          >
            <RotateCcw size={16} />
          </button>
        </div>
        <div className="chat-messages" role="log" aria-live="polite">
          {msgs.length === 0 ? (
            <div className="chat-welcome">
              <span className="chat-welcome-flower">
                <Flower size={49} />
              </span>
              <h2>{t("What’s on your mind?", "ನಿಮ್ಮ ಪ್ರಶ್ನೆ ಏನು?")}</h2>
              <p>
                {t(
                  "Ask about cycle phases, ovulation, common symptoms, or period care. I use a curated, rule-based library—not AI predictions.",
                  "ಚಕ್ರದ ಹಂತಗಳು, ಅಂಡೋತ್ಪತ್ತಿ ಅಥವಾ ಲಕ್ಷಣಗಳ ಬಗ್ಗೆ ಕೇಳಿ. ನಾನು ಪೂರ್ವಸಿದ್ಧ ಶೈಕ್ಷಣಿಕ ಜ್ಞಾನಕೋಶ ಬಳಸುತ್ತೇನೆ.",
                )}
              </p>
              <div className="chat-prompts">
                {prompts.map((p) => (
                  <button onClick={() => send(t(p[0], p[1]))} key={p[0]}>
                    {t(p[0], p[1])}
                    <ArrowUpRight size={14} />
                  </button>
                ))}
              </div>
            </div>
          ) : (
            msgs.map((m, i) => (
              <div key={i} className={"message " + m.who}>
                <small>{m.who === "ritu" ? "Ritu" : t("You", "ನೀವು")}</small>
                <p>{m.text}</p>
                {m.article && (
                  <Link className="text-link" to={"/academy/" + m.article}>
                    <BookOpen size={14} />
                    {t("Read the source guide", "ಮೂಲ ಮಾರ್ಗದರ್ಶಿ ಓದಿ")}
                    <ArrowRight size={13} />
                  </Link>
                )}
              </div>
            ))
          )}
          {thinking && (
            <div className="thinking">
              {t("Finding a guide…", "ಮಾರ್ಗದರ್ಶಿ ಹುಡುಕಲಾಗುತ್ತಿದೆ…")}
            </div>
          )}
          <div ref={tail} />
        </div>
        <form
          className="chat-composer"
          onSubmit={(e) => {
            e.preventDefault();
            send(q);
          }}
        >
          <input
            ref={input}
            aria-label="Your question"
            maxLength={800}
            value={q}
            placeholder={t(
              "Ask a cycle or wellness question…",
              "ಚಕ್ರದ ಬಗ್ಗೆ ಪ್ರಶ್ನೆ ಕೇಳಿ…",
            )}
            onChange={(e) => sq(e.target.value)}
          />
          <button
            className="btn btn-primary"
            disabled={!q.trim() || thinking}
            aria-label="Send question"
          >
            <Send size={17} />
          </button>
        </form>
        <div className="chat-caption">
          <ShieldCheck size={12} />
          {t(
            "Private to this session. Chats clear when you leave.",
            "ಈ ಅವಧಿಗೆ ಖಾಸಗಿ. ಹೊರಹೋದಾಗ ಸಂಭಾಷಣೆ ಅಳಿಸಲಾಗುತ್ತದೆ.",
          )}
        </div>
      </div>
      <Notice>
        {t(
          "Ritu offers general education, not diagnoses, prescriptions, or emergency care. Speak to a qualified clinician about personal symptoms.",
          "ರಿತು ಸಾಮಾನ್ಯ ಶಿಕ್ಷಣ ನೀಡುತ್ತದೆ. ರೋಗನಿರ್ಣಯ, ಔಷಧ ಸೂಚನೆ ಅಥವಾ ತುರ್ತು ಆರೈಕೆ ನೀಡುವುದಿಲ್ಲ.",
        )}
      </Notice>
    </>
  );
}
