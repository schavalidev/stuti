# Gloss workflow runs, S117 (26 Dec 2026)

A usage limit stopped these runs at about 20:25 IST. When the limit lifts, run Workflow again
with the same scriptPath and args and with `resumeFromRunId`. A resume works only from the
session that started the run (S117). From any other session, relaunch the same args instead.
A file already saved in `meanings/` is skipped only by a resume, so a fresh relaunch should
leave out the numbers already done; `ls meanings/<folder>` gives them.

Script `mbh-gloss-folder.js` takes {folder, names}. Script `mbh-gloss-model.js` takes
{folder, from, to, model:"opus"}. Both live in the session's workflows/scripts directory.

| run id | script | args |
|---|---|---|
| wf_efbf096b-73d | folder | 01_adi 003–117 |
| wf_b137fe5f-904 | folder | 01_adi 118–233 |
| wf_ed1f6337-707 | folder | 01_adi 002 (glossed; the check stage was cut off) |
| wf_b151ebde-2c3 | model | 02_sabha 1–81 |
| wf_86aa923a-cad | model | 03_vana 1–105 |
| wf_3b96c49c-729 | model | 03_vana 106–210 |
| wf_46e362bb-7b9 | model | 03_vana 211–315 |
| wf_8e401fc5-f74 | model | 04_virata 1–72 |
| wf_33b8341f-1a1 | model | 05_udyoga 1–98 |
| wf_605b30ea-d36 | model | 05_udyoga 99–196 |
| wf_4e83ce7e-46e | model | 06_bhishma 1–123 |
| wf_1595628a-a38 | model | 07_drona 1–101 |
| wf_24c71069-c88 | model | 07_drona 102–202 |
| wf_8443b40e-531 | model | 08_karna 1–96 |
| wf_e2814876-0d4 | missing-verses | 16 batches in the scratchpad miss/ folder |

Glossed before the stop (JSON files in meanings/): Ādi 135, Sabhā 23, Vana 79, Virāṭa 21,
Udyoga 4, Bhīṣma 1. Some of these were glossed but not yet checked. A resume re-runs only the
calls that did not finish.
| wf_ad02bf80-1e6 | model | 09_shalya 1–65 |
| wf_f2e13f6a-03e | model | 12_shanti 1–122 |
| wf_a885c749-9c6 | model | 12_shanti 123–244 |
| wf_51ebdbed-368 | model | 12_shanti 245–365 |

Correction: the runs were not stopped. "You've hit your usage limit" refused a few agents in a
burst, and those agents failed one by one while the rest went on; a resume re-runs only them.
Śalya and Śānti were started at about 20:30 IST.

## Paused 26 Dec 2026 (S117), on the user's word

All runs stopped. To carry on from this session, resume by run ID with the same args (finished adhyāyas come from cache). From a new session, relaunch with the same script and drop the numbers already in `meanings/<folder>/`.
Stopped mid-run: Karṇa 1–96 (wf_8443b40e-531), Bhīṣma 1–123 (wf_4e83ce7e-46e), Vana 106–210 (wf_3b96c49c-729), Vana 211–315 (wf_46e362bb-7b9), Droṇa 1–101 (wf_1595628a-a38), Ādi 118–233 (wf_b137fe5f-904).
Not yet resumed: Udyoga 99–196 (wf_605b30ea-d36), Droṇa 102–202 (wf_24c71069-c88), Śānti ×3 (wf_f2e13f6a-03e, wf_a885c749-9c6, wf_51ebdbed-368), Ādi 002 (wf_ed1f6337-707), missing verses (wf_e2814876-0d4, 5 batches failed).
Not started: Sauptika, Strī, Anuśāsana, Āśvamedhika, Āśramavāsika, Mausala, Mahāprasthānika, Svargārohaṇa. Ādi 001 held back.
After meanings: structure.py fix for split verses and prose (Ādi 3), apply_missing.py, then write_files.py, lint, reader_view --audit.

## Paused 27 Dec 2026 (S117), second pause

Done since the first pause: Karṇa (95/96), Vana, Udyoga, Droṇa, Śānti, Ādi 118–233, Sauptika, Strī, Mausala, Āśramavāsika, Mahāprasthānika, Svargārohaṇa.
Stopped mid-run: Anuśāsana 1–84 (wf_01af8eba-763), Anuśāsana 85–168 (wf_3003f98c-61b), Āśvamedhika 1–92 (wf_dbcecbe7-f8c);      167 and       91 files saved so far. Resume by run ID with args {folder, from, to, model:"opus"}.
Still open: one Karṇa adhyāya, Ādi 001, missing verses (wf_e2814876-0d4), then the structure fix, apply_missing.py, write_files.py, lint and audit.
