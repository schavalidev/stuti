---
name: stuti-nomu-base-source
description: "The authentic base source for the nomu genre is Balantrapu Venkataravu's Strila Vrata Kathalu (Nomula Kathalu), Kalahasti Publications; it holds 98 nomulu and has a real PDF text layer."
metadata: 
  node_type: memory
  type: reference
  originSessionId: 4671b016-5415-4ece-94e6-c0158883d566
  modified: 2026-09-12T13:08:45.969Z
---

For **nomulu** (as distinct from the vrata genre, see [[stuti-vrata-source-ladder]]), the
authentic base text is **Bālāntrapu Vēṅkaṭarāvu, *Strīla Vrata Kathalu (Nōmula Kathalu)*,
Kālahasti Publications, Rajahmundry** (copyright 1946, from a 1914 registration). The user
confirmed it as authentic on 2026-09-12. Local copy:
`~/Downloads/స్త్రీల_వ్రత_కథలు_నోముల_కథలు_text.pdf`.

**It has a real embedded text layer** — `pdftotext` yields ~536 KB, no OCR pass needed. Do not
read it as page images.

Structure: three parts (ప్రథమ/ద్వితీయ/తృతీయ భాగము) of 33 kathas each, **98 nomulu** in total.
Each entry is a katha (sometimes a పాట instead of a story) followed by an `ఉద్యాపనము` paragraph.

Two gotchas found the hard way:

1. **The heading numerals are the one thing OCR reliably destroys.** Two headings vanish from a
   `grep '^[0-9]\+\.'` sweep — P1#1 మోచేటి పద్మము (మూగ నోము) and P1#23 వెలగల గౌరీ — and others
   come through as `3౦0.` or `94.`. Locate a missing section by its body text, never trust the
   numbering, and do not conclude a nomu is absent from the book because its heading did not match.
2. **Match entries to a library by hand, not by a normalised-Telugu matcher.** Orthographic drift
   between the book and any derived file is wide enough (పువ్వుల/పువ్వు, బచ్చల/బచ్చలి,
   కడుపుబెదరని/కడుపుకదలని, శాక/శోక) that an aggressive normaliser reported 28 false absences out
   of 98. Explicit mapping of ~100 entries is quick and correct.

**A blank duration field is often faithful, not a gap.** About a dozen kathas (గాజుల, గ్రామ
కుంకుమ, వెలగల, తవుడు, గుమ్మడి, బచ్చల, కైలాస, పెండ్లిగుమ్మడి, మారేడు దళము, సూర్యపద్మము,
కడుపుబెదరని, నందికేశ్వర) give a katha and an udyāpana and state no period at all. Do not supply
one. See [[stuti-never-merge-files]] on the general principle.

Where the book does state cadence it uses **ప్రతిదినము / నిత్యము / రోజును**, and it writes the
span as **ఒక ఏడాది**, never as a day count. The only numeral durations in the whole book are
మున్నూటరవై రోజులు in the Mūla Gaurī katha and the 360 ఆకులు/పోకలు of the Dampatula Tāmbūlamu
udyāpana. So "365 days" is not this tradition's wording for a year-long nomu.
