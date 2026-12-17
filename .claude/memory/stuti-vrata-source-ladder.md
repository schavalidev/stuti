---
name: stuti-vrata-source-ladder
description: "The vrata corpus is for a South Indian Telugu reader, so the base text is the Telugu prints (Āru Vratālu 1999) and the Sanskrit nibandhas are witnesses only; Gītā Press and GRETIL publish no vrata vidhāna at all."
metadata:
  node_type: memory
  type: reference
---

For **vrata vidhāna** the corpus's usual ladder does not apply, and this was measured on
2026-09-12 rather than assumed.

**Gītā Press is not the authority for this genre, because it does not publish it.** Verified:
`creator:"Gita Press"` yields only three vrata items, all *Vrat Paricay* (best id
`vrata-parichaya` — 465,115 Devanāgarī chars, **zero** Latin OCR noise), and that book is a
Hindi month-by-month calendar with the kathās in Hindi prose, not a Sanskrit pūjā-krama. *Nitya
Karma Pūjā Prakāśa* (`nitya-karma-puja-prakash-gita-press-gorakhpur`, 370,963 deva, zero Latin)
contains **15 occurrences of व्रत in the whole volume**, and the only substantive one is a
back-matter advertisement for book code 1367. GP's vrata line is kathā booklets in Hindi
(1367 Satyanārāyaṇa, 1162 Ekādaśī, 2217 Gujarati). So this is a sibling of
[[stuti-sakha-beats-gita-press]]: not a weaker GP witness — no GP witness.

**GRETIL is empty for this genre too.** No Nirṇayasindhu, Dharmasindhu, Hemādri, Vratarāja or
Vratārka; nearest is Mitramiśra's *Vīramitrodaya: Samayaprakāśa*. **A trap to know:** GRETIL's
`Nityakarmapujavidhi` is a **Buddhist** text from the Sanskrit Buddhist Canon Input Project, and
its title makes it look like exactly what this corpus wants.

**The authority is the vrata-nibandha layer, all on archive.org:**

- **Vratarāja** of Viśvanātha — the standard compendium of the genre, and the one that actually
  covers the queued vratas. `yrym_vrata-raja-...bhikushastri-hardikar...` (Pune 1892,
  1,476,612 deva, 12K Latin) and `onfy-vrataraja-...khemraj...` (Mumbai 1897, 1,001,367 deva,
  19K Latin, plus a `_text.pdf`). Grep-confirmed present: Siddhi-Vināyaka, Saṅkaṣṭa Caturthī,
  Kedāreśvara, Ṛṣi Pañcamī, Nāga Pañcamī, Varalakṣmī, Ananta.
- **Hemādri, Caturvarga-cintāmaṇi, Vrata-khaṇḍa** (Bibliotheca Indica) —
  `chaturvargachintamanihemadriyajneshvarasmrtiratnakamakhyanathatarkaratnavol2part1vrataasiatic_2_252_x`,
  901,725 deva, **zero Latin noise and genuinely word-spaced**: the best-decodable Sanskrit
  vrata authority, and the oldest (13th c.).
- **Dharmasindhu** (Nirnaya Sagar 1888) `dharmasindhubykashinathupadhyaya1888nirnaysagarpress_498_a`
  — 783,676 deva, zero Latin. **Nirṇayasindhu** (Chowkhamba 1930)
  `zajy-nirnayasindhu-with-commentary-of-krishnam-bhatta-b` — 894,696 deva but 85,876 Latin and
  visibly garbled. These two govern *when* a vrata falls, which is the amānta/pūrṇimānta question.

**Two decodability traps, both measured.** (a) Every one of these is a **scriptio-continua
lithograph** — the OCR runs words together (`शुकतपक्षेतपंचम्यामिषेमासि`), so a word-boundary
search fails and page images are needed to settle a reading. Strip whitespace from both sides
before grepping. (b) **Per-vrata booklets are page images only.** The Sanskrit Satyanārāyaṇa
kathā from Skanda Purāṇa Revā-khaṇḍa (`kkbw_satyanarayana-vrata-katha-reva-khanda-...`) yields
**2,140 Devanāgarī chars out of a 23 MB PDF** — an OCR failure, not a short book. Telugu
`vrata-kalpamu` booklets (`VrathaRathnakaramu1`, `VINAYAKAVRATAKALPAMUVRATARATNAKARAMU`,
`SreeVaralakshmiVrataKalpamu`) decode to garbled Telugu — structural witnesses for the order of
services, never transcription sources.

**Satyanārāyaṇa is absent from all four nibandhas**, which fits: it is a late devotional vrata
postdating Hemādri, attributed to the Revā-khaṇḍa. Its witnesses are that Purāṇa, GP code 1367,
and the Telugu/Śrīvaiṣṇava kalpamu prints (`srisatyanarayana023975mbp`, Vānamāmalai
Varadācāryulu).

