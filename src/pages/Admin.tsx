import {
  Download,
  KeyRound,
  LogOut,
  Plus,
  Save,
  ShieldCheck,
  Trash2,
} from "lucide-react";
import { useState } from "react";
import { Empty, Eyebrow, Modal, Notice, PageTitle } from "../components/UI";
import type { Article } from "../lib/education";
import { articles } from "../lib/education";
import { newId } from "../lib/model";
import { api, useApp } from "../lib/store";
type Feedback = {
  id: string;
  name: string;
  email: string;
  topic: string;
  message: string;
  reviewed: boolean;
};
const fresh = (): Article => ({
  id: "guide-" + newId(),
  category: "Menstrual Health",
  categoryKn: "ಮುಟ್ಟಿನ ಆರೋಗ್ಯ",
  title: "",
  titleKn: "",
  intro: "",
  introKn: "",
  sections: [["Overview", "ಅವಲೋಕನ", "", ""]],
  source: "",
  sourceName: "",
  art: 2,
});
export default function Admin() {
  const { cloud, toast } = useApp();
  const [token, st] = useState("");
  const [active, sa] = useState(false);
  const [error, se] = useState("");
  const [busy, sb] = useState(false);
  const [tab, stab] = useState("Overview");
  const [stats, ss] = useState({ accounts: 0, feedback: 0, articles: 0 });
  const [custom, sc] = useState<Article[]>([]);
  const [feedback, sf] = useState<Feedback[]>([]);
  const [edit, sedit] = useState<Article | null>(null);
  const [deleting, sdel] = useState("");
  const merged = [
    ...new Map([...articles, ...custom].map((a) => [a.id, a])).values(),
  ];
  async function load() {
    const r = await api("admin/overview", "GET", undefined, token);
    ss(r.stats);
    sc(r.articles);
    sf(r.feedback);
    sa(true);
  }
  function patch(k: keyof Article, value: string) {
    if (edit) sedit({ ...edit, [k]: value });
  }
  return (
    <div className="container public-page">
      {!active ? (
        <div className="admin-login panel">
          <span className="icon-tile lavender">
            <ShieldCheck size={25} />
          </span>
          <Eyebrow>RESTRICTED WORKSPACE</Eyebrow>
          <h1>Content administration</h1>
          <p>
            Manage educational content and feedback. Personal health journals
            are never available here.
          </p>
          {!cloud ? (
            <Notice>
              The admin service is not connected in local mode. Configure a
              PostgreSQL database and a server-side RITU_ADMIN_TOKEN to enable
              protected administration. No public administrator credentials are
              provided.
            </Notice>
          ) : (
            <form
              className="form-stack"
              onSubmit={async (e) => {
                e.preventDefault();
                sb(true);
                se("");
                try {
                  await load();
                } catch (e) {
                  se((e as Error).message);
                } finally {
                  sb(false);
                }
              }}
            >
              <label>
                Administrator access key
                <input
                  type="password"
                  required
                  value={token}
                  onChange={(e) => st(e.target.value)}
                  autoComplete="off"
                />
              </label>
              {error && <div className="form-error">{error}</div>}
              <button className="btn btn-primary" disabled={busy}>
                <KeyRound size={15} />
                Unlock administration
              </button>
            </form>
          )}
        </div>
      ) : (
        <>
          <PageTitle
            kicker="PROTECTED ADMINISTRATION"
            title="Content studio"
            subtitle="Educational publishing, aggregate activity, and feedback. No private health records."
            action={
              <button
                className="btn btn-secondary"
                onClick={() => {
                  sa(false);
                  st("");
                  sf([]);
                  sc([]);
                }}
              >
                <LogOut size={15} />
                Lock studio
              </button>
            }
          />
          <div className="choice-wrap admin-tabs">
            {["Overview", "Articles & translations", "Feedback"].map((s) => (
              <button
                className={"choice " + (tab === s ? "selected" : "")}
                onClick={() => stab(s)}
                key={s}
              >
                {s}
              </button>
            ))}
          </div>
          {tab === "Overview" && (
            <>
              <div className="stat-grid">
                {[
                  ["Encrypted backup accounts", stats.accounts],
                  ["Published guides", merged.length],
                  ["Feedback received", stats.feedback],
                ].map(([l, v]) => (
                  <div className="stat-card" key={l}>
                    <small>{l}</small>
                    <strong>{v}</strong>
                  </div>
                ))}
              </div>
              <div className="panel">
                <h2>Privacy-respecting activity</h2>
                <p>
                  These are actual database counts. Local-only profiles and
                  offline activity are not tracked. No visitor or health
                  statistics are inferred.
                </p>
                <button
                  className="btn btn-secondary"
                  onClick={async () => {
                    try {
                      const r = await fetch("/api/admin/report", {
                        headers: { Authorization: "Bearer " + token },
                      });
                      if (!r.ok) throw new Error("Report unavailable");
                      const url = URL.createObjectURL(await r.blob());
                      const a = document.createElement("a");
                      a.href = url;
                      a.download = "RituSense-administration.pdf";
                      a.click();
                      setTimeout(() => URL.revokeObjectURL(url), 2000);
                    } catch (e) {
                      toast((e as Error).message);
                    }
                  }}
                >
                  <Download size={15} />
                  Download aggregate report
                </button>
              </div>
            </>
          )}
          {tab === "Articles & translations" && (
            <div className="panel">
              <div className="section-title-row">
                <h2>Educational library</h2>
                <button
                  className="btn btn-primary"
                  onClick={() => sedit(fresh())}
                >
                  <Plus size={14} />
                  New article
                </button>
              </div>
              <div className="record-list">
                {merged.map((a) => (
                  <div key={a.id}>
                    <span>
                      <b>{a.title}</b>
                      <small>{a.category} · English + Kannada</small>
                    </span>
                    <div className="button-row">
                      <button
                        className="btn mini btn-secondary"
                        onClick={() => sedit(structuredClone(a))}
                      >
                        Edit
                      </button>
                      {custom.some((x) => x.id === a.id) && (
                        <button
                          className="icon-button danger"
                          onClick={() => sdel(a.id)}
                          aria-label="Remove published customization"
                        >
                          <Trash2 size={14} />
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
          {tab === "Feedback" && (
            <div className="panel">
              <h2>Submitted feedback</h2>
              {!feedback.length ? (
                <Empty title="No feedback received" />
              ) : (
                feedback.map((f) => (
                  <div className="feedback-item" key={f.id}>
                    <b>{f.topic}</b>
                    <small>
                      {f.name} · {f.email}
                    </small>
                    <p>{f.message}</p>
                    <button
                      className="btn mini btn-secondary"
                      disabled={f.reviewed}
                      onClick={async () => {
                        try {
                          await api(
                            "admin/feedback/" + f.id,
                            "POST",
                            {},
                            token,
                          );
                          await load();
                        } catch (e) {
                          toast((e as Error).message);
                        }
                      }}
                    >
                      {f.reviewed ? "Reviewed" : "Mark reviewed"}
                    </button>
                  </div>
                ))
              )}
            </div>
          )}
        </>
      )}
      {edit && (
        <Modal title="Edit bilingual article" onClose={() => sedit(null)}>
          <form
            className="form-stack"
            onSubmit={async (e) => {
              e.preventDefault();
              if (!/^https:\/\//.test(edit.source)) {
                se("Use a verified HTTPS educational source.");
                return;
              }
              sb(true);
              se("");
              try {
                await api("admin/articles", "POST", edit, token);
                await load();
                sedit(null);
                toast("Article published.");
              } catch (e) {
                se((e as Error).message);
              } finally {
                sb(false);
              }
            }}
          >
            {[
              ["title", "English title"],
              ["titleKn", "Kannada title"],
              ["category", "Category"],
              ["categoryKn", "Kannada category"],
              ["intro", "English introduction"],
              ["introKn", "Kannada introduction"],
              ["sourceName", "Source organization"],
              ["source", "Educational source URL"],
            ].map(([key, label]) => (
              <label key={key}>
                {label}
                <input
                  required
                  maxLength={900}
                  value={String(edit[key as keyof Article])}
                  onChange={(e) => patch(key as keyof Article, e.target.value)}
                />
              </label>
            ))}
            {edit.sections.map((s, i) => (
              <fieldset key={i}>
                <legend>Section {i + 1}</legend>
                {[
                  "Heading (English)",
                  "Heading (Kannada)",
                  "Body (English)",
                  "Body (Kannada)",
                ].map((l, k) => (
                  <label key={l}>
                    {l}
                    <textarea
                      required
                      value={s[k]}
                      onChange={(e) =>
                        sedit({
                          ...edit,
                          sections: edit.sections.map((x, j) =>
                            j === i
                              ? x.map((v, n) => (n === k ? e.target.value : v))
                              : x,
                          ),
                        })
                      }
                    />
                  </label>
                ))}
              </fieldset>
            ))}
            <button
              type="button"
              className="text-link"
              onClick={() =>
                sedit({
                  ...edit,
                  sections: [...edit.sections, ["", "", "", ""]],
                })
              }
            >
              <Plus size={14} />
              Add section
            </button>
            {error && <div className="form-error">{error}</div>}
            <button className="btn btn-primary" disabled={busy}>
              <Save size={14} />
              Publish article
            </button>
          </form>
        </Modal>
      )}
      {deleting && (
        <Modal title="Remove this publication?" onClose={() => sdel("")}>
          <p>
            Custom articles will be removed. A customized built-in guide reverts
            to its original version.
          </p>
          <button
            className="btn btn-danger"
            onClick={async () => {
              try {
                await api(
                  "admin/articles/" + deleting,
                  "DELETE",
                  undefined,
                  token,
                );
                await load();
                sdel("");
              } catch (e) {
                toast((e as Error).message);
              }
            }}
          >
            Remove publication
          </button>
        </Modal>
      )}
    </div>
  );
}
