---
name: stuti-telugu-anusvara-first
description: Telugu field writes homorganic nasal conjuncts as anusvāra with NO bracketed conjunct (brackets removed corpus-wide 27 Oct 2026); Devanāgarī and IAST keep the conjunct.
metadata:
  type: feedback
---

In the Telugu field, a homorganic nasal conjunct is written with anusvāra and the conjunct is
**not** printed: `శంకర`, `మంత్రో`, `సంగ్రామే`. The bracketed form of 13 Sep 2026 —
`శంకర(శఙ్కర)` — was dropped on the user's ruling of 27 Oct 2026.

**Why:** the conjunct spelling is correct but many Telugu readers cannot read it at a glance,
and the corpus is read by elders reciting, not by scholars. The brackets were meant to keep the
printed conjunct visible, but they crowded the line, and a word that also carries a compound
hyphen ended up with two editorial marks on it. Nothing is lost, because the conjunct is fixed
by the consonant after the anusvāra: `ం` before `క` can only be `ఙ్`.

**How to apply:** only convert a nasal homorganic with the following stop, and only when it is
not already inside a larger cluster (`శార్ఙ్గ` stays). Geminates and non-homorganic clusters
(`అన్న`, `పాన్పు`, `హనుమాన్జీ`, `నృసిమ్హ`) are never converted. Devanāgarī and IAST are
untouched. This is orthography, not a variant reading, so it needs no witness and no
`Recension note` line — see [[stuti-never-merge-files]], which does not apply to it. Full rule
in stotras/CLAUDE.md under "Telugu — anusvāra, no brackets".

`bin/strip_anusvara_brackets.py` did the removal: 3,020 brackets from 649 files, each proved to
be the convention (its content must be the conjunct spelling of exactly the text kept before
it) before being dropped. 29 files still hold brackets that failed that proof — real variants
like `ఇద్దరు(ఇద్దఱు)` and `అండజుని(బ్రహ్మను)`, and mistaken conversions like `నృసింహ(నృసిమ్హ)`
and `అహం(అహఙ్)` which are errors in the Telugu awaiting a ruling. A round bracket in a Telugu
field is therefore still meaningful; never sweep them blindly.

`bin/dev2tel.py` now defaults to the bracket-free form (`anusvara_only`); `anusvara_first` is
kept because it is how the bracketed spelling is derived if ever wanted. `bin/audit.py` imports
these once at startup: after editing `dev2tel.py`, `telugu_anusvara.py` or `reader_view.py`, the
audit server must be restarted or it keeps serving the old code. Edits to the `.txt` files need
no restart.