**Unrelated find worth keeping:** TTD's catalogue has **no vrata volume**, but it does publish
*Nityānusandhānam* in separate **Tenkalai** and **Vaḍakalai** recensions, plus *Sakaladevatā
Pūjāvidhānam* — which is the independent witness `puja/vaishnava/01` currently says it lacks.
Portal: `ebooks.tirumala.org`. See [[stuti-sourcing-authority]] and [[stuti-purana-source-witnesses]].

---

**Re-ranked 2026-09-12, and this is the operative version.** The user stated the audience for the
vrata corpus: **South Indian, Telugu.** Every one of the five nibandhas above is a Bombay, Pune,
Banaras or Bengal lineage. They stay the genre's compendia but become **witnesses, not base text**
— a vrata is an observance somebody keeps, and building it on Vratarāja hands a Telugu worshipper a
rite that is not theirs.

**Tier 1, the base text: `snmc-aaru-vratalu-pandita-parishkrutamu-telugu-and-sans`** — *Āru
Vratālu*, Rajahmundry 1999, Gollapudi Veeraswamy Son; second scan `nkoi-aru-vratalu-...`. 97,850
Telugu characters, **clean OCR**, Sanskrit in Telugu script, with the articles list and the toram.
Six vratas from its own contents page: **Vināyaka, Sarasvatī, Varalakṣmī, Ananta Padmanābha,
Kedāreśvara, Ratha Saptamī.** `VrathaRathnakaramu1` and `VrathaRatnakaramu2` are the **coverage
map** for the wider Telugu canon (they do have Satyanārāyaṇa and Maṅgaḷa-Gaurī) but their OCR is
broken — locate, then read page images.

**The generalisable lesson: print date predicts decodability better than language does.** A 1999
Telugu print OCRs cleanly where a 1917 Telugu lithograph does not, and the same holds for
Devanāgarī. Check the year before deciding a source is unusable — or usable.

**Tier 2: `smritimuktaphalam`** — Vaidyanātha Dīkṣita's *Smṛtimuktāphala*, 2,186,056 Devanāgarī
characters, **zero Latin noise**, the southern counterpart of Nirṇayasindhu and the cleanest
Sanskrit nibandha text located. **It is kāla-nirṇaya, not vrata-vidhāna** — 249 scattered व्रत and
no vrata-kāṇḍa. It is **not** Āpastamba-based, which was the obvious guess: it cites Kātyāyana 189
times against Āpastamba 79. Measure before labelling a South Indian nibandha by sūtra.

**The calendar is part of the rite.** Telugu months are **amānta**, North Indian **pūrṇimānta**, so
a kṛṣṇa-pakṣa vrata carries a different month name in each — Śivarātri is `फाल्गुन कृष्ण` in *Vrat
Paricay* and `మాఘ బహుళ చతుర్దశి` in the Telugu almanac, one night and two months. *Vrat Paricay*
supplies the convention to copy: `अमान्त आश्विन (कार्तिक) कृष्ण चतुर्दशी` — amānta first, the other
name in brackets, which is the bracket form `CLAUDE.md` already prescribes for word-level variants.

**The śākhā question does not arise for vrata, and that is measured.** *Āru Vratālu* declares no
sūtra and no śākhā — zero ఆపస్తంబ, zero తైత్తిరీయ, one కాత్యాయన — because vrata mantras are
Purāṇic ślokas and nāma-mantras, not Vedic recitation. **Never infer a śākhā for a vrata file.**
Paddhati and region still divide these texts. See [[stuti-sakha-beats-gita-press]] for the contrast:
that rule governs `vidhi/` and `veda/`, where the śākhā is declared in the abhivādana, and it simply
does not reach this genre.

---

**The Vratarāja has a whole chapter of weekday vratas (`वारव्रतानि`), and an earlier queue note
saying the Somavāra cycles were "not found" is wrong.** In `vrataraj-of-vishvanath-sharma-with-
bhasha-tika-by-madhavacharya-khemraj`: the Sunday Sūrya vrata of the Bhaviṣya Purāṇa at printed
pp. 884–887 (53 verses, a name of the sun for each month — Gabhasti in Śrāvaṇa, saktu cakes for
the naivedya, a cucumber at the arghya, vv. 25–26); the Somavāra pūjāvidhi and its Skanda Purāṇa
vrata from p. 896; the Aṣṭa-Somavāra and the **Ekabhukta Somavāra** vrata of the Bhaviṣya from
p. 908; then Maṅgala, Budha and Bṛhaspati. Both Monday forms name **Śrāvaṇa first** among the
months in which the vrata is taken up, on the month's first Monday. Used for the four app guides
filled on 22 Oct 2026 (S86). This book's own Hindi bhāṣā ṭīkā sits beside every passage and is
markedly cleaner than its Sanskrit OCR — read it as the book's control on itself.
