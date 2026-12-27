/* ============================================================
   SANGHA — shared primitives
   Every feature screen is built from these and nothing else, so the
   app reads as one hand. Classes come from sangha-shell.css; no
   component carries a colour, a family or a size of its own.
   ============================================================ */
import React, { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Icon } from "./sangha-icons";
import { SANGHA_L, type Lang } from "./sangha-i18n";
import { onReturn } from "./sangha-store";
import type { Result } from "./sangha-supabase";

/* the language the strings inside these primitives are shown in: App sets it once per render */
let UI_LANG: Lang = "roman";
export function setUiLang(l: Lang) { UI_LANG = l; }
const t = (k: string) => SANGHA_L.t(k, UI_LANG);

export function Screen({ name, children, style }: { name: string; children: React.ReactNode; style?: React.CSSProperties }) {
  return <div className={"view " + name + " scroll"} style={style}>{children}</div>;
}

export function Topbar({ title, onBack, right }: { title: string; onBack?: () => void; right?: React.ReactNode }) {
  return (
    <header className="topbar">
      {onBack && (
        <button type="button" className="icon-btn" aria-label={t("sangha.back")} onClick={onBack}><Icon name="back" /></button>
      )}
      <h1 className="topbar-title display">{title}</h1>
      {right}
    </header>
  );
}

export function Eyebrow({ children, count }: { children: React.ReactNode; count?: number }) {
  return <div className="eyebrow set-cap">{children}{count != null && <span>{count}</span>}</div>;
}

export function Row({ label, sub, onClick, ctl, caution, href }:
  { label: string; sub?: string; onClick?: () => void; ctl?: React.ReactNode; caution?: boolean; href?: string }) {
  const body = (
    <>
      <span className="set-row-body">
        <span className="set-row-label" style={caution ? { color: "var(--caution)" } : undefined}>{label}</span>
        {sub && <span className="set-row-sub">{sub}</span>}
      </span>
      {ctl !== undefined ? <span className="set-row-ctl">{ctl}</span> : (onClick || href) ? <span className="set-row-ctl"><Icon name="chev" size={18} /></span> : null}
    </>
  );
  if (href) return <a className="set-row" href={href} target="_blank" rel="noopener">{body}</a>;
  if (onClick) return <button type="button" className="set-row" onClick={onClick}>{body}</button>;
  return <div className="set-row">{body}</div>;
}

export function Panel({ children }: { children: React.ReactNode }) {
  return <div className="set-panel">{children}</div>;
}

/* A bottom sheet, drawn into the app's overlay so it covers the tab bar too.
   Before the overlay element exists nothing is drawn. */
export function Sheet({ open, onClose, label, overlayEl, children }:
  { open: boolean; onClose: () => void; label: string; overlayEl: HTMLElement | null; children: React.ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    box.current?.focus();
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);
  if (!open || !overlayEl) return null;
  return createPortal(
    <div className="pd-wrap">
      <div className="pd-scrim" onClick={onClose} />
      <div className="pd-sheet" role="dialog" aria-modal="true" aria-label={label} ref={box} tabIndex={-1}>
        <div className="pd-grip" />
        <button type="button" className="pd-x" aria-label={t("sangha.close")} onClick={onClose}><Icon name="close" size={20} /></button>
        <div className="pd-body scroll">{children}</div>
      </div>
    </div>,
    overlayEl,
  );
}

export function Chips<T extends string>({ options, value, onChange }: { options: { value: T; label: string }[]; value: T | null; onChange: (v: T) => void }) {
  return (
    <div className="sangha-pill-row" role="radiogroup">
      {options.map((o) => (
        <button key={o.value} type="button" role="radio" aria-checked={o.value === value}
          className={"chip" + (o.value === value ? " chip-on" : "")} onClick={() => onChange(o.value)}>{o.label}</button>
      ))}
    </div>
  );
}

export function Field({ label, note, children }: { label: string; note?: string; children: React.ReactNode }) {
  return (
    <label className="set-field">
      <span className="set-field-top"><span className="set-field-label">{label}</span></span>
      {children}
      {note && <span className="set-field-note">{note}</span>}
    </label>
  );
}
export function Input(p: React.InputHTMLAttributes<HTMLInputElement>) {
  return <input {...p} className={"set-input" + (p.className ? " " + p.className : "")} />;
}
export function TextArea(p: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea rows={3} {...p} className={"set-input" + (p.className ? " " + p.className : "")} style={{ minHeight: "auto", padding: "10px 12px", resize: "vertical", ...p.style }} />;
}

export function Switch({ on, onChange, label }: { on: boolean; onChange: (on: boolean) => void; label: string }) {
  return (
    <button type="button" role="switch" aria-checked={on} className="ghost sangha-switch" style={{ minHeight: "var(--tap)" }} onClick={() => onChange(!on)}>
      <Icon name={on ? "check" : "close"} size={18} />{label}
    </button>
  );
}

/* an error from fail() arrives as an i18n key; t() leaves any other text as it is */
export function Note({ children, caution }: { children: React.ReactNode; caution?: boolean }) {
  const body = typeof children === "string" ? t(children) : children;
  return <p className="set-note" style={caution ? { color: "var(--caution)" } : undefined}>{body}</p>;
}

