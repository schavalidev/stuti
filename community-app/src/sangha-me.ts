/* ============================================================
   SANGHA — the member's own row
   One cached copy of the sangha_members row under "sangha-me", so the
   screens and the other stores read the person's name, town and
   position without a round trip. joined() stays null until the server
   has answered once this session, so the gate does not flash Join at a
   member whose row simply has not arrived yet.
   ============================================================ */
import { apiExportMyData, apiJoin, apiMe, apiUpdateMe, type Member, type MemberIn } from "./sangha-api";
import { SANGHA_AUTH } from "./sangha-auth";
import type { Town } from "./sangha-gaz";
import { sanghaStore } from "./sangha-store";
import { fail, okv, SANGHA_TERMS_VERSION, type Result } from "./sangha-supabase";

/* Hyderabad: the town every near list uses until the person has a row or,
   as a visitor, has picked a town; the visitor's pick stays on this device */
const DEFAULT_TOWN: Town = { name: "Hyderabad", admin: "Telangana", cc: "IN", lat: 17.38, lon: 78.49, tz: "Asia/Kolkata" };
const townOk = (v: unknown) => v === null || (!!v && typeof v === "object" && typeof (v as Town).name === "string" && typeof (v as Town).lat === "number");
const visitor = sanghaStore<Town | null>("sangha-visitor-town", null, townOk);

const memberOk = (v: unknown) => v === null || (!!v && typeof v === "object" && typeof (v as Member).user_id === "string");
const me = sanghaStore<Member | null>("sangha-me", null, memberOk);

/* null until load() has answered once this session */
let answered: boolean | null = null;

const round2 = (n: number) => Math.round(n * 100) / 100;

/* the server's check on sangha_members.name, mirrored so the Join button
   is off before the server would refuse */
export function nameOk(name: string): boolean {
  const n = (name || "").trim();
  return n.length >= 1 && n.length <= 60 && !/@/.test(n) && !/[0-9]{6,}/.test(n);
}

function settle(row: Member | null) {
  me.set(row);
  answered = row !== null;
}

export const SANGHA_ME = {
  get(): Member | null { return me.get(); },

  joined(): boolean | null { return answered; },

  async load(): Promise<Result<Member | null>> {
    try {
      const r = await apiMe();
      if (!r.ok) return r;
      settle(r.data);
      return r;
    } catch (e) { return fail(e); }
  },

  async join(name: string, town: Town): Promise<Result<Member>> {
    try {
      if (!nameOk(name)) return fail("sangha.err.name");
      const row: MemberIn = {
        name: name.trim(), town: town.name, admin: town.admin || "", cc: town.cc,
        lat: round2(town.lat), lon: round2(town.lon), tz: town.tz, terms_v: SANGHA_TERMS_VERSION,
      };
      const r = await apiJoin(row);
      if (!r.ok) return r;
      settle(r.data);
      /* the auth name follows the member name, so Anushtaanam shows the same one;
         a failure there does not undo a join the server accepted */
      await SANGHA_AUTH.rename(row.name);
      return r;
    } catch (e) { return fail(e); }
  },

  async rename(name: string): Promise<Result> {
    try {
      if (!nameOk(name)) return fail("sangha.err.name");
      const r = await apiUpdateMe({ name: name.trim() });
      if (!r.ok) return r;
      settle(r.data);
      await SANGHA_AUTH.rename(name.trim());
      return okv(undefined);
    } catch (e) { return fail(e); }
  },

  async setTown(town: Town): Promise<Result> {
    try {
      const r = await apiUpdateMe({ town: town.name, admin: town.admin || "", cc: town.cc, lat: round2(town.lat), lon: round2(town.lon), tz: town.tz });
      if (!r.ok) return r;
      settle(r.data);
      return okv(undefined);
    } catch (e) { return fail(e); }
  },

  pos(): { lat: number; lon: number } {
    const m = me.get();
    if (m) return { lat: m.lat, lon: m.lon };
    const v = visitor.get() || DEFAULT_TOWN;
    return { lat: v.lat, lon: v.lon };
  },

  visitorTown(): Town { return visitor.get() || DEFAULT_TOWN; },
  setVisitorTown(t: Town): void { visitor.set({ ...t, lat: round2(t.lat), lon: round2(t.lon) }); },

  async exportData(): Promise<Result<unknown>> {
    try { return await apiExportMyData(); } catch (e) { return fail(e); }
  },

  clear(): void {
    me.set(null);
    answered = null;
  },

  subscribe(fn: () => void): () => void { const a = me.subscribe(fn), b = visitor.subscribe(fn); return () => { a(); b(); }; },
};

/* a sign-out anywhere empties the cache, so the next account never sees the last one's row */
SANGHA_AUTH.subscribe((u) => { if (!u) SANGHA_ME.clear(); });
