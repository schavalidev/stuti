/* ============================================================
   SANGHA — sittings
   The upcoming list is cached so Home draws at once on return and the
   fresh read replaces it; one sitting is fetched on its own because a
   deep link lands on a sitting the list may not hold.
   ============================================================ */
import { SANGHA_L } from "./sangha-i18n";
import { sanghaStore, onReturn } from "./sangha-store";
import { okv, type Result } from "./sangha-supabase";
import { SANGHA_ME } from "./sangha-me";
import { apiUpcoming, apiSitting, type SittingCard, type SittingKind, type Mode } from "./sangha-api";

SANGHA_L.add({
  "sangha.sittings.kind.parayana": { roman: "Pārāyaṇa sitting", deva: "पारायण बैठक", telugu: "పారాయణ సమావేశం" },
  "sangha.sittings.kind.temple_visit": { roman: "Temple visit", deva: "मन्दिर दर्शन", telugu: "ఆలయ దర్శనం" },
  "sangha.sittings.kind.bhajan": { roman: "Bhajan", deva: "भजन", telugu: "భజన" },
  "sangha.sittings.kind.pravachana": { roman: "Pravachana, heard together", deva: "प्रवचन, साथ सुनना", telugu: "ప్రవచనం, కలిసి వినడం" },
  "sangha.sittings.kind.other": { roman: "Other", deva: "अन्य", telugu: "ఇతర" },
  "sangha.sittings.mode.in_person": { roman: "In person", deva: "प्रत्यक्ष", telugu: "ప్రత్యక్షంగా" },
  "sangha.sittings.mode.online": { roman: "Online", deva: "ऑनलाइन", telugu: "ఆన్‌లైన్" },
  "sangha.sittings.mode.both": { roman: "In person and online", deva: "प्रत्यक्ष और ऑनलाइन", telugu: "ప్రత్యక్షంగా మరియు ఆన్‌లైన్" },
});

export const SITTING_KINDS: { value: SittingKind; key: string }[] = [
  { value: "parayana", key: "sangha.sittings.kind.parayana" },
  { value: "temple_visit", key: "sangha.sittings.kind.temple_visit" },
  { value: "bhajan", key: "sangha.sittings.kind.bhajan" },
  { value: "pravachana", key: "sangha.sittings.kind.pravachana" },
  { value: "other", key: "sangha.sittings.kind.other" },
];

export const MODES: { value: Mode; key: string }[] = [
  { value: "in_person", key: "sangha.sittings.mode.in_person" },
  { value: "online", key: "sangha.sittings.mode.online" },
  { value: "both", key: "sangha.sittings.mode.both" },
];

const upcoming = sanghaStore<SittingCard[]>("sangha-sittings-upcoming", [], (v) => Array.isArray(v));
/* sittings opened one by one, so a page re-opened draws before its read answers */
const singles = sanghaStore<Record<string, SittingCard>>(null, {});

export const SANGHA_SITTINGS = {
  upcoming(): SittingCard[] { return upcoming.get(); },
  one(id: string): SittingCard | undefined {
    return upcoming.get().find((s) => s.id === id) || singles.get()[id];
  },
  async refresh(): Promise<Result> {
    const p = SANGHA_ME.pos();
    const r = await apiUpcoming(p.lat, p.lon, 50);
    if (!r.ok) return r;
    upcoming.set(r.data);
    return okv(undefined);
  },
  async fetchOne(id: string): Promise<Result<SittingCard>> {
    const r = await apiSitting(id);
    if (!r.ok) return r;
    const s = r.data;
    singles.patch((m) => ({ ...m, [id]: s }));
    /* the list copy is replaced too, so a card and its page never disagree */
    if (upcoming.get().some((x) => x.id === id)) upcoming.patch((l) => l.map((x) => (x.id === id ? s : x)));
    return r;
  },
  subscribe(fn: () => void): () => void {
    const a = upcoming.subscribe(fn), b = singles.subscribe(fn);
    return () => { a(); b(); };
  },
};

onReturn(() => { void SANGHA_SITTINGS.refresh(); });
