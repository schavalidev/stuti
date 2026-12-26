/* ============================================================
   SANGHA — add or change a place
   One sheet for both, because the fields are the same; `edit` fills
   them and turns Add into Save. The phone field appears only for a
   purohit: the server drops it for any other kind, so showing it would
   only invite a number that vanishes.
   ============================================================ */
import React, { useEffect, useState } from "react";
import { SANGHA_L, type Lang } from "./sangha-i18n";
import { townLabel, type Town } from "./sangha-gaz";
import { Sheet, Chips, Field, Input, TextArea, Row, Note } from "./sangha-ui";
import { apiCreatePlace, apiUpdatePlace, type PlaceCard, type PlaceIn, type PlaceKind } from "./sangha-api";
import { PLACE_KINDS } from "./sangha-places";
import { SANGHA_ME } from "./sangha-me";
import { TownSheet } from "./sangha-town-sheet";

const round2 = (n: number) => Math.round(n * 100) / 100;

function memberTown(): Town | null {
  const m = SANGHA_ME.get();
  return m ? { name: m.town, admin: m.admin, cc: m.cc, lat: Number(m.lat), lon: Number(m.lon), tz: m.tz } : null;
}

export function PlaceNewSheet({ open, onClose, onAdded, overlayEl, lang, kind, edit }:
  { open: boolean; onClose: () => void; onAdded: (id: string) => void; overlayEl: HTMLElement | null; lang: Lang; kind?: PlaceKind; edit?: PlaceCard }) {
  const t = (k: string) => SANGHA_L.t(k, lang);
  const fixedKind: PlaceKind | undefined = edit ? edit.kind : kind;
  const [k, setK] = useState<PlaceKind>(fixedKind || "temple");
  const [name, setName] = useState("");
  const [deity, setDeity] = useState("");
  const [about, setAbout] = useState("");
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");
  const [link, setLink] = useState("");
  const [town, setTown] = useState<Town | null>(null);
  const [picking, setPicking] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  /* each opening starts from the row being edited, or clean with the member's own town */
  useEffect(() => {
    if (!open) return;
    setK(fixedKind || "temple");
    setName(edit?.name || ""); setDeity(edit?.deity || ""); setAbout(edit?.about || "");
    setAddress(edit?.address || ""); setPhone(edit?.phone || ""); setLink(edit?.link || "");
    setTown(edit ? { name: edit.town, admin: edit.admin, cc: edit.cc, lat: Number(edit.lat), lon: Number(edit.lon), tz: "" } : memberTown());
    setError(null); setBusy(false);
  }, [open, edit, fixedKind]);

  const submit = async () => {
    if (!name.trim()) { setError(t("sangha.places.new.needname")); return; }
    if (!town) { setError(t("sangha.places.new.needtown")); return; }
    const l = link.trim();
    if (l && !/^https:\/\//i.test(l)) { setError(t("sangha.places.new.badlink")); return; }
    setBusy(true); setError(null);
    const p: PlaceIn = {
      kind: k, name: name.trim(), about: about.trim(), deity: k === "temple" ? deity.trim() : "", address: address.trim(),
      phone: k === "purohit" && phone.trim() ? phone.trim() : null, link: l || null,
      town: town.name, admin: town.admin, cc: town.cc, lat: round2(town.lat), lon: round2(town.lon),
    };
    const r = edit ? await apiUpdatePlace(edit.id, p) : await apiCreatePlace(p);
    setBusy(false);
    if (!r.ok) { setError(r.error); return; }
    onAdded(edit ? edit.id : (r as { ok: true; data: string }).data);
  };

  return (
    <Sheet open={open} onClose={onClose} label={t(edit ? "sangha.places.editsheet" : "sangha.places.add")} overlayEl={overlayEl}>
      <h2 className="display" style={{ fontWeight: 400 }}>{t(edit ? "sangha.places.editsheet" : "sangha.places.add")}</h2>
      <Field label={t("sangha.places.new.kind")}>
        {fixedKind
          ? <div className="sangha-pill-row"><span className="chip chip-on">{t("sangha.places.kind." + fixedKind)}</span></div>
          : <Chips options={PLACE_KINDS.map((o) => ({ value: o.value, label: t(o.key) }))} value={k} onChange={setK} />}
      </Field>
      <Field label={t("sangha.places.new.name")} note={t("sangha.places.new.name.hint")}>
        <Input value={name} onChange={(e) => setName(e.target.value)} maxLength={120} />
      </Field>
      {k === "temple" && (
        <Field label={t("sangha.places.new.deity")} note={t("sangha.places.new.deity.hint")}>
          <Input value={deity} onChange={(e) => setDeity(e.target.value)} maxLength={80} />
        </Field>
      )}
      <Field label={t("sangha.places.new.about")} note={t("sangha.places.new.about.note")}>
        <TextArea value={about} onChange={(e) => setAbout(e.target.value)} rows={4} maxLength={2000} />
      </Field>
      <Field label={t("sangha.places.new.address")} note={t("sangha.places.new.address.note")}>
        <TextArea value={address} onChange={(e) => setAddress(e.target.value)} rows={2} maxLength={400} />
      </Field>
      {k === "purohit" && (
        <Field label={t("sangha.places.new.phone")} note={t("sangha.places.new.phone.note")}>
          <Input value={phone} onChange={(e) => setPhone(e.target.value)} inputMode="tel" autoComplete="off" maxLength={24} />
        </Field>
      )}
      <Field label={t("sangha.places.new.link")} note={t("sangha.places.new.link.note")}>
        <Input value={link} onChange={(e) => setLink(e.target.value)} inputMode="url" placeholder="https://" maxLength={300} />
      </Field>
      <div className="set-panel">
        <Row label={t("sangha.places.new.town")} sub={town ? townLabel({ town: town.name, admin: town.admin, cc: town.cc }) : t("sangha.places.new.town.pick")} onClick={() => setPicking(true)} />
      </div>
      {error && <Note caution>{error}</Note>}
      <button type="button" className="cta" disabled={busy} onClick={() => { void submit(); }}>
        {busy ? t("sangha.places.new.saving") : t(edit ? "sangha.save" : "sangha.places.new.add")}
      </button>
      <TownSheet open={picking} onClose={() => setPicking(false)} overlayEl={overlayEl} lang={lang} onPick={(tw) => { setTown(tw); setPicking(false); }} />
    </Sheet>
  );
}
