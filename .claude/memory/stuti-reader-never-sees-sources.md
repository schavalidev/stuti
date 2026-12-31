---
name: stuti-reader-never-sees-sources
description: "The reader must never be shown the source information; sourcing lives only in the editorial fields, and bin/reader_view.py is the allow-list that enforces it."
metadata:
  type: feedback
---

**User, 2026-09-12: "i dont want user to see the source information ever."** Said after asking
whether a `Source / recension` parenthesis naming two transliterators would reach the reader.

**Why:** the app is for people reciting these texts. Where a text came from, which editions were
compared, who transliterated it and what was corrected is apparatus for whoever works on the
corpus. It also carries real risk: a wrong sentence in a provenance field reaches a reader as a
claim about the text, and can name real people as having supplied something the file does not have.

**How to apply:**
- **Reader-facing:** `Title`, `Devanāgarī`, `Telugu`, `Language`, `Type`, `Author`, `Blurb`,
  `Sections`, the count fields, and the verse units.
- **Withheld, always:** `Source / recension`, `Recension note`, `Recension / śākhā`,
  `Recension / paddhati`, `Independent collation`, `Not collated`, `Accent`, `Note`, and the rest
  of the editorial fields. The list and the reason are in the repo-root `CLAUDE.md`.
- Keep sourcing **out of the reader-facing fields when authoring**. No URL, press, site name or
  collation result in `Title`, `Author`, `Blurb`, `Sections` or a count.
- `python3 stotras/bin/reader_view.py <file>` gives the reader's view; `--audit` lists every reader
  field that still carries sourcing. Run it after authoring.
- **Known debt (2026-09-12): 597 occurrences in 418 files**, mostly `Author`, `Verse count`,
  `Sections` and `Blurb`, written before this rule. Cleaning them means editing other sessions'
  files, so it needs the user's word first — see [[stuti-never-merge-files]].

30 Dec 2026 (S122): user made it strict and app-wide, not only corpus — no source, edition, website, compiler or reviewer name anywhere a reader looks (about, guides, proof line, sources lists). Rule now in CLAUDE.md. Exception: public/legal/attributions.html (licences).
