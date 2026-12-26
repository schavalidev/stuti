/* ============================================================
   SANGHA — the Anushtaanam catalogue
   public/catalogue.json is written by tools/catalogue-build.mjs from
   Anushtaanam's own text list; a circle or a sitting names a text by its
   id and title, and the title opens the reader there.
   ============================================================ */
import type { Lang, Triple } from "./sangha-i18n";
import { ANUSHTAANAM_URL } from "./sangha-supabase";

export type CatalogueText = { id: string; title: Triple; deity: string; hue: number };

let loading: Promise<CatalogueText[]> | null = null;
export function catalogueLoad(): Promise<CatalogueText[]> {
  if (!loading) {
    loading = fetch("/catalogue.json")
      .then((r) => (r.ok ? r.json() : []))
      .then((j) => (Array.isArray(j) ? (j as CatalogueText[]) : []))
      .catch(() => { loading = null; return []; });
  }
  return loading;
}

/* diacritics and case stripped, so "hanuman" finds Hanumān and "sri" finds Śrī */
const norm = (s: string) => s.normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

export async function catalogueSearch(q: string, lang: Lang, limit = 20): Promise<CatalogueText[]> {
  const needle = norm((q || "").trim());
  if (!needle) return [];
  const all = await catalogueLoad();
  const hits = all.filter((t) => norm(t.title.roman).includes(needle) || norm(t.title.deva).includes(needle) || norm(t.title.telugu).includes(needle));
  /* a match at the start of the title in the person's own language first */
  hits.sort((a, b) => {
    const sa = norm(catalogueTitle(a, lang)).startsWith(needle) ? 0 : 1;
    const sb = norm(catalogueTitle(b, lang)).startsWith(needle) ? 0 : 1;
    return sa - sb || catalogueTitle(a, lang).localeCompare(catalogueTitle(b, lang));
  });
  return hits.slice(0, limit);
}

export function catalogueTitle(t: CatalogueText, lang: Lang): string {
  return t.title[lang] || t.title.roman;
}

export function readerLink(textId: string): string {
  return ANUSHTAANAM_URL + "/#reader/" + textId;
}
