---
name: stuti-sourcing-authority
description: "For the Stuti stotra corpus, Gita Press is the ultimate authority; stotranidhi.com is a base text only and every text must be collated against Gita Press (or GRETIL) before writing"
metadata: 
  node_type: memory
  type: feedback
  originSessionId: 6bdfbb74-4acc-44e1-a304-52a12d7f79d8
  modified: 2026-09-08T06:08:38.975Z
---

On the Stuti Sanskrit corpus, never let stotranidhi.com be the only source for a text. It is a
convenience/base text; the authority should be the standard printed edition — **Gītā Press,
Gorakhpur** where one exists — or a scholarly digital edition such as GRETIL.

**Why:** the user raised this unprompted on 2026-09-08 mid-task ("just remember stotranidhi
should not be our only source... get to the most authentic ones... gita press if that is it")
after seeing that the Durgā Saptaśatī cross-check I had set up was stotranidhi-vs-stotranidhi
(the same site's Devanāgarī, Telugu and IAST pages). That catches transcription slips only,
never editorial ones. It is a real concern, not a stylistic preference: the Bhagavad Gītā round
found stotranidhi printing obligatory sandhi wrong (`तद्ज्ञानं` for `तज्ज्ञानं`) at 13.17 and
18.20, caught only because two independent editions were collated.

**How to apply:** the rule is written into `CLAUDE.md` at the repo root and into the "Sourcing
chain" section of `stotras/AUTHORING_QUEUE.md`, so it loads automatically in future sessions —
prefer editing those over re-deriving it. In the file's `Source / recension` field, name the
witnesses actually compared and be explicit when a cross-check was weak (same site, other
script) rather than letting it read as a real collation. Related: [[stuti-corpus-format]].

**Reaffirmed and sharpened 2026-09-08** — the user's words: *"gita press is ultimate source."*
So Gītā Press is not merely one acceptable authority among several; it **outranks** every web
source, and GRETIL is the fallback where no Gītā Press edition exists.

**Accessing it.** Gītā Press is an authority for *readings*, not a bulk-crawl source:
gitapress.org sells print, and its `/ebook` portal is JS-rendered with no free full text. Use
archive.org scans (`creator:"Gita Press"`), which carry a `_djvu.txt` OCR beside the PDF. Fetch
that OCR via the `server` + `dir` fields from `https://archive.org/metadata/<id>` — the plain
`/download/` path 404s on the Devanāgarī filenames these items use. OCR of Devanāgarī drops
occasional lines, so treat a missing entry as an OCR gap until checked against the page image.

Key volumes located: **Śatanāma Stotra Saṅgraha** (Gītā Press code 1850, archive.org id
`20240905_20240905_1156`) — 40 aṣṭottaraśatanāma stotras, each printed *with* its nāmāvalī and a
stated Purāṇa/Tantra attribution; also Stotra Ratnāvalī, Devī Stotra Ratnākara, Śiva Stotra
Ratnākara, Sahasranāma Stotra Saṅgraha, and Nitya Karma Pūjā Prakāśa.

**Proved out 2026-09-08 (third round).** The user supplied the actual Gītā Press *Durgā Saptaśatī* as a
PDF. Collating the 16 finished files against the **printed book** rather than its archive.org OCR
reversed one adopted reading (2.60 शैलानुकारिणः → **श्येनानुकारिणः**, the OCR having turned श्येना into
शैला), corrected 40 more, found the Prādhānika Rahasyam missing a whole verse (29 → 31), and revealed
that Gītā Press prints **a dhyāna before every adhyāya** where our web source had only three. Front
matter is the blind spot: GRETIL carries only the Purāṇa's verses, so viniyogas and dhyānas had never
been collated at all. **Working rule: an archive.org OCR of a Gītā Press book is good enough to locate
a disputed reading, never to settle one — get the page image.** Two further specifics worth keeping:
its chapter-end tallies (उवाच/अर्धश्लोकाः/श्लोकाः/एवमादितः, with a cumulative running total) let the
edition audit its own verse division, and it prints supplementary lines **inside round parentheses** to
mark material outside the canonical verse count.

**Refined 2026-09-08 (fifth round) — an embedded PDF text layer outranks the page image.** The rule
above ("get the page image") was written against *OCR*, and stands for OCR. It does not apply to a
PDF that carries a real **embedded text layer**: those are the typesetter's own characters, lossless
and mechanically checkable, and are strictly better evidence than reading ink by eye. The Gītā Press
*Sundarkāṇḍ* (code 1349) has one, in the legacy **Chanakya** 8-bit encoding; decoding it yielded the
whole 112,603-character volume at 0 unresolved glyphs. The Saptaśatī PDF has none, which is why that
text genuinely required page images. **So: run `pdffonts` and `pdftotext` on any Gītā Press PDF before
assuming it must be read by eye.** Chanakya recurs across Gītā Press typesetting, so a decoder is reusable.

**The transferable lesson is about verification, not fonts.** Two layers were used, and the second
caught what the first *structurally cannot*:
1. Decode everything, then hunt for Devanāgarī that cannot exist (two mātrās adjacent, mātrā after
   virāma). This catches a wrong glyph in every word at once — it found `@`=ञ्च not द्म, `î`=ज्ज not ्थ,
   `C`=ष्ट not ःख, `è`=भ् not ज.
2. Collate against a genuinely independent witness. This found five further errors that (1) could never
   see, **because the wrong output was itself a legal word** — e.g. `®` is a combined `िं` glyph, and
   getting it wrong turned सिंधु/तेहिं/करहिं into plausible-looking nonsense; `Ô` is a silent stem marker,
   not म, so रघुपुङ्गव silently gained a म.
   **A well-formedness check cannot validate a substitution cipher; only a second witness can.**
   This is the same failure mode as the 2.60 शैला/श्येना reversal: a plausible reading is more dangerous
   than an obviously broken one, because nothing internal flags it.

**Also, and separately: do not trust a filename.** A second PDF supplied in the same session, titled
"Sundar Kand ... Gita Press Gorakhpur", was not a scan at all but a botched legacy→Unicode conversion —
2,384 malformed sequences (2.27% of characters), with सिंधु, लंका and पृथ्वी occurring zero times. The
Gītā Press name on a file says nothing; check the artefact.

**Repo note:** `stotras/` is edited by more than one process. A file count taken at the start of a
session may not hold at the end — two aṣṭottara files appeared mid-render on 2026-09-08 from an
unrelated workstream. Verify counts with `find` before asserting a total reconciles.

**Sharpened again 2026-09-08 (sixth round), and this one corrects the round above.** Decoding the
*Sundarkāṇḍ*'s front matter — Sanskrit, where the kāṇḍa is Awadhi — exposed six more Chanakya glyphs the
Awadhi verse never exercises: `A`=्न, `Û`=न्न्, `T`=ञ्ज, `s`=ह्य, `q`=ह्न, and `Ì`, which is a **combined
reph-plus-i-mātrā**, not a bare reph. Five of the six had already been written into finished files
(अगिन for अग्नि, प्रसन्ना for प्रसन्न, मर्द for मर्दि, हर्षत for हर्षित). Two lessons:

1. **Decode the whole artefact before trusting any part of it.** A glyph table validated on one register
   of a book is not validated on the book. Sanskrit conjuncts do not occur in Awadhi verse, so the front
   matter and the ritual apparatus were the only pages that could have caught these — and they were the
   pages left for last. Decode *everything* first, sweep for malformed sequences across the whole volume,
   and only then start writing files.
2. **"The print is the authority" is a rule about readings, not about your pipeline.** The independent
   witness *did* flag भिन्न/प्रसन्न and I dismissed it as orthographic noise, invoking Gītā Press's
   authority; a subagent explicitly diagnosed प्रसन्ना as a decoding artefact and I overruled it on the
   same grounds. Both were right. When a second witness disagrees about one vowel, that is evidence about
   the decoder as much as about the text — **go back to the raw bytes for the disputed word.** It costs a
   minute. The authority rule applies once you are sure the bytes in front of you are the print's.

Also: `bin/recount.py` was double-counting nested rows (`rama/sundarkand/` inside `rama/`), so the corpus
TOTAL had been overstated by 12. Fixed to count each file against the longest matching row path.

**Extended 2026-09-12 — `creator:"Gita Press"` on archive.org is uploader metadata, not a fact.**
The search recipe above (`creator:"Gita Press"`) returns items that are not Gītā Press books. The
item `NmAB_purush-sukta-and-shri-sukta-gita-press` is catalogued that way and even carries the name
in its identifier, but its own closing colophon names **Master Khelāṛīlāl, Kachauri Gali, Banaras
City**, printed at the "Jaj Printing Works" — a Banaras lithograph, not a Gītā Press imprint. An
earlier session had already cited it as Gītā Press in `veda/README.md` and `PROJECT_TRACKING.md`.
**So: before writing "Gītā Press" into a `Source / recension` field, read the volume's own colophon
page** — usually the last leaf, and usually legible in the OCR even when the body text is not. This
is the same lesson as "do not trust a filename" one step earlier in the chain: the catalogue record
is written by the uploader, and eGangotri-sourced items are bulk-catalogued by collection.

Practical consequence for that text: **no Gītā Press edition of the Mādhyandina Puruṣa Sūkta has
been located**, so the authority rule did not govern `veda/madhyandina/`, and the witnesses used
were TITUS (scholarly, accented IAST), sa.wikisource (accented Devanāgarī, Uvaṭa–Mahīdhara) and the
Khelāṛīlāl print. Related: [[stuti-sakha-beats-gita-press]], [[stuti-stotranidhi-ascii-colon]].

**Two smaller things worth carrying.** (1) **TITUS has the accented Vājasaneyi Saṁhitā
(Mādhyandina)** at `titus.uni-frankfurt.de/texte/etcs/ind/aind/ved/yvw/vs/vs0NN.htm` — one file per
adhyāya, accented IAST, fetchable with a plain GET. GRETIL lists the same text as "not available at
present", so TITUS is the one to reach for. (2) **The ASCII-colon-for-visarga habit is not
stotranidhi's alone** — sa.wikisource does it too (12 colons in VS 31). Map `:` → `ः` on any
Devanāgarī page before diffing. And when collating IAST against Devanāgarī, strip the *accent*
marks only: stripping all combining marks also removes the macron, so `vyāttam`/`vyāttām` reads as
agreement. That mistake hid two real variants until the collation was re-run.
