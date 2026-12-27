/* ============================================================
   SANGHA — the shell
   One route in state, a depth table for the slide direction, the
   browser history kept in step, and the deep link read from the hash.
   Screens come from sangha-routes; the shell knows none by name.
   ============================================================ */
import React, { useCallback, useEffect, useState } from "react";
import { SANGHA_AUTH } from "./sangha-auth";
import { Icon } from "./sangha-icons";
import { SANGHA_L, type Lang } from "./sangha-i18n";
import { SANGHA_ME } from "./sangha-me";
import { SCREENS, TABS, gate } from "./sangha-routes";
import { SANGHA_PREFS, SANGHA_ROUTE, type DeepLink } from "./sangha-store";
import { setUiLang, useSub } from "./sangha-ui";

export type View = "signin" | "join" | "home" | "circles" | "circle" | "thread" | "sitting"
  | "events" | "event" | "places" | "place" | "me" | "myposts" | "admin";
export type Route = { view: View; from?: View; id?: string; title?: string; circle?: string };
export type Go = (view: View, payload?: { id?: string; title?: string; circle?: string }) => void;
export type ScreenProps = { go: Go; back: () => void; lang: Lang; backView: View; id?: string; title?: string; circle?: string; overlayEl: HTMLElement | null };

const DEPTH: Record<View, number> = {
  signin: 0, join: 0, home: 0, circles: 0, events: 0, places: 0, me: 0,
  circle: 1, event: 1, place: 1, admin: 1, myposts: 1,
  thread: 2, sitting: 2,
};
/* the tab a deeper view sits under; back from it with no history lands here */
const TAB_OF: Record<View, View> = {
  signin: "home", join: "home", home: "home", circles: "circles", circle: "circles", thread: "circles",
  sitting: "home", events: "events", event: "events", places: "places", place: "places",
  me: "me", myposts: "me", admin: "me",
};

function fromLink(d: DeepLink): Route | null {
  if (!d) return null;
  return { view: d.view, id: d.id, from: TAB_OF[d.view] };
}

export class SanghaBoundary extends React.Component<{ children: React.ReactNode }, { broken: boolean }> {
  state = { broken: false };
  static getDerivedStateFromError() { return { broken: true }; }
  componentDidCatch(err: unknown) { console.error("Sangha screen stopped", err); }
  render() {
    if (!this.state.broken) return this.props.children;
    const lang = SANGHA_PREFS.get().lang;
    return (
      <div className="view scroll" style={{ padding: "48px var(--gut)", textAlign: "center" }}>
        <p className="set-note" style={{ marginInline: "auto" }}>{SANGHA_L.t("sangha.stopped", lang)}</p>
        <button type="button" className="cta" onClick={() => this.setState({ broken: false })}>{SANGHA_L.t("sangha.openagain", lang)}</button>
      </div>
    );
  }
}

