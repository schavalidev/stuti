# UI audit: roman interface, day theme (S102, 4 Dec 2026)

Evidence: `stuti-app/reports/ui-sweep/roman-day/` (198 screens, 61 flag groups, 142 text styles, no page errors), build f5014675. I read 50 screenshots: home, daily, calendar, settings, plans, practices, japa, search, both library lenses, eight deity books, eleven readers, ten vratas and both practices. Shot paths below are relative to `stuti-app/reports/ui-sweep/roman-day/shots/`.

Not repeated here: everything in `styles.md` (night colours, `--warn`, `--font-body`, the second month grid, time inputs, about 70 `title=` attributes, the type scale and radii). The sweep's `title-attribute` flags (the gear's "Read as" on 186 screens, the voice buttons, Learn by heart, the reader chips) are all part of styles.md fault 8.

"Design" means the file of the same name in `design_handoff_stuti/app/`. "This side" means a `@design` section of `stuti-app/src/stuti-app.css`, followed by `tools/mirror-to-design.mjs`.

## Findings

### 1. The search window's text field has collapsed to one letter
- **What**: In the search sheet the input is 7 px wide, so the placeholder shows only "S" and typed text has almost no room. Meanwhile there is empty space to the right of Done.
- **Where**: search, search-2 (`search.png`). The sweep flags `input.search-input` at 7×26.
- **Cause**: `.app:has(> .app-gearrow) .topbar { padding-right: 56px }` (`stuti-components.css:4335`) reserves the floating gear's slot, but it also reaches the bar inside `.sr-sheet`, which sits in the middle of the screen. Add `.browse { padding: 0 18px }` (544), and the field (icon, voice button, padding) cannot fit between Back and Done. `.sr-sheet .topbar` (`stuti-app.css:183`) resets the padding but not `padding-right`.
- **Fix belongs in**: this side (`stuti-app.css` @design 129–193). Give `.sr-sheet .topbar` its own `padding-right` at a specificity that beats the `:has()` rule.
- **Severity**: high.

### 2. Titles break in the middle of a word everywhere
- **What**: Names split at arbitrary letters with no hyphen: "Subrahm / aṇya", "Hanumā / n" and "Navagra / has" on the Library tiles; "Sahasranāmāval / i", "Kālabhairavāṣṭa / kam" and "Candraśekharāṣ / ṭakam" in deity books; "Sahasranām / a Stotram", "Mahāgaṇapa / ti" and "Śatanāmāval / i" on Learn by heart.
- **Where**: browse_deity, deity_ganesha, deity_shiva, plans, plans-2.
- **Cause**: `stuti-components.css:4467` sets `overflow-wrap: anywhere` on `.gtile-name, .japa-entry-name, .japa-entry-sub, .gs-d, .vr-row-name, .lens-row-name, .coll-title, .deity-hero-name`. This was the 1 Dec fix for text running under chips. It cured the overlap and created this. The rows are narrow because the dot leader, tick and lamp (or the BEGIN pill) take about 40% of the width.
- **Fix belongs in**: design. Give the name column the room instead: let the leader shrink to zero and wrap the tick and lamp under a long name, set a smaller tile size at 360 px, and put soft hyphens at compound joints in the long titles. Keep `anywhere` only as a last resort.
- **Severity**: high.

### 3. Vrata pages show sources and evidence grades to the reciter
- **What**: Under the story, a vrata prints its citation ("Śiva Purāṇa, Rudra Saṁhitā, Kumāra Khaṇḍa 13–18"). Under the page it prints the provenance line: "Pūjā dinam · The date is checked… Sampradāya publication", "Parva dinam · … Awaiting verification", "Regional tradition · …".
- **Where**: vrata_varalakshmi-2, vrata_ekadashi-2, vrata_graha_janma_shani, vrata_deity_janma_ganesha_jayanti, vrata_bathukamma. `.vr-source` appears on 136 of 198 screens.
- **Cause**: `stuti-vrata.tsx:340, 398, 421, 467, 737` (`.vr-source`, the citation) and `738` (`.vr-prov`, `STUTI_PROV.typeName · line`). The strings are in `stuti-provenance.ts:27–54` (grades C, D and Q, plus "backlog"). `stuti-nomu.tsx:156` does the same.
- **Fix belongs in**: design (`stuti-vrata.jsx`, `stuti-nomu.jsx`). The house rule is that apparatus is never shown. At least drop the `.vr-prov` line. Whether a Purāṇa chapter reference counts as a source is the user's ruling.
- **Severity**: high (house rule broken on every vrata).

