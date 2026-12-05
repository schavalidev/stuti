# S102 — full UI consistency pass (4 Dec 2026)

Built bundle from `main` at f5014675, phone width 360 px. Every one of the 198 screens was photographed and measured in five slices: roman, Telugu and Hindi by day, and roman and Telugu at night. Five agents audited the evidence, one per slice plus one for the stylesheets. Their full reports are in this folder (`roman-day.md`, `telugu-day.md`, `deva-day.md`, `night.md`, `styles.md`), each finding with its screen, screenshot and source line. This page merges them and removes the duplicates. Nothing in the app was changed by the audit itself. The fixes followed the same day; see the status line under each heading.

Items marked "confirmed" were checked by hand on the screenshot or in the code, not only reported by an agent.

## Fix first

Status: all six fixed in S102 (4–5 Dec 2026). The Hindi vrata lines now fall back to roman until the Hindi is written.

1. **A vrata page can tell another vrata's story.** Varalakṣmī shows Gaṇeśa's birth story when it is opened after Gaṇeśa Caturthī. This happens in every language. Three auditors found it independently; confirmed. Cause: `ParvaStory` (`design_handoff_stuti/app/stuti-vrata.jsx:431`) sets its state once and returns early when a story is already held. Fix: key the component on `v.id` at line 571.
2. **The Hindi interface shows Telugu on vrata pages.** Confirmed on Varalakṣmī: the tagline, time and who-keeps-it lines are in Telugu under a Hindi heading. Cause: `vp3` (`stuti-vrata.jsx:21`) falls back from Hindi to Telugu, and most vrata records have no Hindi. Two builders, `stuti-graha-janma.js:110` and `stuti-deity-janma.js:197`, drop Hindi that already exists; each is a one-line fix. Until the Hindi is written, Hindi should fall back to nothing, not to Telugu.
3. **The search box has shrunk to one letter**, in every language. Confirmed. The rule that keeps room for the floating gear (`stuti-components.css:4335`) also reaches the search sheet.
4. **Titles break in the middle of words**: "Subrahm/aṇya", "Hanumā/n", "సహస్రనామావ/ళి". The cause is `overflow-wrap: anywhere` from the 1 Dec overlap fix (`stuti-components.css:4467`). Long Devanāgarī compounds need soft hyphens in the data instead.
5. **Night theme: three things cannot be read.** The chosen option in Settings is dark on dark (`stuti-palette.css:96`). The "Itara Devatās" tile is pale gold on cream (`stuti-components.css:340`). The Follow consent button is white on white, because night `--gold-deep` is `#FFFFFF` (`stuti-app.css:59`); confirmed in code.
6. **English left in the Telugu and Hindi interfaces:**
   - the deity-book header epithet ("REMOVER OF OBSTACLES"), `stuti-reader.tsx:535`
   - the text type on hymn cards ("Stotra"), which needs to go through `TYPE_LABELS` as the reader already does
   - the calendar's observance box, from `stuti-panchanga-engine.ts:987`
   - the author line ("Traditional") on the awaiting page
   - in Hindi, 125 reader section headings; 28 of them miss `SEC_DEVA` by one letter ("fruit" against "fruits")
   - in Hindi, 11 pūrṇimā texts printing a raw `<a id=…>` and a three-language heading (`stuti-purnima-data.js`)

## Needs your ruling

- **Apparatus on vrata pages.** Lines such as "Awaiting verification", "Sampradāya publication" and Purāṇa chapter citations are shown to the reader. The house rule says sources are never shown. Is a Purāṇa reference under a story a source, or part of the story?
- **Cream emblem discs and deity tiles stay bright at night.** The code makes this deliberate; keep it?
- **Telugu bold.** The rule that sets weight 600 on the whole Telugu interface does nothing under the `'Surasans02 Regular'` alias, so Telugu headings render at body weight. Switch the interface to the `'Surasans02'` family, which has real weights, or accept the flat look?

## Worth fixing (medium)

Status: fixed in S102 except the second month grid in japa, the five native time inputs, "am/pm" and "Tirupati" in Latin, and the ekādaśī spellings (content work).

- Small labels in three styles ("Tomorrow" against the other eyebrows; "Soon" set three ways), and steps numbered two ways in practices and vratas.
- Reader chips and the author line shrink to 11.7 px and 10.1 px on phones. Tap targets are too small, worst the 4 px day beads in the tracker.
- Lines built from fragments in Telugu and Hindi ("25వ రోజు / 30", "am/pm" left in English).
- The record and delete reds (`stuti-app.css:67–106`) and `.dana-cta` don't lift at night.
- Code rules broken: a second month grid in `stuti-japa.tsx:391`, five native time inputs, and about 70 `title=` tooltips.
- All 27 ekādaśī stories spell names in English style ("Vishnu", "Ekadashi") instead of IAST.
- Nitya Anuṣṭhāna opens under the title "Sādhana". "Tirupati" stays in Latin. The deity header shows a bare "– 18".
- Undefined tokens: `--warn` (wrong red), `--font-body`, and four more that have fallbacks.

## Housekeeping (after launch)

The stylesheets have 57 distinct font sizes, not 104 as S102 first counted; seven steps would cover 95% of them. There are also about 53 radii between tokens, about 35 hard-coded night text colours that one `--on-accent` token would replace, and the dead `.seal` CSS in `stuti.css:295–363`.

## How to run this again

- `cd stuti-app && npm run build && node tools/ui-sweep.mjs --lang roman,telugu,deva --theme day,night` photographs and measures every screen into `stuti-app/reports/ui-sweep/`.
- The auditors are `.claude/agents/ui-auditor.md` (one slice of screens) and `.claude/agents/ui-style-auditor.md` (the stylesheets). In a new session they can be called by name. In the session that created them, a general-purpose agent can be asked to read the file and follow it.
- The sweep never reaches the Follow consent sheet, the dāna and account screens, or the error boundary. Those were checked from code only.
