---
name: stuti-narayaniyam-sources
description: The Nārāyaṇīyam is written from Gītā Press 639, a phone scan with no text layer; GRETIL is the only other witness and it merges verses across two daśaka boundaries.
metadata:
  type: reference
---

`stotras/vishnu/narayaniyam/` — 100 files, 1034 verses, finished 20 Sep 2026. The folder's
`README.md` holds the full apparatus; these are the two things that cost time to discover.

- **Gītā Press code 639** (archive.org `0639_20230109`) is the authority and its PDF is a
  **phone photograph with no embedded text layer** — `Creator: Genius Scan`. There is nothing to
  decode, unlike the Chanakya-encoded Sundarakāṇḍa: the page image is the only route to the text,
  and the archive.org OCR can locate a verse but never copy one. Unpaginated colour plates shift
  the printed-to-scan page offset, so find a page, never compute it. See
  [[stuti-sourcing-authority]].
- **GRETIL `sa_nArAyaNabhaTTa-nArAyaNIya.xml`** is the only independent witness — no critical
  edition of this work exists. Its data entry is careless, and it **merges the last verse of
  daśaka 6 with the first of 7, and again at 36 and 37**, so its counts there are one short. The
  corrected witness table is cached at `bin/cache/narayaniyam_gretil.json` and
  `bin/narayaniyam_check.py` rebuilds instructions are in its header.
- The two commentarial editions (Bhaktapriyā, TSS 18, 1912; Bālabodhinī, 1957) are real witnesses
  whose OCR is unusable — the commentary swamps the verse. Page image only.