### 4. The ekādaśī stories are in anglicised spelling
- **What**: The rest of the roman app writes IAST (Śiva, Viṣṇu, Pārvatī). The ekādaśī introductions and stories write "Shiva, Vishnu, Krishna, Yudhishthira, Ekadashi, Krita age, Badarikashrama".
- **Where**: vrata_ekadashi, vrata_ekadashi-2 (and all 27 ekādaśīs). Compare vrata_varalakshmi-2.
- **Cause**: data in `stuti-ekadashi-data.ts`: "Vishnu" ×54, "Ekadashi" ×58, "Krishna" ×37, "Yudhishthira" ×29, "Shiva" ×9.
- **Fix belongs in**: data (`design_handoff_stuti/app/stuti-ekadashi-data.js`). Convert names to IAST, as the other stories already use.
- **Severity**: high for roman, because this slice is the reference look.

### 5. Reader chrome shrinks to 78% on every phone
- **What**: On a reader, the chips (Meaning, Learn, Record, Pointer) are 11.7 px. The author line under an unready text's title ("Traditional", "Ādi Śaṅkarācārya") is 10.14 px. Both are too small for an elder.
- **Where**: reader_ganesha_…, reader_pitr_…, reader_itara_…, reader_vishnu_….
- **Cause**: `stuti-components.css:677` `@media (max-width:480px) { .reader { --rd-fit: 0.78 } }`, applied to `.chip` (`stuti-app.css:287`) and `.reader-topbar-by` (`stuti-components.css:692`).
- **Fix belongs in**: design (and this side for `stuti-app.css:287`). Keep `--rd-fit` on the verse text only, or floor chrome at `max(…, 0.8125rem)`.
- **Severity**: medium.

### 6. Tap targets an elder cannot hit
- **What**: The daily tracker says "tap a day to see it", but each day is a 4 px button. Its accessible name is the raw ISO date ("2026-11-21"), and its title is "0/0". There are other small targets people do tap: the deity-book filter tab "All" (23×32), "Mark step done" (30), the plan selector (26), the sandhyā and pañcāṅga bells (24 and 26), the practice "?" (26), and the reader's lamp and Follow buttons (32).
- **Where**: daily, deity_*, practice_*, plans, home, practices, reader_ganesha_….
- **Cause**: `stuti-ledger.tsx:53` (bead buttons sized `r*2`), `.lg-bead` (`stuti-components.css:2415`). The others are in the sweep's `small-target` list.
- **Fix belongs in**: design (`stuti-ledger.jsx`, and so on). Give each bead a 32 px or larger invisible hit area, and give it a spoken date.
- **Severity**: medium.

### 7. "Soon" is set three ways
- **What**: In deity books "soon" is lowercase, grey and 13 px with no pill. On a vrata's Vidhānam row it is "SOON", uppercase, gold and 12 px in an outlined pill. In the library's More list it is uppercase, 12.5 px, on a gold-tint pill.
- **Where**: deity_itara, deity_navagraha-2 / vrata_pradosha, vrata_bathukamma / browse_deity.
- **Cause**: `.gs-en.soon .gs-vc` (`stuti-components.css:1786`), `.vr-open-soon` (3299), `.coll-soon` (541).
- **Fix belongs in**: design. Use one `soon` pill.
- **Severity**: medium.

### 8. Ordered steps use two numbering styles
- **What**: A practice step has a grey numeral in a white bordered circle and a black serif title. A vrata's vidhi step has a gold numeral on a faint gold disc and a gold serif title. Both are "step n of a rite".
- **Where**: practice_sandhya_vandanam, practice_nitya_puja / vrata_navaratri-2.
- **Cause**: `.pstep-num` (`stuti-components.css:2059` and nearby) and `.vr-vidhi-n` / `.vr-vidhi-step` (3416).
- **Fix belongs in**: design. Pick one.
- **Severity**: medium.

### 9. The vrata header changes layout with the length of its subtitle
- **What**: The deity seal sits beside the title on Ekādaśī, Śani and Gaṇeśa Jayantī. On Varalakṣmī, Satyanārāyaṇa, Pradoṣa and Bathukamma it drops onto a line of its own above the title, because the gold subtitle is long.
- **Where**: vrata_ekadashi and vrata_graha_janma_shani, against vrata_varalakshmi and vrata_pradosha.
- **Cause**: `stuti-components.css:3286` `.deity-hero-row{flex-wrap:wrap}`, with `.deity-hero-text` not set to flex (556).
- **Fix belongs in**: design. Use `flex-wrap: nowrap` and `.deity-hero-text { flex: 1 1 0 }`.
- **Severity**: medium.

### 10. Deity-book header repeats the name and leaves the count unlabelled
- **What**: In roman the line under "Gaṇeśa" reads "GAṆEŚA — REMOVER OF OBSTACLES – 18". The name is said twice, and "– 18" has no noun.
- **Where**: deity_ganesha, deity_itara, deity_nadi, deity_subrahmanya.
- **Cause**: `stuti-reader.tsx:535`: `{L.name(deity,"roman")} — {L.epithet(...)}<span className="gs-count">– {allHymns.length}</span>`. The romanised name is for the Indic scripts, where the h1 is not roman.
- **Fix belongs in**: design (`stuti-reader.jsx`). Omit the name when `lang === "roman"`, and write the count as "18 texts".
- **Severity**: medium.

