# UI audit — Devanāgarī (Hindi) interface, day theme (S102, 4 Dec 2026)

Evidence: `stuti-app/reports/ui-sweep/deva-day/` (198 screens at 360 px, built at f5014675). About 40 screenshots read, with the Telugu twin beside each where the question was "does Hindi look unlike the others". Nothing outside this file was changed. Line numbers are in the design source `design_handoff_stuti/app/` unless marked `src/`.

The sweep only checks for Latin letters in Devanāgarī. It has no Telugu-in-Devanāgarī rule, so it missed finding 1 entirely. Adding a `telugu-in-deva` rule to `tools/ui-sweep.mjs` would have caught it.

## Findings

### 1. Vrata and parva pages show Telugu in the Hindi interface
- **What**: On most vrata pages the tagline, the time-of-day line, the "who keeps it" line, the sāmagrī checklist, the timeline and the vidhi steps are in Telugu script under a Hindi heading.
- **Where**: `vrata/varalakshmi` (`shots/vrata_varalakshmi.png`, `-2.png`), `vrata/navaratri`, `vrata/makara-sankranti`, `vrata/ekadashi`, `vrata/graha-janma-shani`, `vrata/deity-janma-kurma-jayanti`. This is the pattern on every page built from these records, which is most of the 160 vrata screens.
- **Cause**: `stuti-vrata.jsx:21`, `vp3 = … lang === "deva" ? (o.deva || o.tel || o.roman)`. Hindi falls back to Telugu on purpose. The data has no `deva`: all 34 records in `stuti-vrata-data.js` lack it in `tagline`/`duration`/`who` (640 roman+tel-only objects in that file), `stuti-sankranti-data.js` (113), `stuti-parva-data.js` (21 taglines), `stuti-cycle-data.js` (8) and `stuti-diksha-data.js` (5). Two builders drop Hindi that already exists: `stuti-graha-janma.js:110` builds the tagline from `r.rishi.roman`/`.tel` although `r.rishi.deva`, `r.naks.deva` and `r.samv.deva` exist, and `stuti-deity-janma.js:197–198` sets `duration` without `deva` and `tagline: { roman: r.tithi.roman, tel: r.tithi.tel }` although `r.tithi.deva` exists. That is why the rule line above it is Hindi.
- **Fix belongs in**: data, then design. Write the Hindi for these records. The two builders are a one-line fix each today (pass `r.tithi` whole, add the `deva` concatenation). Until the Hindi exists, change `vp3` so Hindi falls back to nothing rather than to another script. The house rule is "say it plainly in the reader's own language or say nothing".
- **Severity**: high.

### 2. Raw Markdown anchors and three-language headings inside the Hindi pūrṇimā text
- **What**: The Hindi text of 11 pūrṇimās ends with `<a id="purnima-03"></a>`, then `నియమాలు · Niyamas · नियम` and `మూలం–శ్లోకాలు · Source and verses · मूल–श्लोक …`, printed as paragraphs.
- **Where**: `vrata/kurma-jayanti`, `vrata/buddha-purnima`, `vrata/annamacharya-jayanti`, `vrata/shakambhari-purnima` (flag `p.vr-para`). The text sits below the second screenful, so the shots do not show it, but it is in the rendered DOM.
- **Cause**: `stuti-purnima-data.js:32` `LIST`. These fields carry a pasted-in tail: `connection.deva` of chaitra, jyeshtha, ashadha, shravana, bhadrapada, ashvina, kartika, margashirsha, pausha and magha, and `story.deva` of vaisakha. Only the `deva` strings have it.
- **Fix belongs in**: data. Cut each of the 11 strings at the `<a id=` and drop everything after it.
- **Severity**: high.

### 3. Reader section headings stay in English
- **What**: A section label over the verses shows the English description in the Hindi interface, while Telugu gets its own word.
- **Where**: `reader/guru/guru-sri-dattatreya-astottara-satanamavali` shows "The Hundred and Eight Names" (`shots/reader_guru_guru_sri_dattatreya_astottara_satanamavali.png`; Telugu shows నామావళి).
- **Cause**: `stuti-i18n.js:1483`. `STUTI_SEC` uses `sec.hi`, then `SEC_DEVA[roman.toLowerCase()]`, then falls back to roman. In 21 bundled text files, 125 section labels have `tel` but neither `hi` nor a `SEC_DEVA` key. The largest group is 28 × "The Fruit of Recitation": `SEC_DEVA` (line 1440) has "the fruits of recitation", one letter off. Others: "The Eight Verses" ×10, "The Hymn" ×6, "Maṅgalācaraṇam" ×4, "The Armour" ×3, "The Hundred and Eight Names" ×3, "Nāmāvali" ×3, the Tamil kṛti parts (Pallavi, Caraṇam), and the Pitṛ sūkta sub-headings.
- **Fix belongs in**: design (`stuti-i18n.js`, `SEC_DEVA`). Add "the fruit of recitation" and the other 68 labels, or add `hi` beside `tel` in the text data.
- **Severity**: high (wrong language in the reader).

