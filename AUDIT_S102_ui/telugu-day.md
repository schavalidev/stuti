# UI audit: Telugu interface, day theme (4 Dec 2026)

Evidence: `stuti-app/reports/ui-sweep/telugu-day/` (198 screens at 360 px, the existing sweep, not re-run). Shots below are under `stuti-app/reports/ui-sweep/telugu-day/shots/`. I read about 35 screenshots covering every kind of screen, and compared some with `roman-day`. Every src line has a design twin of the same name in `design_handoff_stuti/app/` (`.jsx`/`.js`), and the design line is given where it differs. Nothing was edited. I have not repeated what `styles.md` already covers.

## Findings, most serious first

### 1. A vrata page can show the previous vrata's story
- **What**: Varalakṣmī Vratam shows the Gaṇeśa Caturthī kathā ("పార్వతి తన దేహంపై ఉన్న పదార్థంతో ఒక బాలుణ్ణి…") under its own heading. Roman shows the same fault, so it does not depend on the language.
- **Where**: `vrata/varalakshmi` (`vrata_varalakshmi.png`, also `roman-day/shots/vrata_varalakshmi.png`). The sweep opened it straight after `vrata/ganesha-chaturthi`.
- **Cause**: `stuti-vrata.tsx:453–459` (`ParvaStory`, design `stuti-vrata.jsx:431`). `useState(() => PS.get(v.id))` runs only on mount. The effect then returns early because `st` is already set (`if (!PS || st) return;`), so when `v.id` changes without a remount, the old story stays.
- **Fix belongs in**: design. Mount it as `<ParvaStory key={v.id} …/>` (`stuti-vrata.tsx:589`), or reset `st` when `v.id` changes.
- **Severity**: high. It shows the wrong rite's story.

### 2. The calendar's observance box is written in English
- **What**: Under the day card, the Telugu calendar reads "Ekādaśī — Kṛṣṇa Ekādaśī — a fasting day sacred to Viṣṇu."
- **Where**: `calendar` (`calendar-2.png`, bottom). It appears on every Ekādaśī, Pūrṇimā, Amāvāsyā and both Caturthīs.
- **Cause**: `stuti-panchanga-engine.ts:987–992` (design `.js:982–`). Its seven `observances.push` entries have `name`/`deva` and an English-only `note`. `stuti-calendar.tsx:560` (design `:542`) prints `o.name` and `o.note` for Telugu.
- **Fix belongs in**: design. Give each observance `tel` name and note fields (and a `deva` note), then pick by language at `calendar:560`.
- **Severity**: high.

### 3. Every deity book header carries an English epithet
- **What**: Under "గణేశ" the header reads "GAṆEŚA — REMOVER OF OBSTACLES – 18", and "NAVAGRAHAS — THE NINE GRAHAS – 13" on the Navagraha book. The flag only caught the IAST name; the English epithet after it went unflagged.
- **Where**: all 12 `deity/*` (`deity_ganesha.png`, `deity_navagraha.png`).
- **Cause**: `stuti-reader.tsx:535` (design `:497`) hard-codes `L.epithet(deity, "roman")`, although Telugu epithets exist (`stuti-i18n.ts:1226–`, for example విఘ్నహర్త).
- **Fix belongs in**: design. In the Telugu interface, use `L.epithet(deity, lang)` or drop the line. The bare count "– 18" also reads as a fragment, so give it a word (for example "18 స్తోత్రాలు") or drop it.
- **Severity**: high, because it is on a main screen.