export function Empty({ text, action, onAction }: { text: string; action?: string; onAction?: () => void }) {
  return (
    <div className="set-sect" style={{ textAlign: "center" }}>
      <p className="set-note" style={{ marginInline: "auto" }}>{text}</p>
      {action && onAction && <button type="button" className="ghost" onClick={onAction}>{action}</button>}
    </div>
  );
}

export function Busy({ text }: { text?: string }) {
  return <p className="set-note" aria-live="polite" style={{ textAlign: "center", marginTop: 24 }}>{text || t("sangha.onemoment")}</p>;
}

export function Badge({ text, caution }: { text: string; caution?: boolean }) {
  return <span className={"sangha-badge" + (caution ? " sangha-badge-caution" : "")}>{text}</span>;
}

export function Stars({ value, onChange, size = 24 }: { value: number | null; onChange?: (n: number) => void; size?: number }) {
  const v = value || 0;
  return (
    <span className="sangha-stars" role={onChange ? "radiogroup" : "img"} aria-label={v + "/5"}>
      {[1, 2, 3, 4, 5].map((n) => (
        <button key={n} type="button" className={n <= v ? "on" : ""} disabled={!onChange} aria-label={String(n)} onClick={() => onChange?.(n)}>
          <Icon name="star" size={size} stroke={1.6} />
        </button>
      ))}
    </span>
  );
}

/* a destructive action is tapped twice; the first tap arms it for five seconds */
export function ConfirmButton({ label, confirmLabel, onConfirm, caution, className }:
  { label: string; confirmLabel: string; onConfirm: () => void | Promise<void>; caution?: boolean; className?: string }) {
  const [armed, setArmed] = useState(false);
  useEffect(() => { if (!armed) return; const h = setTimeout(() => setArmed(false), 5000); return () => clearTimeout(h); }, [armed]);
  return (
    <button type="button" className={className || "ghost"} style={caution ? { color: "var(--caution)" } : undefined}
      onClick={() => { if (!armed) { setArmed(true); return; } setArmed(false); void onConfirm(); }}>
      {armed ? confirmLabel : label}
    </button>
  );
}

export function useSub(subscribe: (fn: () => void) => () => void): number {
  const [n, setN] = useState(0);
  useEffect(() => subscribe(() => setN((x) => x + 1)), [subscribe]);
  return n;
}

export function useLoad<T>(load: () => Promise<Result<T>>, deps: unknown[]): { data: T | null; error: string | null; busy: boolean; reload: () => void } {
  const [data, setData] = useState<T | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(true);
  const [tick, setTick] = useState(0);
  const reload = useCallback(() => setTick((x) => x + 1), []);
  useEffect(() => {
    let live = true;
    setBusy(true);
    load().then((r) => {
      if (!live) return;
      if (r.ok) { setData(r.data); setError(null); } else setError(r.error);
      setBusy(false);
    }).catch((e) => { if (live) { setError(String(e)); setBusy(false); } });
    return () => { live = false; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [...deps, tick]);
  useEffect(() => onReturn(reload), [reload]);
  return { data, error, busy, reload };
}

/* ---- dates ---- */
const LOCALE: Record<Lang, string> = { roman: "en-IN", deva: "hi-IN", telugu: "te-IN" };
export function deviceTz(): string { return Intl.DateTimeFormat().resolvedOptions().timeZone; }
export function fmtWhen(iso: string, lang: Lang): string {
  const d = new Date(iso);
  return d.toLocaleString(LOCALE[lang], { weekday: "short", day: "numeric", month: "short", hour: "2-digit", minute: "2-digit", hour12: false });
}
export function fmtDay(iso: string, lang: Lang): string {
  return new Date(iso).toLocaleDateString(LOCALE[lang], { weekday: "short", day: "numeric", month: "short" });
}
export function fmtZone(iso: string, tz: string, lang: Lang): string | null {
  if (!tz || tz === deviceTz()) return null;
  try {
    const time = new Date(iso).toLocaleTimeString(LOCALE[lang], { hour: "2-digit", minute: "2-digit", hour12: false, timeZone: tz });
    return time + " · " + tz;
  } catch (e) { return null; }
}
export function fmtAgo(iso: string, lang: Lang): string {
  const ms = Date.now() - Date.parse(iso);
  const m = Math.floor(ms / 60000), h = Math.floor(m / 60), d = Math.floor(h / 24);
  const rtf = new Intl.RelativeTimeFormat(LOCALE[lang], { numeric: "auto" });
  if (m < 1) return rtf.format(0, "minute").replace(/^in /, "");
  if (h < 1) return rtf.format(-m, "minute");
  if (d < 1) return rtf.format(-h, "hour");
  if (d < 2) return rtf.format(-1, "day");
  return fmtDay(iso, lang);
}
export function toIso(dateYmd: string, timeHm: string): string {
  return new Date(dateYmd + "T" + (timeHm || "00:00")).toISOString();
}
export function fromIso(iso: string): { date: string; time: string } {
  const d = new Date(iso);
  const p = (n: number) => String(n).padStart(2, "0");
  return { date: d.getFullYear() + "-" + p(d.getMonth() + 1) + "-" + p(d.getDate()), time: p(d.getHours()) + ":" + p(d.getMinutes()) };
}
export function openExternal(url: string): void { window.open(url, "_blank", "noopener"); }