export function App() {
  const [route, setRoute] = useState<Route>(() => fromLink(SANGHA_ROUTE.fromHash()) || { view: "home" });
  /* the hash has been read into the route; left in place, a reload would reopen the linked item */
  useEffect(() => { if (location.hash) history.replaceState(history.state, "", location.pathname + location.search); }, []);
  const [dir, setDir] = useState<"fwd" | "back">("fwd");
  const [prefs, setPrefs] = useState(() => SANGHA_PREFS.get());
  const [user, setUser] = useState(() => SANGHA_AUTH.get());
  const [overlayEl, setOverlayEl] = useState<HTMLElement | null>(null);

  useEffect(() => SANGHA_PREFS.subscribe(() => setPrefs(SANGHA_PREFS.get())), []);
  useEffect(() => SANGHA_AUTH.subscribe(setUser), []);
  useSub(SANGHA_ME.subscribe);

  /* the member row is asked for once per signed-in session; SANGHA_ME clears
     itself on sign-out, so joined() returns to null for the next account */
  const joined = SANGHA_ME.joined();
  /* a failed load would otherwise leave joined() null for good, with Home
     shown to a person who has no member row and no way to Join; the error
     is kept so a Try again can ask once more */
  const [loadError, setLoadError] = useState<string | null>(null);
  const [loadTick, setLoadTick] = useState(0);
  useEffect(() => {
    if (!user || joined !== null) return;
    let live = true;
    SANGHA_ME.load().then((r) => { if (live) setLoadError(r.ok ? null : r.error); });
    return () => { live = false; };
  }, [user, joined, loadTick]);
  useEffect(() => { if (!user) setLoadError(null); }, [user]);

  const move = useCallback((next: Route, push: boolean) => {
    setRoute((cur) => {
      setDir(DEPTH[next.view] >= DEPTH[cur.view] ? "fwd" : "back");
      return next;
    });
    if (push) history.pushState({ __sangha: next }, "");
  }, []);

  const go = useCallback<Go>((view, payload) => {
    setRoute((cur) => {
      const next: Route = { view, id: payload?.id, title: payload?.title, circle: payload?.circle, from: DEPTH[view] > 0 ? cur.view : undefined };
      setDir(DEPTH[view] >= DEPTH[cur.view] ? "fwd" : "back");
      history.pushState({ __sangha: next }, "");
      return next;
    });
  }, []);

  const back = useCallback(() => {
    if (history.state && history.state.__sangha) { history.back(); return; }
    setRoute((cur) => { setDir("back"); return { view: cur.from || TAB_OF[cur.view] }; });
  }, []);

  useEffect(() => {
    const onPop = (e: PopStateEvent) => {
      const r = e.state && e.state.__sangha as Route | undefined;
      move(r || { view: "home" }, false);
    };
    window.addEventListener("popstate", onPop);
    const unlink = SANGHA_ROUTE.subscribe((d) => { const r = fromLink(d); if (r) { move(r, true); history.replaceState(history.state, "", location.pathname + location.search); } });
    return () => { window.removeEventListener("popstate", onPop); unlink(); };
  }, [move]);

  /* the document carries the theme, the interface language and the type scale */
  const root = document.documentElement;
  root.setAttribute("data-theme", prefs.theme);
  root.setAttribute("data-ui-lang", prefs.lang);
  root.style.fontSize = 16 * prefs.uiScale + "px";
  setUiLang(prefs.lang);

  const view = gate(!!user, joined, route);
  const Body = SCREENS[view];
  const waiting = !!user && joined === null && !!loadError;
  const showTabs = view !== "signin" && view !== "join";
  const lit = TAB_OF[view];

  return (
    <div className="stage">
      <div className="app" data-screen-label={view}>
        <div className={"viewport " + (dir === "fwd" ? "d-fwd" : "d-back")} key={view + (route.id || "")}>
          <SanghaBoundary>
            {waiting ? (
              <div className="view scroll" style={{ padding: "48px var(--gut)", textAlign: "center" }}>
                <p className="set-note" style={{ marginInline: "auto", color: "var(--caution)" }}>{SANGHA_L.t(loadError!, prefs.lang)}</p>
                <button type="button" className="cta" onClick={() => { setLoadError(null); setLoadTick((x) => x + 1); }}>{SANGHA_L.t("sangha.err.retry", prefs.lang)}</button>
              </div>
            ) : <Body go={go} back={back} lang={prefs.lang} backView={route.from || TAB_OF[view]} id={route.id} title={route.title} circle={route.circle} overlayEl={overlayEl} />}
          </SanghaBoundary>
        </div>
        {showTabs && (
          <nav className="tabbar tabbar-5" aria-label={SANGHA_L.t("sangha.brand", prefs.lang)}>
            {TABS.map((tb) => (
              <button key={tb.view} type="button" className={"tab" + (lit === tb.view ? " tab-on" : "")} aria-current={lit === tb.view ? "page" : undefined}
                onClick={() => move({ view: tb.view }, true)}>
                <Icon name={tb.icon} size={22} />
                <span>{SANGHA_L.t(tb.key, prefs.lang)}</span>
              </button>
            ))}
          </nav>
        )}
        <div className="app-overlay" ref={setOverlayEl} />
      </div>
    </div>
  );
}