### 11. The "To recite" deity card cuts its sentence off
- **What**: "Every stotra for this Deva lives o…" is truncated on every vrata.
- **Where**: vrata_graha_janma_shani, vrata_deity_janma_ganesha_jayanti, vrata_bathukamma.
- **Cause**: `.vr-row-rule{white-space:nowrap;text-overflow:ellipsis}` (`stuti-components.css:3164`), used by `DeityLink` (`stuti-icons.tsx:331`).
- **Fix belongs in**: design. Let it wrap, as `.vr-open-row .vr-row-rule` (3298) already does.
- **Severity**: medium.

### 12. Nitya Anuṣṭhāna opens under the wrong title
- **What**: The Library's "Nitya Anuṣṭhāna" row opens a page titled "Sādhana", while the Library tab stays lit. "Sādhana" is the name of a different tab.
- **Where**: practices (compare browse_deity's More row, and daily).
- **Cause**: `stuti-practice.tsx:265` `L.t("practices", lang)`. The key `nityaAnushtana` exists (`stuti-i18n.ts:970`).
- **Fix belongs in**: design (`stuti-practice.jsx`).
- **Severity**: medium.

### 13. Awaiting-text readers have a different top bar
- **What**: Readers whose text is ready show the pin at top right. Readers still awaiting their text show a moon (night toggle) there instead, and they add an author line that ready readers do not have.
- **Where**: reader_ganesha_… and reader_pitr_… (pin) against reader_shiva_…, reader_itara_… and reader_vishnu_… (moon).
- **Cause**: `stuti-await.tsx:32–36` builds its own top bar.
- **Fix belongs in**: design (`stuti-await.jsx`). Reuse the reader's top bar.
- **Severity**: low.

### 14. Smaller inconsistencies
- On Gaṇeśa Jayantī (and other deity janma days) the tithi is printed twice, as the gold subtitle and again as the line below. Cause: `stuti-deity-janma-core.ts:195–198`, where `rule` and `tagline` are both `r.tithi`. Data. Low.
- The home tithi breaks as "Kṛṣṇa / · Ekādaśī", leaving the dot at the start of the second line. Cause: `stuti-home.tsx:709`, a plain space before "·". Use a no-break space. Design. Low.
- Pañcāṅga values: home splits "Citrā / until 11:49 am (tomorrow)" into a value and a small subline, while the calendar runs "Hasta until 10:23 am" in the big serif and orphans "am". Design (`stuti-panchanga.jsx`). Low.
- Page titles are 23 px (`.daily-title`, `.cal-nav-title`) on some screens and 23.67 px (`.topbar-title`) on others. Low.

## Section 2 of AUDIT_S102: still true on this build?

- **Eyebrows in two styles**: partly. `.parva-k` "PARVA · TODAY" is now gold like the eyebrows, but it is still 11.5 px weight 700 against 13.5 px weight 600 (`stuti-components.css:1304`). Holds.
- **Key labels change typeface**: changed, and now worse. The home pañcāṅga keys are uppercase serif (`[data-lang="roman"] .rhb-row .rhb-row-k`, 3869). The calendar's `.pdrow-k` is sans, because 3869 never listed it. The comment at 4125 says "the three cards stay in step", but they no longer do (home against calendar-2).
- **"Tirupati" in English**: not testable in roman. In roman the word is correct.
- **Deity tiles**: changed. Subrahmaṇya and Navagrahas no longer clip; they break mid-word instead (finding 2). The mix of medallions and rectangular paintings (Nadī, Navagrahas) holds. Itara Devatās still has no picture, and its reader shows an empty disc (reader_itara_…).
- **Floating pin over content**: holds. It sits over a festival card (calendar-2) and over "soon" (deity_navagraha-2).
- **Undefined `--font-body` and `--warn`**: hold, as confirmed by styles.md.

## Checked and clean

- No italics, no page errors, no `font-not-loaded`, no system blue and no native date input appear anywhere in roman-day.
- The tab bar, back-arrow position, list-row dividers and card radii are the same across the library, deity books, vratas and practices. The eyebrow style (13.5 px tracked caps) is shared everywhere except `.parva-k`.
- The empty states match one another: "No japa recorded yet", the daily recitation's dashed card, and the "Text being prepared" pill with its body text.
- Japa numbers, calendar day numbers and the Type lens counts are consistent within each screen.
- Overlaps: `overlap-sweep.md` lists only telugu:japa. I saw none in roman beyond the pin (above).
