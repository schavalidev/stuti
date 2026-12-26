/* ============================================================
   SANGHA — small stores
   A store keeps one value, saves it under a sangha- key when it has one,
   and tells its subscribers after every change. Getters return copies so
   a screen can never change the store by accident.
   ============================================================ */
import { SANGHA_AUTH } from "./sangha-auth";
import type { Lang } from "./sangha-i18n";

export type Store<T> = {
  get(): T;
  set(next: T): void;
  patch(fn: (s: T) => T): void;
  subscribe(fn: () => void): () => void;
};

function copy<T>(v: T): T {
  if (v === null || typeof v !== "object") return v;
  try { return structuredClone(v); } catch (e) { return JSON.parse(JSON.stringify(v)); }
}

export function sanghaStore<T>(key: string | null, initial: T, guard?: (v: unknown) => boolean): Store<T> {
  let value: T = initial;
  if (key) {
    /* read once at load; a damaged or foreign value falls back to the initial */
    try {
      const raw = localStorage.getItem(key);
      if (raw !== null) {
        const parsed = JSON.parse(raw);
        if (!guard || guard(parsed)) value = parsed as T;
      }
    } catch (e) { /* storage may be unavailable; memory alone is enough */ }
  }
  let subs: (() => void)[] = [];
  const emit = () => { for (const fn of subs.slice()) { try { fn(); } catch (e) { /* one listener's fault is not another's */ } } };
  return {
    get: () => copy(value),
    set(next) {
      value = next;
      if (key) { try { localStorage.setItem(key, JSON.stringify(next)); } catch (e) { /* full or private: the value still lives this session */ } }
      emit();
    },
    patch(fn) { this.set(fn(copy(value))); },
    subscribe(fn) { subs.push(fn); return () => { subs = subs.filter((f) => f !== fn); }; },
  };
}

/* ---- preferences ---- */
export type Prefs = { theme: "day" | "night"; lang: Lang; uiScale: number };
const SCALES = [0.8, 0.9, 1, 1.1, 1.2, 1.3];
const prefsOk = (v: unknown) => !!v && typeof v === "object"
  && ["day", "night"].includes((v as Prefs).theme)
  && ["roman", "deva", "telugu"].includes((v as Prefs).lang)
  && SCALES.includes((v as Prefs).uiScale);
const prefs = sanghaStore<Prefs>("sangha-prefs", { theme: "day", lang: "roman", uiScale: 1 }, prefsOk);
export const SANGHA_PREFS = Object.assign(prefs, {
  setTheme(t: Prefs["theme"]) { prefs.patch((s) => ({ ...s, theme: t })); },
  setLang(l: Lang) { prefs.patch((s) => ({ ...s, lang: l })); },
  setScale(n: number) { if (SCALES.includes(n)) prefs.patch((s) => ({ ...s, uiScale: n })); },
});

/* ---- the unread mark per circle: when its board was last opened here ---- */
const seen = sanghaStore<Record<string, string>>("sangha-seen", {}, (v) => !!v && typeof v === "object" && !Array.isArray(v));
export const SANGHA_SEEN = Object.assign(seen, {
  mark(circleId: string) { seen.patch((s) => ({ ...s, [circleId]: new Date().toISOString() })); },
  unread(circleId: string, lastPostAt: string | null): boolean {
    if (!lastPostAt) return false;
    const m = seen.get()[circleId];
    if (!m) return true;
    return Date.parse(lastPostAt) > Date.parse(m);
  },
});

/* ---- deep links: "#sangha/<view>/<id>" or "#sangha/admin"; the app never writes the hash ---- */
export type DeepLink = { view: "circle" | "thread" | "sitting" | "event" | "place" | "admin"; id?: string } | null;
const LINK_VIEWS = ["circle", "thread", "sitting", "event", "place", "admin"] as const;
export const SANGHA_ROUTE = {
  fromHash(): DeepLink {
    const h = (location.hash || "").replace(/^#\/?/, "");
    const m = /^sangha\/([a-z]+)(?:\/([A-Za-z0-9-]+))?$/.exec(h);
    if (!m) return null;
    const view = m[1] as (typeof LINK_VIEWS)[number];
    if (!LINK_VIEWS.includes(view)) return null;
    if (view === "admin") return { view: "admin" };
    if (!m[2]) return null;
    return { view, id: m[2] };
  },
  subscribe(fn: (d: DeepLink) => void): () => void {
    const h = () => fn(SANGHA_ROUTE.fromHash());
    window.addEventListener("hashchange", h);
    return () => window.removeEventListener("hashchange", h);
  },
};

/* runs fn when the person comes back to the tab, at most once in fifteen seconds;
   nothing runs while signed out, since every server read would only be refused */
export function onReturn(fn: () => void): () => void {
  let last = 0;
  const run = () => {
    if (document.visibilityState === "hidden") return;
    if (!SANGHA_AUTH.signedIn()) return;
    const now = Date.now();
    if (now - last < 15000) return;
    last = now;
    try { fn(); } catch (e) { /* the caller's fault stays its own */ }
  };
  document.addEventListener("visibilitychange", run);
  window.addEventListener("focus", run);
  return () => { document.removeEventListener("visibilitychange", run); window.removeEventListener("focus", run); };
}

export function shortId(prefix: string): string {
  return prefix + Date.now().toString(36);
}
