---
name: stuti-corpus-text-reaches-reader
description: "A new corpus text only reaches the reader if its Title and shelf match the app catalogue's existing seed tile — check stotra-index-data.ts before choosing a title."
metadata:
  node_type: memory
  type: project
  originSessionId: e809ee14-1273-4703-b0e8-3fe3da9cb903
  modified: 2026-12-28T13:44:09.136Z
---

**Writing a corpus file is not the same as the text reaching a reader.** The app's catalogue
(`stuti-app/src/stotra-index-data.ts`) often already carries a tile for a text that has not been
written — a title, its Devanāgarī and Telugu, and its author, with nothing behind it. A corpus row
bridges onto that tile only when **both** match:

- **the shelf** — `deity`, which `build_corpus.py` takes from the top folder (`veda/` → `itara`)
  unless the header carries a `Shelves:` field, which is authority and **adds** to the folder's shelf;
- **the title** — compared by `normTitle` in `stuti-app/src/stuti-data.ts`, which cuts the title at the
  first `(`, strips diacritics, drops `stotra`/`stotram` and removes everything but a–z.

Mismatch on either and the catalogue tile stays empty while the new text appears as a separate tile
on the folder's own shelf. Caught on 28 Dec 2026 (S120): ṚV 10.75 was written as "Nadī Sūktam" under
`veda/rigveda/`, so it sat on `itara` while the catalogue's "Nadī Stuti Sūktam" tile on the `nadi`
shelf stayed empty. Fixed by taking the catalogue's title (which is also the anukramaṇī's own name,
नदीस्तुतिः) and adding `Shelves: nadi`.

**So: before choosing a Title, grep the catalogue for the text.** The name the app already uses is
usually well attested, and matching it costs nothing.

Two more things that are not finished when the file is written:

- The app fetches the corpus from `corpus.stutiapp.com`, so a new text reaches devices only after
  `stuti-app/tools/sync-corpus.mjs` runs. **The four R2 credentials are not in the session
  environment**, so that upload is the user's own step, and it is a publish — ask, never run unasked.
- `corpus/` is gitignored build output. A build writes new immutable-by-name files for every text
  whose hash moved, so "wrote 2573 new text files" after one addition is normal and is not drift
  you caused.

Related: [[stuti-corpus-delivery-state]], [[stuti-two-text-lineages]], [[stuti-reader-never-sees-sources]],
[[stuti-suktas-carry-accent]].
