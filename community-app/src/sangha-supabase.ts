/* ============================================================
   SANGHA — the few public values the server side needs
   Everything here is safe to ship inside the app: a Supabase project
   URL and its publishable key are public by design, because every
   table sits behind row-level security (supabase/schema.sql). No
   secret ever goes in this file.

   The project is Anushtaanam's own, so one person is one account in
   both apps. The session is kept under its own storage key so the two
   apps can be signed in on one browser without treading on each other.
   sb() is called only by sangha-api.ts and sangha-auth.ts.
   ============================================================ */
import { createClient, type SupabaseClient } from "@supabase/supabase-js";

export const SANGHA_CLOUD_CONFIG = {
  supabaseUrl: "https://tusqpofqgneuhrmrmylf.supabase.co",
  supabaseAnonKey: "sb_publishable_LQj3UJUL0-UlWBcBI1yEnQ_AbbiyVow",
  providers: { email: true, phone: false, google: false },
};
export const SANGHA_TERMS_VERSION = 1;
export const ANUSHTAANAM_URL = "https://stuti-app.netlify.app";
export const SANGHA_STORAGE_KEY = "sangha-cloud-auth";

export type Result<T = void> = { ok: true; data: T } | { ok: false; error: string };

export function configured(): boolean {
  return !!(SANGHA_CLOUD_CONFIG.supabaseUrl && SANGHA_CLOUD_CONFIG.supabaseAnonKey);
}

let client: SupabaseClient | null = null;
export function sb(): SupabaseClient | null {
  if (!configured()) return null;
  if (!client) {
    client = createClient(SANGHA_CLOUD_CONFIG.supabaseUrl, SANGHA_CLOUD_CONFIG.supabaseAnonKey, {
      auth: { storageKey: SANGHA_STORAGE_KEY, persistSession: true, autoRefreshToken: true, detectSessionInUrl: true, flowType: "pkce" },
    });
  }
  return client;
}

/* The errors a person reads are i18n keys, translated where they are shown
   (Note does it), so Hindi and Telugu members never read English. A guard's
   raise text in schema.sql ("enough circles for one day") is plain lowercase
   words and passes through as it is; Postgres and PostgREST's own messages
   are technical English, so they fall back to the generic key. */
const GUARD_SHAPE = /^[a-z][a-z0-9 ,'-]*$/;
const POSTGRES_WORDS = /violates|constraint|column|relation|permission|policy|syntax|invalid|out of range|function|schema|row-level|duplicate|null value|jwt|token|does not exist/i;
export function plainGuard(msg: string): boolean {
  return GUARD_SHAPE.test(msg) && !POSTGRES_WORDS.test(msg);
}
export function fail(e: unknown): { ok: false; error: string } {
  if (typeof e === "string") return { ok: false, error: e };
  const o = (e || {}) as { code?: string; message?: string; name?: string };
  if (o.code === "PGRST116") return { ok: false, error: "sangha.err.notfound" };
  const msg = String(o.message || "");
  if (/failed to fetch|networkerror|load failed|network request failed/i.test(msg) || o.name === "AuthRetryableFetchError") {
    return { ok: false, error: "sangha.err.offline" };
  }
  if (msg && plainGuard(msg)) return { ok: false, error: msg };
  return { ok: false, error: "sangha.err.generic" };
}

export function okv<T>(data: T): { ok: true; data: T } {
  return { ok: true, data };
}