### 4. The text type is shown in Latin on hymn cards
- **What**: "Stotra • 5 శ్లోకాలు", "Aṣṭakam", "Nāmāvali", "Dhyāna-śloka", "Kavaca", "Pañcaratna", "Vandanā", "Sahasranāma" appear in the card meta lines and in the awaiting page's subtitle ("శివ  Stotra").
- **Where**: the awaiting-text screens (`reader_shiva_shiva_sri_rudram_namakam_camakam.png` and 9 other `reader/*`), and search results.
- **Cause**: raw `{h.type}` / `{hymn.type}` at `stuti-await.tsx:46, 66`, `stuti-library.tsx:46`, `stuti-main.tsx:284` and `stuti-wide-main.tsx:230` (design `await.jsx:40, 60`, `library.jsx:33`, `main.jsx:251`). The reader already translates the same field through `LIB.TYPE_LABELS` (`stuti-reader.tsx:416–421`).
- **Fix belongs in**: design. Add one shared `typeLabel(t, lang)` built on `TYPE_LABELS` and use it in all five places.
- **Severity**: high.

### 5. The awaiting page's by-line is not translated
- **What**: The top bar shows "Traditional", "Kṛṣṇa Yajurveda", "Mārkaṇḍeya Purāṇa", "Ādi Śaṅkarācārya" or "Daśaratha", at 10.1 px.
- **Where**: 10 `reader/*` awaiting screens (`reader_shiva_…png`, `reader_itara_itara_kubera_astottara_satanamavali.png`).
- **Cause**: `stuti-await.tsx:32` (design `:26`) prints `{hymn.by}` raw. `L.author()` (`stuti-i18n.ts:1363`) already maps "Traditional" to సాంప్రదాయిక and has Telugu for all four names above.
- **Fix belongs in**: design. Use `L.author(hymn.by, lang)`.
- **Severity**: medium.

### 6. Titles break in the middle of an akṣara
- **What**: In the plans list, "లలితా సహస్రనామావళి" wraps as "సహస్రనామావ / ళి", and "225 శ్లోకాలు" wraps away from its number. The title column is narrow because of the ప్రారంభించు badge.
- **Where**: `plans` (`plans.png`).
- **Cause**: `stuti-components.css:4467` (same line in the design) sets `overflow-wrap: anywhere` on `.japa-entry-name, .japa-entry-sub, .gs-d, .vr-row-name, .lens-row-name, .gtile-name, .coll-title, .deity-hero-name`. A long compound is broken wherever it overflows.
- **Fix belongs in**: design. Use `overflow-wrap: break-word` so the text wraps at spaces first, and keep the count with its word (`white-space: nowrap` on the sub line, or put the badge below the title on narrow widths).
- **Severity**: medium.

### 7. Lines built from fragments in English order
- **What**: The rule in `design_handoff_stuti/CLAUDE.md` is broken in these places:
  - The calendar festival rows read "25వ రోజు / 30" and "18వ రోజు / 41" (`calendar.png`). This is the same pattern as the register case the rule was written for. Natural Telugu would be "ముప్పై రోజుల్లో 25వ రోజు".
  - Plans in progress build `L.t("day") + " " + n + " / " + days` (`stuti-plans.tsx:157`, design `:147`).
  - The pañcāṅga reads "11:49 am వరకు (రేపు)" (`home-2.png`), with the "(tomorrow)" bolted on after the time. Natural Telugu is "రేపు ఉదయం 11:49 వరకు". Cause: `stuti-home.tsx:175, 181` (design `home.jsx:136, 144, 154`).
  - "am"/"pm" stay English throughout, from `fmtTime` at `stuti-panchanga-engine.ts:796` (design `:791`). The app already uses ఉదయం/సాయంత్రం in prose (`stuti-i18n.ts:928`).
- **Fix belongs in**: design. Write one whole sentence per language with placeholders, and add a Telugu time form to `fmtTime`.
- **Severity**: medium.

### 8. The vrata provenance line shows apparatus, with a Hindi word in it
- **What**: The Śani Jayanti page reads "పూజా దినం · తేదీ సరిచూశారు. విధి ఇంటి ఆచారం ప్రకారం. సంప్రదాయ ప్రకాశన."
  - The last phrase is the evidence grade, left hanging after a full stop.
  - ప్రకాశన is Hindi or Kannada usage; the Telugu word is ప్రచురణ.