### 4. A vrata page can show the previous vrata's story
- **What**: The Varalakṣmī page shows the story of Gaṇeśa's birth, with its Śiva Purāṇa citation.
- **Where**: `vrata/varalakshmi` (`shots/vrata_varalakshmi.png`, `-2.png`). The sweep opened it straight after `vrata/ganesha-chaturthi`. The data for Varalakṣmī is correct (`public/parva-stories/shravana.js`, the Cārumatī story).
- **Cause**: `stuti-vrata.jsx:435–441` `ParvaStory`. `st` is set once from the first `v.id`, and the effect returns early on `if (!PS || st) return;`. When the page goes from one vrata to another without unmounting, the old story stays. It is not keyed at line 571.
- **Fix belongs in**: design. Add `key={v.id}` on `<ParvaStory>`, or reset `st` when `v.id` changes. This affects every language. A user hits it through any direct link from one vrata to another.
- **Severity**: high where a user can reach it (wrong story on a rite page).

### 5. The text type and the author stay in IAST or English on cards
- **What**: Card meta lines read "Stotra", "Aṣṭakam", "Dhyāna-śloka" and "Kavaca" under Devanāgarī titles. The awaiting page's top bar reads "Traditional", or a source such as "Kṛṣṇa Yajurveda" or "Mārkaṇḍeya Purāṇa", in small roman.
- **Where**: `reader/shiva/shiva-sri-rudram-namakam-camakam` (`shots/reader_shiva_shiva_sri_rudram_namakam_camakam.png`) and the other awaiting readers. Search results and the home search use the same markup. Telugu has the same fault.
- **Cause**: `h.type` and `hymn.type` are printed raw at `stuti-await.jsx:40, 60`, `stuti-library.jsx:33`, `stuti-main.jsx:251` and `stuti-wide-main.jsx:201`. `TYPE_LABELS` has the Hindi, and `stuti-reader.jsx` already looks it up (src `stuti-reader.tsx:417`). `hymn.by` is printed raw at `stuti-await.jsx:26`, while `L.author` turns "Traditional" into पारम्परिक (`stuti-i18n.js:1365`). A śākhā or Purāṇa name in the author slot is apparatus.
- **Fix belongs in**: design. Use one `typeLabel(type, lang)` helper in all five places and `L.author` for the top bar. Drop non-author sources from `by`.
- **Severity**: medium.

### 6. Long Sanskrit compound titles break at an arbitrary akṣara
- **What**: Devanāgarī titles have no spaces, so they wrap in the middle of a word: "गणेशसहस्रनामस्तो / त्रम्", "ललितासहस्रनामाव / ली", "महागणपतिसहस्रनामा / वली". Telugu titles are spaced (గణేశ సహస్రనామ / స్తోత్రం) and wrap cleanly. This is the main way the Hindi lists look unlike the other two.
- **Where**: `plans` (`shots/plans.png`), `deity/ganesha` (`shots/deity_ganesha.png`), and any card at 360 px.
- **Cause**: the `deva` titles in the stotra index (src `stotra-index-data.ts`) contain no break opportunity. No `U+00AD` or `U+200B` appears anywhere in `src/*.ts`. The browser falls back to `overflow-wrap: anywhere`/`break-word` (`stuti-components.css:4467` and others). The corpus hyphenation of 31 Oct did not cover bundled titles.
- **Fix belongs in**: data. Put a soft hyphen at each compound joint in the Devanāgarī titles (गणेश­सहस्रनाम­स्तोत्रम्), using the same ledger method as the corpus.
- **Severity**: medium.

### 7. The deity header's epithet is English
- **What**: Under the Hindi deity name the header reads "GAṆEŚA — REMOVER OF OBSTACLES", or "PITṚ DEVATĀS — THE FOREFATHERS".
- **Where**: all 12 `deity/*` screens (`shots/deity_ganesha.png`, `shots/deity_pitr.png`). Telugu is the same.
- **Cause**: `stuti-reader.jsx:497` calls `L.epithet(deity, "roman")` on purpose. The Hindi epithet exists (`stuti-i18n.js:1226`, विघ्नहर्ता). The IAST name line is a design choice. The English epithet is not IAST, and it has a translation.
- **Fix belongs in**: design. Keep `L.name(deity, "roman")` and pass `lang` to `L.epithet`, or drop the epithet outside roman.
- **Severity**: medium.

### 8. "इसी देव के लिए, अब" reads oddly, and is masculine on Devī's pages
- **What**: The awaiting page's heading over the ready texts is a word-for-word "Meanwhile, from this Deva". On Devī's pages (`reader/devi/devi-devi-mahatmyam-durga-saptasati`) it calls the goddess देव.
- **Where**: `shots/reader_shiva_shiva_sri_rudram_namakam_camakam.png` and all awaiting readers.
- **Cause**: `stuti-i18n.js:473` `meanwhile.deva`.
- **Fix belongs in**: design. For example "तब तक, इन्हीं देवता के ये पाठ" (देवता serves for god and goddess).
- **Severity**: medium.

