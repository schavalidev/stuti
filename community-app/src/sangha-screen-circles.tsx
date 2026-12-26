/* ============================================================
   SANGHA — the Circles tab
   The circles the member is in, then the ones within thirty kilometres
   that the member is not in. Both lists come from the store's cache and
   are refreshed on mount, so the tab is never blank on a slow line.
   ============================================================ */
import { useEffect, useState } from "react";
import type { ScreenProps } from "./sangha-app";
import { CircleCardView } from "./sangha-circle-card";
import { CircleNewSheet } from "./sangha-circle-new-sheet";
import { SANGHA_CIRCLES } from "./sangha-circles";
import { SANGHA_L } from "./sangha-i18n";
import { Busy, Empty, Eyebrow, Note, Screen, Topbar, useSub } from "./sangha-ui";

export function CirclesScreen({ go, lang, overlayEl }: ScreenProps) {
  const t = (k: string) => SANGHA_L.t(k, lang);
  useSub(SANGHA_CIRCLES.subscribe);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [sheet, setSheet] = useState(false);

  useEffect(() => {
    let live = true;
    setBusy(true);
    SANGHA_CIRCLES.refresh().then((r) => { if (!live) return; setBusy(false); setError(r.ok ? null : r.error); });
    return () => { live = false; };
  }, []);

  const mine = SANGHA_CIRCLES.mine();
  const mineIds = new Set(mine.map((c) => c.id));
  const near = SANGHA_CIRCLES.near().filter((c) => !mineIds.has(c.id));

  return (
    <Screen name="circles">
      <Topbar title={t("sangha.circles.title")} />
      <div style={{ padding: "0 var(--gut) 24px" }}>
        {error && <Note caution>{error}</Note>}
        <div className="set-sect">
          <Eyebrow count={mine.length || undefined}>{t("sangha.circles.yours")}</Eyebrow>
          {mine.length === 0 && !busy && <Empty text={t("sangha.circles.emptyMine")} />}
          <div className="set-body">
            {mine.map((c) => <CircleCardView key={c.id} c={c} lang={lang} onOpen={() => go("circle", { id: c.id, title: c.name })} />)}
          </div>
        </div>
        <div className="set-sect">
          <Eyebrow count={near.length || undefined}>{t("sangha.circles.near")}</Eyebrow>
          {busy && near.length === 0 && <Busy />}
          {near.length === 0 && !busy && <Empty text={t("sangha.circles.emptyNear")} />}
          <div className="set-body">
            {near.map((c) => <CircleCardView key={c.id} c={c} lang={lang} onOpen={() => go("circle", { id: c.id, title: c.name })} />)}
          </div>
        </div>
        <button type="button" className="cta" style={{ marginTop: 24 }} onClick={() => setSheet(true)}>{t("sangha.circles.start")}</button>
      </div>
      <CircleNewSheet open={sheet} onClose={() => setSheet(false)} overlayEl={overlayEl} lang={lang}
        onCreated={(id) => { setSheet(false); go("circle", { id }); }} />
    </Screen>
  );
}
