/* ============================================================
   SANGHA — the account
   Email code sign-in on Anushtaanam's project. One module-level session,
   one snapshot the screens read, one list of subscribers. Every method
   returns a Result and never throws.
   ============================================================ */
import type { Session, User } from "@supabase/supabase-js";
import { sb, configured as cfg, fail, okv, type Result } from "./sangha-supabase";

export type SanghaUser = { id: string; handle: string; name: string; at: number };

let session: Session | null = null;
let snap: SanghaUser | null = null;
let subs: ((u: SanghaUser | null) => void)[] = [];
let installed = false;
/* the admin answer is a round trip, so it is asked once and kept until sign-out */
let admin: Promise<boolean> | null = null;

function shape(u: User | null | undefined): SanghaUser | null {
  if (!u) return null;
  const md = (u.user_metadata || {}) as Record<string, string>;
  return {
    id: u.id,
    handle: u.email || "",
    name: md.stuti_name || md.full_name || md.name || "",
    at: u.created_at ? Date.parse(u.created_at) : 0,
  };
}

function emit() {
  for (const fn of subs.slice()) { try { fn(snap); } catch (e) { /* a listener's fault stays its own */ } }
}

function setSession(s: Session | null) {
  session = s;
  snap = shape(s?.user);
  if (!s) admin = null;
  emit();
}

export const SANGHA_AUTH = {
  get(): SanghaUser | null { return snap ? { ...snap } : null; },
  signedIn(): boolean { return !!session; },
  configured(): boolean { return cfg(); },

  async sendCode(email: string): Promise<Result> {
    try {
      const c = sb(); if (!c) return fail("not configured");
      const { error } = await c.auth.signInWithOtp({ email: email.trim(), options: { shouldCreateUser: true } });
      if (error) return fail(error);
      return okv(undefined);
    } catch (e) { return fail(e); }
  },

  async verify(email: string, code: string): Promise<Result> {
    try {
      const c = sb(); if (!c) return fail("not configured");
      const token = code.replace(/\s+/g, "");
      const { data, error } = await c.auth.verifyOtp({ email: email.trim(), token, type: "email" });
      if (error) return fail(error);
      if (data.session) setSession(data.session);
      return okv(undefined);
    } catch (e) { return fail(e); }
  },

  async rename(name: string): Promise<Result> {
    try {
      const c = sb(); if (!c) return fail("not configured");
      const { data, error } = await c.auth.updateUser({ data: { stuti_name: name.trim() } });
      if (error) return fail(error);
      if (data.user && session) { session = { ...session, user: data.user }; snap = shape(data.user); emit(); }
      return okv(undefined);
    } catch (e) { return fail(e); }
  },

  async signOut(): Promise<Result> {
    try {
      const c = sb(); if (!c) return fail("not configured");
      const { error } = await c.auth.signOut();
      setSession(null);
      if (error) return fail(error);
      return okv(undefined);
    } catch (e) { return fail(e); }
  },

  async deleteAccount(): Promise<Result> {
    try {
      const c = sb(); if (!c) return fail("not configured");
      const { error } = await c.rpc("stuti_delete_my_account");
      if (error) return fail(error);
      await c.auth.signOut();
      setSession(null);
      return okv(undefined);
    } catch (e) { return fail(e); }
  },

  isAdmin(): Promise<boolean> {
    if (!session) return Promise.resolve(false);
    if (!admin) {
      const c = sb();
      admin = c
        ? Promise.resolve(c.rpc("stuti_is_admin")).then(({ data, error }) => !error && data === true).catch(() => false)
        : Promise.resolve(false);
    }
    return admin as Promise<boolean>;
  },

  subscribe(fn: (u: SanghaUser | null) => void): () => void {
    subs.push(fn);
    return () => { subs = subs.filter((f) => f !== fn); };
  },
};

export function installSanghaAuth(): void {
  if (installed) return;
  installed = true;
  const c = sb(); if (!c) return;
  c.auth.getSession().then(({ data }) => setSession(data.session)).catch(() => setSession(null));
  c.auth.onAuthStateChange((_ev, s) => setSession(s));
}
