/* ============================================================
   SANGHA — towns
   The GeoNames gazetteer Anushtaanam ships (public/stuti-gazetteer.js,
   with a nearest() added for Sangha). It is injected as a script the
   first time a town is wanted, never bundled: four megabytes most
   sessions never need.
   ============================================================ */
import type { Triple } from "./sangha-i18n";
import { fail, okv, type Result } from "./sangha-supabase";

export type Town = { name: string; admin: string; cc: string; lat: number; lon: number; tz: string };

type GazRow = { name: string; lat: number; lon: number; admin: string; country: string; countryCode: string; tz: string };
type Gaz = { count: number; search(q: string, limit?: number): GazRow[]; nearest(lat: number, lon: number): GazRow | null };

declare global { interface Window { STUTI_GAZETTEER?: Gaz } }

let loading: Promise<boolean> | null = null;
export function gazLoad(): Promise<boolean> {
  if (typeof window === "undefined") return Promise.resolve(false);
  if (window.STUTI_GAZETTEER) return Promise.resolve(true);
  if (!loading) {
    loading = new Promise<boolean>((resolve) => {
      const s = document.createElement("script");
      s.src = "/stuti-gazetteer.js";
      s.async = true;
      s.onload = () => resolve(!!window.STUTI_GAZETTEER);
      s.onerror = () => { loading = null; resolve(false); };
      document.head.appendChild(s);
    });
  }
  return loading;
}

const toTown = (r: GazRow): Town => ({ name: r.name, admin: r.admin || "", cc: r.countryCode, lat: r.lat, lon: r.lon, tz: r.tz });

export async function gazSearch(q: string, limit = 20): Promise<Town[]> {
  if ((q || "").trim().length < 3) return [];
  if (!(await gazLoad()) || !window.STUTI_GAZETTEER) return [];
  return window.STUTI_GAZETTEER.search(q, limit).map(toTown);
}

export async function gazNearest(lat: number, lon: number): Promise<Town | null> {
  if (!(await gazLoad()) || !window.STUTI_GAZETTEER) return null;
  const r = window.STUTI_GAZETTEER.nearest(lat, lon);
  return r ? toTown(r) : null;
}

const round2 = (n: number) => Math.round(n * 100) / 100;

/* One browser position, rounded to two decimals inside the callback before
   any other variable holds it: the exact point never leaves this function. */
export function gazLocate(): Promise<Result<Town>> {
  return new Promise((resolve) => {
    if (typeof navigator === "undefined" || !navigator.geolocation) {
      resolve(fail("Your browser did not share a position. Pick a town instead."));
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const lat = round2(pos.coords.latitude);
        const lon = round2(pos.coords.longitude);
        gazNearest(lat, lon).then((t) => {
          resolve(t ? okv(t) : fail("No town was found near this position. Pick a town instead."));
        });
      },
      () => resolve(fail("Your browser did not share a position. Pick a town instead.")),
      { enableHighAccuracy: false, maximumAge: 600000, timeout: 15000 },
    );
  });
}

/* the same key sangha_town_key() makes on the server */
export function townKey(t: Pick<Town, "name" | "admin" | "cc">): string {
  return (t.name.trim().slice(0, 120) + "|" + (t.admin || "").trim().slice(0, 120) + "|" + t.cc.toUpperCase()).toLowerCase();
}

export function gazKm(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const toRad = Math.PI / 180;
  const dLat = (lat2 - lat1) * toRad, dLon = (lon2 - lon1) * toRad;
  const a = Math.sin(dLat / 2) ** 2 + Math.cos(lat1 * toRad) * Math.cos(lat2 * toRad) * Math.sin(dLon / 2) ** 2;
  return Math.round(2 * 6371 * Math.asin(Math.min(1, Math.sqrt(a))) * 10) / 10;
}

export function townLabel(t: { town: string; admin: string; cc: string }): string {
  const parts = [t.town];
  if (t.admin) parts.push(t.admin);
  if (t.cc && t.cc.toUpperCase() !== "IN") parts.push(t.cc.toUpperCase());
  return parts.join(", ");
}

export const GAZ_CREDIT: Triple = {
  roman: "Towns from GeoNames, CC BY 4.0",
  deva: "नगर GeoNames से, CC BY 4.0",
  telugu: "ఊర్లు GeoNames నుండి, CC BY 4.0",
};
