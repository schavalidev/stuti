/* ============================================================
   SANGHA — pick a place from the directory
   Used by the circle, sitting and event sheets. It reads the server
   directly rather than the Places cache: the cache holds 30 km under
   the tab's filter, while a pick wants 50 km under its own kind.
   ============================================================ */
import React, { useState } from "react";
import { SANGHA_L, type Lang } from "./sangha-i18n";
import { townLabel } from "./sangha-gaz";
import { Sheet, Input, Row, Note, Busy, Eyebrow } from "./sangha-ui";
import { useLoad } from "./sangha-ui";
import { apiPlacesNear, apiPlacesSearch, type PlaceCard, type PlaceKind } from "./sangha-api";
import { okv } from "./sangha-supabase";
import { SANGHA_ME } from "./sangha-me";

export function PlacePickSheet({ open, onClose, onPick, overlayEl, lang, kind }:
  { open: boolean; onClose: () => void; onPick: (pl: PlaceCard) => void; overlayEl: HTMLElement | null; lang: Lang; kind?: PlaceKind | null }) {
  const t = (k: string) => SANGHA_L.t(k, lang);
  const [q, setQ] = useState("");
  const searching = q.trim().length >= 3;
  const near = useLoad(() => {
    if (!open) return Promise.resolve(okv([] as PlaceCard[]));
    const { lat, lon } = SANGHA_ME.pos();
    return apiPlacesNear(lat, lon, 50, kind || null);
  }, [open, kind]);
  const found = useLoad(() => (open && searching ? apiPlacesSearch(q, kind || null) : Promise.resolve(okv([] as PlaceCard[]))), [open, q, kind, searching]);

  const list = searching ? found.data || [] : near.data || [];
  const busy = searching ? found.busy : near.busy;
  const error = searching ? found.error : near.error;
  const pick = (pl: PlaceCard) => { onPick(pl); onClose(); };

  return (
    <Sheet open={open} onClose={onClose} label={t("sangha.places.pick.title")} overlayEl={overlayEl}>
      <h2 className="display" style={{ fontWeight: 400 }}>{t("sangha.places.pick.title")}</h2>
      <Input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={t("sangha.places.search")} aria-label={t("sangha.places.search")} />
      <Eyebrow>{t(searching ? "sangha.places.pick.found" : "sangha.places.pick.near")}</Eyebrow>
      {error && <Note caution>{error}</Note>}
      {busy && <Busy />}
      {!busy && list.length === 0 && <Note>{t(searching ? "sangha.places.noresults" : "sangha.places.pick.empty")}</Note>}
      {list.length > 0 && (
        <div className="set-panel">
          {list.map((pl) => (
            <Row key={pl.id} label={pl.name} sub={t("sangha.places.kind." + pl.kind) + " · " + townLabel(pl)} onClick={() => pick(pl)} />
          ))}
        </div>
      )}
      <Note>{t("sangha.places.pick.footer")}</Note>
    </Sheet>
  );
}
