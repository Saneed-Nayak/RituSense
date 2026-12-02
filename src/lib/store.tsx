import { del, get, set } from "idb-keyval";
import type { ReactNode } from "react";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import type { Journal, Lang } from "./model";
import { blankJournal } from "./model";
const enc = new TextEncoder(),
  dec = new TextDecoder();
const b64 = (v: Uint8Array) => {
  let s = "";
  v.forEach((n) => (s += String.fromCharCode(n)));
  return btoa(s);
};
const un64 = (v: string) => Uint8Array.from(atob(v), (c) => c.charCodeAt(0));
type Packed = { iv: string; data: string };
type Account = { email: string; salt: string };
type Session = { email: string; key: string };
async function derive(password: string, salt: string) {
  const mat = await crypto.subtle.importKey(
    "raw",
    enc.encode(password),
    "PBKDF2",
    false,
    ["deriveKey"],
  );
  return crypto.subtle.deriveKey(
    { name: "PBKDF2", salt: un64(salt), iterations: 310000, hash: "SHA-256" },
    mat,
    { name: "AES-GCM", length: 256 },
    true,
    ["encrypt", "decrypt"],
  );
}
async function pack(j: Journal, key: CryptoKey): Promise<Packed> {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const data = await crypto.subtle.encrypt(
    { name: "AES-GCM", iv },
    key,
    enc.encode(JSON.stringify(j)),
  );
  return { iv: b64(iv), data: b64(new Uint8Array(data)) };
}
async function unpack(p: Packed, key: CryptoKey): Promise<Journal> {
  return JSON.parse(
    dec.decode(
      await crypto.subtle.decrypt(
        { name: "AES-GCM", iv: un64(p.iv) },
        key,
        un64(p.data),
      ),
    ),
  );
}
async function importKey(s: string) {
  return crypto.subtle.importKey("raw", un64(s), { name: "AES-GCM" }, true, [
    "encrypt",
    "decrypt",
  ]);
}
export async function api(
  path: string,
  method = "GET",
  body?: unknown,
  token?: string,
) {
  // Use a domain-separated backup credential. The vault password never leaves the browser.
  if (
    path.startsWith("backup") &&
    body &&
    typeof body === "object" &&
    "password" in body &&
    "email" in body
  ) {
    const localPassword = String(body.password);
    const material = await crypto.subtle.importKey(
      "raw",
      enc.encode(localPassword),
      "PBKDF2",
      false,
      ["deriveBits"],
    );
    const proof = await crypto.subtle.deriveBits(
      {
        name: "PBKDF2",
        hash: "SHA-256",
        iterations: 210000,
        salt: enc.encode(
          "ritusense:backup-auth:v1:" + String(body.email).trim().toLowerCase(),
        ),
      },
      material,
      256,
    );
    body = { ...body, password: b64(new Uint8Array(proof)) };
  }
  const r = await fetch("/api/" + path, {
    method,
    credentials: "same-origin",
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: "Bearer " + token } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
    signal: AbortSignal.timeout(12000),
  });
  if (!r.ok)
    throw new Error(
      r.status === 401
        ? "Access was not authorized. Check your credentials."
        : "The service is unavailable. Please try again.",
    );
  return r.json();
}
type Ctx = {
  data: Journal;
  ready: boolean;
  email: string;
  lang: Lang;
  setLang: (v: Lang) => void;
  t: (en: string, kn: string) => string;
  dark: boolean;
  setDark: (v: boolean) => void;
  discreet: boolean;
  setDiscreet: (v: boolean) => void;
  toast: (s: string) => void;
  message: string;
  save: (fn: (d: Journal) => Journal) => Promise<void>;
  register: (email: string, password: string, j: Journal) => Promise<void>;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  remove: () => Promise<void>;
  cloud: boolean;
  backup: (password: string) => Promise<void>;
};
const Context = createContext<Ctx | null>(null);
export function StoreProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<Journal>(blankJournal);
  const dataRef = useRef(data);
  const [ready, setReady] = useState(false);
  const [email, setEmail] = useState("");
  const [lang, sl] = useState<Lang>(
    localStorage.getItem("ritu-lang") === "kn" ? "kn" : "en",
  );
  const [dark, sd] = useState(localStorage.getItem("ritu-theme") === "dark");
  const [discreet, sp] = useState(
    localStorage.getItem("ritu-discreet") === "yes",
  );
  const [message, setMessage] = useState("");
  const [cloud, setCloud] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const active = useRef<{ email: string; key: CryptoKey } | null>(null);
  const queue = useRef(Promise.resolve());
  const t = (en: string, kn: string) => (lang === "kn" ? kn : en);
  const toast = (s: string) => {
    setMessage(s);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setMessage(""), 4600);
  };
  const hydrate = useCallback((j: Journal) => {
    dataRef.current = j;
    setData(j);
  }, []);
  useEffect(() => {
    let live = true;
    (async () => {
      try {
        let j = (await get<Journal>("ritu:guest")) || blankJournal();
        const raw = sessionStorage.getItem("ritu-session");
        if (raw) {
          const ses: Session = JSON.parse(raw);
          const key = await importKey(ses.key);
          const packed = await get<Packed>("ritu:vault:" + ses.email);
          if (packed) {
            j = await unpack(packed, key);
            if (live) {
              active.current = { email: ses.email, key };
              setEmail(ses.email);
            }
          }
        }
        if (live) hydrate(j);
      } catch {
        sessionStorage.removeItem("ritu-session");
        if (live)
          toast(
            "Local storage could not be opened. Check your browser storage permissions.",
          );
      } finally {
        if (live) setReady(true);
      }
    })();
    api("status")
      .then((v) => {
        if (live) setCloud(v.cloud === true);
      })
      .catch(() => {});
    return () => {
      live = false;
    };
  }, [hydrate]);
  useEffect(() => {
    document.documentElement.dataset.theme = dark ? "dark" : "light";
    localStorage.setItem("ritu-theme", dark ? "dark" : "light");
  }, [dark]);
  useEffect(() => {
    document.documentElement.lang = lang;
    localStorage.setItem("ritu-lang", lang);
  }, [lang]);
  useEffect(() => {
    localStorage.setItem("ritu-discreet", discreet ? "yes" : "no");
    document.title = discreet
      ? "My journal"
      : "RituSense — Your body. Your cycle.";
  }, [discreet]);
  async function save(fn: (j: Journal) => Journal) {
    const task = queue.current
      .catch(() => {})
      .then(async () => {
        const next = fn(dataRef.current);
        const a = active.current;
        if (a) await set("ritu:vault:" + a.email, await pack(next, a.key));
        else await set("ritu:guest", next);
        hydrate(next);
      });
    queue.current = task.catch(() => {});
    try {
      await task;
    } catch {
      toast("Could not save. Your device storage may be full.");
      throw new Error("Unable to save this entry.");
    }
  }
  async function establish(e: string, key: CryptoKey, j: Journal) {
    const raw = b64(new Uint8Array(await crypto.subtle.exportKey("raw", key)));
    sessionStorage.setItem(
      "ritu-session",
      JSON.stringify({ email: e, key: raw }),
    );
    active.current = { email: e, key };
    setEmail(e);
    hydrate(j);
  }
  async function register(e: string, p: string, j: Journal) {
    e = e.trim().toLowerCase();
    if (p.length < 10)
      throw new Error("Use at least 10 characters for your password.");
    if (await get("ritu:account:" + e))
      throw new Error(
        "A profile with this email already exists on this device.",
      );
    const salt = b64(crypto.getRandomValues(new Uint8Array(16)));
    const key = await derive(p, salt);
    await set("ritu:vault:" + e, await pack(j, key));
    await set("ritu:account:" + e, { email: e, salt });
    await establish(e, key, j);
  }
  async function login(e: string, p: string) {
    e = e.trim().toLowerCase();
    let a = await get<Account>("ritu:account:" + e);
    let vault = await get<Packed>("ritu:vault:" + e);
    if ((!a || !vault) && cloud) {
      const res = await api("backup/restore", "POST", {
        email: e,
        password: p,
      });
      a = { email: e, salt: res.salt };
      vault = res.vault;
    }
    if (!a || !vault)
      throw new Error(
        "No matching profile. Use the device where you registered, or restore a configured backup.",
      );
    try {
      const key = await derive(p, a.salt);
      const j = await unpack(vault, key);
      await set("ritu:account:" + e, a);
      await set("ritu:vault:" + e, vault);
      await establish(e, key, j);
    } catch {
      throw new Error("The email or password is incorrect.");
    }
  }
  const logout = useCallback(async () => {
    await queue.current;
    active.current = null;
    sessionStorage.removeItem("ritu-session");
    setEmail("");
    hydrate((await get<Journal>("ritu:guest")) || blankJournal());
  }, [hydrate]);
  async function remove() {
    await queue.current;
    const a = active.current;
    if (a) {
      await del("ritu:account:" + a.email);
      await del("ritu:vault:" + a.email);
      await logout();
    } else {
      await del("ritu:guest");
      hydrate(blankJournal());
    }
  }
  async function backup(p: string) {
    if (!cloud || !active.current)
      throw new Error("Cloud backup is not configured.");
    const e = active.current.email;
    const a = await get<Account>("ritu:account:" + e);
    if (!a) throw new Error("Profile unavailable.");
    const key = await derive(p, a.salt);
    try {
      await unpack((await get<Packed>("ritu:vault:" + e)) as Packed, key);
    } catch {
      throw new Error("Incorrect profile password.");
    }
    await api("backup", "POST", {
      email: e,
      password: p,
      salt: a.salt,
      vault: await pack(dataRef.current, key),
    });
  }
  useEffect(() => {
    if (!email || !data.profile.lock) return;
    let last = Date.now();
    const tick = () => {
      if (Date.now() - last > 5 * 60 * 1000) {
        void logout().then(() => location.assign("/login"));
      } else last = Date.now();
    };
    const check = setInterval(() => {
      if (Date.now() - last > 5 * 60 * 1000) tick();
    }, 15000);
    window.addEventListener("pointerdown", tick);
    window.addEventListener("keydown", tick);
    return () => {
      clearInterval(check);
      window.removeEventListener("pointerdown", tick);
      window.removeEventListener("keydown", tick);
    };
  }, [email, data.profile.lock, logout]);
  return (
    <Context.Provider
      value={{
        data,
        ready,
        email,
        lang,
        setLang: sl,
        t,
        dark,
        setDark: sd,
        discreet,
        setDiscreet: sp,
        toast,
        message,
        save,
        register,
        login,
        logout,
        remove,
        cloud,
        backup,
      }}
    >
      {children}
    </Context.Provider>
  );
}
export const useApp = () => {
  const c = useContext(Context);
  if (!c) throw new Error("RituSense context unavailable");
  return c;
};
