# Festival and vrata day audit — S110, 11 Dec 2026

All 167 dated entries were checked against the śāstra rule and against published dates for 2026, 2027 and 2028. The brief is in `brief.md`, the inventory with the app's own dates in `inventory.txt`, and the findings, one block per entry, in `out-00.txt` to `out-05.txt`. Nothing in the app has been changed yet.

## Totals

Entry-years compared: 336 MATCH, 102 DIFF, 37 UNVERIFIED. About one dated day in five is wrong.

## Where the dates came from

Drik Panchang (New Delhi, and Hyderabad where it was read) answered only the first few requests. After that it showed a reCAPTCHA page, which was not bypassed. The other dates come from Prokerala (Ujjain and Hyderabad), mPanchang (Hyderabad), TTD and Sringeri pages, and the engine's own tithi times. Some dharmaśāstra rules (the Vijayadaśamī aparāhṇa tie-break, the yugma rule, saṅkrānti puṇyakāla) are cited from memory, not from a fetched text. Check each of these against the text while implementing.

## The faults, by cause

1. **Lost tithi (kṣaya).** When the wanted tithi touches no sunrise, `lunar()` moves to the next civil day. The rule keeps the day the tithi begins. Examples: Ugādi and Vasanta Navarātri 2026, Navarātri 2027, Lalitā Jayantī 2027, Śaṅkara Jayantī 2027, Hartālikā and Svarṇa Gaurī 2028, Annapūrṇā Jayantī 2026, Lakṣmī Jayantī 2028, Rāhu janma 2028, Varāha Jayantī 2028.
2. **The kāla is read at sunrise when the rite needs another time.** 154 of the 167 entries use sunrise. Each rite needs its own time of day:
   - madhyāhna: Rāma Navamī, Ṛṣi Pañcamī, Lalitā Pañcamī, Bhīṣmāṣṭamī;
   - aparāhṇa: Vijayadaśamī, Mahālaya Amāvāsyā;
   - pradoṣa: Dhanatrayodaśī, Govatsa Dvādaśī, Kārtika Pūrṇimā, Paraśurāma Jayantī;
   - evening: Nṛsiṁha, Kalki and Kūrma Jayantī;
   - niśītha: Śarad Pūrṇimā (Kojāgara), Vaikuṇṭha Caturdaśī, Kālabhairava Jayantī;
   - moonrise: Saṅkaṣṭa / Sakaṭa Caturthī, Karvā Cauth, Atla Taddi, Annapūrṇā and Lakṣmī Jayantī;
   - pūrvāhṇa: Akṣaya Tṛtīyā, Vasanta Pañcamī.
   `governed()` also tests a single moment, not whether the tithi covers the kāla window. It has no rule for "both days" or "neither day".
3. **Smārta ekādaśī.** When the ekādaśī touches neither sunrise, or the day is a trisparśā, the app takes the gauṇa (vaiṣṇava) day where the smārta day is the first. Examples: Yoginī 2026, Kāmikā 2027, Kāmadā 2028, Utpannā 2028, Pauṣa Putradā 2027, Utthāna 2026.
4. **Fixed spans.** The multi-day spans have a fixed length that ignores their own tithis:
   - Pitṛ Pakṣa (15 days);
   - Śarad Navarātri (10);
   - Vasanta, Śyāmalā and Vārāhī Navarātri (9 each);
   - Bathukamma (9);
   - Dīpāvali (5, beginning 2 days before). It misses Yama Dvitīyā on 11 Nov 2026.
5. **Saṅkrānti day.** A night transit is not given its puṇyakāla day. Examples: Karka 2026, Tulā 2026, Meṣa 2028, Kanyā 2028, Dhanu 2028.
6. **Missing dates.** The app shows no date at all for Yama-aṅgāraka (2026–2028) or for Yama Dīpāvali / Diwali Snāna 2026.
7. **Wrong determinant.** Sarasvatī Āvāhana is set by Mūla nakṣatra, but the app uses Saptamī.

## Needs the user's ruling

- **Varalakṣmī 2026:** Drik keeps it on Pūrṇimā, Friday 28 Aug; Telugu panchāṅgas give 21 Aug.
- **Māgha Snāna:** it starts on Pauṣa Pūrṇimā in the śāstra and Drik, against Māgha śukla pratipadā in the Telugu amānta reckoning.
- **Bathukamma 2026:** the Telangana schedule says 18 Oct, but Durgāṣṭamī is 19 Oct.
- **Gāyatrī Jayantī:** no source gives Śrāvaṇa Śukla Ekādaśī, which is the app's rule.
- **Gaṅgā Daśaharā 2026:** kept in adhika or in nija Jyeṣṭha?
- **Bhavānī Dīkṣā:** it should run Kārtika to Mārgaśīrṣa, not from Vijayadaśamī.
- **Balarāma Jayantī:** Hal Ṣaṣṭhī or Bhādrapada śukla ṣaṣṭhī?
- **Annamācārya Jayantī 2026:** TTD keeps 2 May; the app gives 1 May.
- **Gāyatrī Jayantī (Jyeṣṭha form), Hayagrīva Jayantī, Subrahmaṇya Ṣaṣṭhī:** the kāla is still unestablished.

## Next action

Write one day-selection routine in `stuti-vrata-data.js`. It should:
- test whether the tithi covers the kāla window, with explicit rules for both days, neither day, kṣaya and vṛddhi;
- give each entry its kāla from the findings;
- end each span on its own end tithi.

Then re-measure 2026–2035 and fetch Drik slowly (one page every 10 s or more) once the rate limit clears.