- **Where**: vrata pages with `prov` (`vrata_graha_janma_shani.png`, bottom).
- **Cause**: `stuti-vrata.tsx:738` and `STUTI_PROV.line` (`stuti-provenance.ts:180–184`). `GRADES.C.tel` is at `:51`.
- **Fix belongs in**: design. The user needs to rule on whether the grade belongs in front of the reciter at all, given the "reader never sees sources" rule. If it stays, change it to సంప్రదాయ ప్రచురణ and fold it into the sentence. The scripture citation under each kathā (for example "శివ పురాణం, రుద్ర సంహిత, కుమార ఖండం 13–18", `vrata_ganesha_chaturthi-2.png`) raises the same question. I left it, because it looks deliberate.
- **Severity**: medium.

### 9. Telugu headings render at body weight (the alias trap, as it looks on screen)
- **What**: Every census entry in this slice is `Surasans02 Regular`, at 600 or another weight. That one file is registered for weights 300–700, so nothing is bold. As a result, "మీ స్వంత మాలపై లెక్కించారా?" on the japa card looks exactly like the sentence under it, while roman sets "Counted on your own mālā?" bold (`japa.png` beside `roman-day/shots/japa.png`). The same goes for settings row titles against their subtitles, and the "నమోదు" button. The hierarchy rests on size and colour alone.
- **Cause**: `stuti.css:66–67` and `:72`, already noted in `styles.md` as a ruling to make.
- **Fix belongs in**: design. Headings (`.display`, card titles, buttons) should use `'Surasans02'` at 700, and the body should stay on the alias.
- **Severity**: medium.

### 10. Reader chips and by-lines are small for Telugu
- **What**: The reader's chip row (అర్థం, అభ్యాసం, ● రెకార్డు, సూచిక, స్క్రోల్) renders at 11.7 px, and the top-bar by-line at 10.1 px, the same pixel size as Latin. At that size Telugu glyphs are cramped and the vowel signs blur.
- **Where**: `reader_ganesha_ganesha_vighnesvara_astottara_satanamavali.png` and `reader_pitr_pitr_stotram_brahma.png`.
- **Cause**: `stuti-app.css:287` and `stuti-components.css:3978` scale the chips by `--rd-fit`, which shrinks them to fit the bar. The by-line is at `stuti-components.css:692`.
- **Fix belongs in**: this side (`stuti-app.css` `@design`) and design. Put a floor under the chips (`max(0.8125rem, …)`) and let the row scroll, which it already does when there is a record chip.
- **Severity**: medium.

### 11. The search field in the sheet is too narrow to type into
- **What**: The input is 17 px wide (flags.json), so the placeholder shows only "స్తో" and a typed query would be just as clipped. Roman shows the same fault ("S").
- **Where**: `search` (`search.png`).
- **Cause**: not pinned down. The field sits in the search sheet's top bar (`stuti-app.css:172–188`) beside `.search-done` with `margin-left:auto` (`stuti-components.css:1620`), and does not grow to fill the space.
- **Fix belongs in**: this side, probably (the sheet CSS in `stuti-app.css`). Let `.search-field` take `flex:1` inside `.sr-sheet .topbar`.
- **Severity**: medium. Search is a main path.

### 12. English loanwords where Telugu words exist
- **What**: The daily tracker eyebrow reads "ట్రాకర్", although the Devanāgarī string has the real word अनुश्रवण. Other loanwords: "స్క్రోల్" and "రెకార్డు" on reader chips, "సెట్టింగ్‌లు", "సైన్ ఇన్", "ఇంటర్ఫేస్ భాష". Of these, only ట్రాకర్ stands out next to a translated twin.
- **Cause**: `stuti-i18n.ts:39` (`threadHeading`) and `:1132` (`lgTracker`).
- **Fix belongs in**: design (strings). Use a Telugu word such as "నిత్య నమోదు". The rest is the user's call.
- **Severity**: low.