### 9. The provenance line is assembled from fragments
- **What**: Every vrata page ends with, for example, "पूजा दिनम् · तिथि मिलाई गई है। विधि घर की रीति से है। सम्प्रदाय प्रकाशन।" The last part is a bare noun phrase given a full stop. "सत्यापन शेष।" on backlog days tells the reciter about our evidence grade.
- **Where**: `shots/vrata_graha_janma_shani.png`, `shots/vrata_deity_janma_kurma_jayanti.png`, and every vrata page.
- **Cause**: `stuti-vrata.jsx:720` joins `typeName · line`. `stuti-provenance.js` `line()` (src line 181) is `STATUS + " " + GRADES + "।"`.
- **Fix belongs in**: design. Write one whole sentence per status×grade in each language, or show only the status sentence. The grade is apparatus. This needs a ruling, and it applies to every language.
- **Severity**: medium.

### 10. English spoken labels in the Hindi interface
- **What**: Screen-reader labels "Mark step done"/"Undo step" on the practice step circles, and "Verse 1…9" on the reader's verse dots.
- **Where**: `practice/sandhya-vandanam`, `practice/nitya-puja`, and the śloka-view readers (the `small-target` flags carry the text).
- **Cause**: `stuti-practice.jsx:308` and `stuti-reader.jsx:1636` use literal English. The English `title=` strings in `stuti-sky`/`stuti-home`/`stuti-practice` are already in `styles.md` §8.
- **Fix belongs in**: design. Route these through `STUTI_L.a(...)`.
- **Severity**: low.

### 11. Two numeral systems
- **What**: Dates, counts and verse numbers use 0–9 everywhere ("दिन 25 / 30", "॥ 1 ॥"), but the vrata source line reads "कुमार खण्ड १३–१८" and the settings section badge reads "७".
- **Where**: `shots/vrata_varalakshmi-2.png`, `shots/settings.png`. Telugu does the same in settings.
- **Cause**: the source strings in the parva-story data, and the settings badge.
- **Fix belongs in**: design. A ruling on one numeral system for the Hindi interface.
- **Severity**: low.

### 12. The "शीघ्र" badge is letter-spaced
- **What**: The "soon" pill on the vidhānam row tracks Devanāgarī at .08em. The stylesheet's own comment (`stuti-components.css` ~4055) says tracking breaks akṣaras apart.
- **Where**: about 160 vrata screens (the census style `12px | 700 | 0.96px`).
- **Cause**: `stuti-components.css:3299` `.vr-open-soon { letter-spacing: .08em; text-transform: uppercase }`, with no `:is([data-lang="deva"],[data-lang="telugu"])` reset.
- **Fix belongs in**: design. Add the reset that the limb labels already have.
- **Severity**: low.

## Leads not verified (no screen in the sweep)
- `.resume-title` (`stuti-components.css:1834`, line-height 1.15 with overflow hidden) and `.md-name` (3215, 1.2 with overflow hidden) would clip the lower mātrās (ु ृ) of Devanāgarī. Neither has a deva line-height override. Neither appears in the 198 shots.
- `stuti-tarpana.js` has 200 roman+tel-only objects. Its pickers (src `stuti-pitru.tsx:26`, `stuti-pitru-register.tsx:28`) fall back from Hindi to English. Tarpaṇa screens were not swept.

## Checked and clean
- No mātrā is clipped on any visible chip, tab, lens pill, tab-bar label (पञ्चाङ्ग included), reader top bar (deva has line-height 1.4) or settings segment. Checked at 2× crops.
- Telugu-only size and font overrides: beyond those already in `styles.md`, the only one is the inline `fontSize: 22` for Telugu in `Limb` (src `stuti-panchanga.tsx:467`), and `Limb` is not used anywhere. Text sizes in the Hindi and Telugu censuses match role for role.
- No Hindi string concatenated in English word order turned up except findings 8 and 9. Dates ("शुक्रवार, 4 दिसंबर"), countdowns ("6 घण्टे 41 मिनट में") and counts read naturally.
- The IAST subtitle under each type on Library › प्रकार is the design's choice, and Telugu has it too. Tirupati stays in roman, with no Hindi name anywhere in the app (already in S102). The am/pm suffixes have no Hindi equivalent in the app.
- Home, Today's pañcāṅga, Calendar, Sādhanā, Japa, Plans, Practices, both practice pages, Settings, Library (deities and types), Search, 12 deity books and 13 readers have no Latin left apart from the findings above.
- The `small-target` flags (voice button, learn button, fsel chips, week-strip days, step circles) are shared with the other languages. Nothing in them is Hindi-only.
