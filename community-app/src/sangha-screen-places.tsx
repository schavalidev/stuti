/* ============================================================
   SANGHA — the Places tab
   The near list, filtered by kind, until the person types three letters;
   then the name search takes the list's place, because a person who
   types a name wants that place wherever it is, not only within 30 km.
   ============================================================ */
import React, { useState } from "react";
import { SANGHA_L } from "./sangha-i18n";
import { Screen, Topbar, Chips, Input, Empty, Busy, Note, useSub, useLoad } from "./sangha-ui";
import type { ScreenProps } from "./sangha-app";
import { apiPlacesSearch, type PlaceKind } from "./sangha-api";
import { okv } from "./sangha-supabase";
import { SANGHA_PLACES, PLACE_KINDS } from "./sangha-places";
import { PlaceCardView } from "./sangha-place-card";
import { PlaceNewSheet } from "./sangha-place-new-sheet";
import { useVisitor, VisitorCta, VisitorTownRow } from "./sangha-visitor";

type Filter = "all" | PlaceKind;

export function PlacesScreen({ go, lang, overlayEl }: ScreenProps) {
  const t = (k: string) => SANGHA_L.t(k, lang);
  const [filter, setFilter] = useState<Filter>("all");
  const [q, setQ] = useState("");
  const [adding, setAdding] = useState(false);
  useSub(SANGHA_PLACES.subscribe);
  const visitor = useVisitor();
  const kind: PlaceKind | null = filter === "all" ? null : filter;

  const nearLoad = useLoad(() => SANGHA_PLACES.refresh(kind), [kind]);
  const searching = q.trim().length >= 3;
  const found = useLoad(() => (searching ? apiPlacesSearch(q, kind) : Promise.resolve(okv([]))), [q, kind, searching]);

  const list = searching ? (found.data || []) : SANGHA_PLACES.near();
  const busy = searching ? found.busy : nearLoad.busy && list.length === 0;
  const error = searching ? found.error : nearLoad.error;
  const options = [{ value: "all" as Filter, label: t("sangha.places.kind.all") }, ...PLACE_KINDS.map((k) => ({ value: k.value as Filter, label: t(k.key) }))];

  return (
    <Screen name="places">
      <Topbar title={t("sangha.places.title")} />
      {visitor && <VisitorTownRow lang={lang} overlayEl={overlayEl} onChanged={() => void SANGHA_PLACES.refresh(kind)} />}
      <div className="set-sect">
        <Chips options={options} value={filter} onChange={setFilter} />
      </div>
      <div className="set-sect">
        <Input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={t("sangha.places.search")} aria-label={t("sangha.places.search")} />
      </div>
      {error && <Note caution>{error}</Note>}
      {busy && <Busy />}
      {!busy && list.length === 0 && (
        searching
          ? <Empty text={t("sangha.places.noresults")} />
          : <Empty text={SANGHA_L.tf("sangha.places.empty", lang, { kind: t("sangha.places.kind." + filter + ".plural") })} action={visitor ? undefined : t("sangha.places.add")} onAction={() => setAdding(true)} />
      )}
      {list.map((pl) => <PlaceCardView key={pl.id} pl={pl} lang={lang} onOpen={() => go("place", { id: pl.id, title: pl.name })} />)}
      {visitor ? <VisitorCta go={go} lang={lang} /> : (
        <div className="set-sect">
          <button type="button" className="cta" onClick={() => setAdding(true)}>{t("sangha.places.add")}</button>
        </div>
      )}
      <PlaceNewSheet open={adding} onClose={() => setAdding(false)} overlayEl={overlayEl} lang={lang} kind={kind || undefined}
        onAdded={(id) => { setAdding(false); void SANGHA_PLACES.refresh(kind); go("place", { id }); }} />
    </Screen>
  );
}