### 13. Screen-reader labels are English under the Telugu interface
- **What**: These `aria-label`s are fixed English strings: "Mark step done" / "Undo step", "Verse 1…9", "Sandhyā reminders", "Stop pañcāṅga notifications", and "How to perform sandhyā by your own sampradāya". `styles.md` covered the matching `title=` attributes, not the aria text.
- **Cause**: `stuti-practice.tsx:140, 326`, `stuti-sky.tsx:216, 246, 252, 260`, `stuti-home.tsx:692–693`, `stuti-reader.tsx:1678`.
- **Fix belongs in**: design. Use `STUTI_L.a(key)` with Telugu strings.
- **Severity**: low.

### 14. Tap targets too small for elders
- **Where and sizes**:
  - Tracker beads are 4 px (9 px for today), and they are tappable (`daily`, `stuti-components.css:2415–2422`).
  - Verse dots are 8 px (`stuti-components.css:654`, `reader/pitr`).
  - The sandhyā bell is 24 px (`:3759`, `home`).
  - The plan checkbox is 26 px (`:2218`) and the "?" help is 26 px (`home`, `practices`).
  - The step check is 30 px (`:2051`) and the favourite and Follow buttons are 32 px (reader top bar).
- **Cross-language**: yes, the same in every interface.
- **Fix belongs in**: design. Keep the visible dot and give the button an invisible 40 px hit area (padding plus a negative margin, or `::before`).
- **Severity**: medium for the beads and verse dots, low for the rest.

### 15. The "by type" list repeats its heading in IAST
- **What**: Each row is a Telugu name with its IAST spelling under it ("అష్టకం / Aṣṭakam"). The sub-line does not always match the heading: "నామావళి · అష్టోత్తర" sits over "Nāmāvali". The roman interface shows an explanatory note there instead. The reader's own section headings deliberately show nothing under Telugu (`stuti-reader.tsx:419–420`).
- **Where**: `browse/type` (`browse_type.png`).
- **Cause**: `stuti-library.tsx:223` (design `library.jsx:210`), `lang === "roman" ? t.note : t.type`.
- **Fix belongs in**: design. Either add a Telugu `note` to `TYPE_LABELS` or show no sub-line in Telugu.
- **Severity**: low.

### 16. "Tirupati" is still Latin
- **What**: Already reported in S102 and still present on the home sky and the calendar header. The city table has no Telugu name field (`stuti-panchanga-engine.ts:126` and nearby), although తిరుపతి is used in `stuti-parva-data.ts:144`.
- **Fix belongs in**: design (data). Add a `tel` field to the cities.
- **Severity**: low.

Noticed, not judged: on the same day, Today shows నక్షత్రం చిత్త "until 11:49 am (tomorrow)", while the Calendar day card shows హస్త "until 10:23 am". One shows the current nakṣatra and the other the one at sunrise, but an elder sees two answers.

## Checked and clean
- I found no italic, `font-not-loaded`, system-blue, `native-date-input` or page-error flags in this slice, and the sweep recorded no errors.
- About 160 vrata screens produced no Latin flags. Their names, rules, dates, samagri and vidhi are all Telugu.
- The S102 "Vidhi" fix is live: the type list shows విధానం.
- The deity tiles fit at 360 px in Telugu, including సుబ్రహ్మణ్య and పితృ దేవతలు. Itara Devatās has no picture, as S102 already noted.
- Telugu conjuncts render correctly in the reader, the calendar, the pañcāṅga and the practice steps.
- The japa stat tiles hug the screen edges, but roman does the same, so it is not Telugu-specific. The overlap sweep covers the japa count overlap.
- All dates and countdowns are whole Telugu phrases ("4 సెప్టెంబర్, శనివారం", "274 రోజుల్లో", "మరో 6 గంటల 41 నిమిషాలు").
