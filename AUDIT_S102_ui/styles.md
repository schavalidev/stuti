# Style source audit (S102, 4 Dec 2026)

Source audited: `stuti-app/src/` at f5014675. Nothing in `src/` or `design_handoff_stuti/` was changed. Default theme state assumed: `data-palette="unified"` (the default in `stuti-main.tsx:43`), pigment off.

"Design" means the fix goes in `design_handoff_stuti/app/<same file>`. "This side" means a `@design` section of `stuti-app/src/stuti-app.css` (then run `tools/mirror-to-design.mjs`) or a mirrored file.

## Faults (would show to a user)

1. **Follow's consent button is white on white at night.** `stuti-app.css:59` `.rd-follow-act.primary { background: var(--gold-deep); color: #fff }`. At night `--gold-deep` is `#FFFFFF` (`stuti.css:183`), so the label disappears. Use `background: var(--accent); color: var(--surface)` or add the night twin `color:#1b150d`. This side (`@design` 17–115).

2. **The record and delete reds ignore the theme.** `stuti-app.css:67, 75, 79, 101, 102, 105, 106` hard-code `#c0392b` and use `#a5281c` for text. That is the old day `--caution`. At night the text is dark red on a dark tint, about 2.5:1. Line 101 also silently undoes `.rd-seg-rec.on` in `stuti-components.css:2891`, which used the accent. Replace with `var(--caution)` and `color-mix(in oklab, var(--caution) 16–18%, var(--surface))`. This side.

3. **`.dana-cta` keeps white text on gold at night.** `stuti-components.css:3355`. About 35 other `#fff`-on-`--accent` buttons each have a `[data-theme="night"] … { color:#1b150d }` twin. This one does not, and it is used in six screens (account, cloud account, dana, feedback, limits, tithis). Add the twin. Design. The error-boundary button (`stuti-main.tsx:835`, `stuti-wide-main.tsx:579`) has the same fault, but it is rarely seen. Design.

4. **`--warn` is undefined (confirmed).** `stuti-components.css:1474, 1478`. It falls back to `#b5462a` in both themes. The intended token is `--caution`: `#A63A26` by day and `#D9705C` at night under Unified (`stuti-palette.css:54/60`), or `#C0392B`/`#E8776A` (`stuti.css:136/195`). So the muhūrta "avoid" badge is too dark at night. Use `var(--caution)`. Design.

5. **`--font-body` is undefined (confirmed).** `stuti-components.css:1654` `.gs-count`. It inherits the parent font, so it looks right by luck. Use `var(--font-ui)`. Design.

6. **A second month grid exists.** `stuti-japa.tsx:391–410` (`.daypick`, CSS `stuti-components.css:3067`) draws its own month calendar, apart from `stuti-calendar`/`stuti-datepick` (`.cal-grid`). Design (`stuti-japa.jsx`).

7. **Native time inputs are still in use.** There are five `<input type="time">`: `stuti-onboard.tsx:158`, `stuti-pitru-register.tsx:168`, `stuti-remind.tsx:227, 231, 290`. Design.

8. **`title=` on controls.** About 70 occurrences in 21 files, most of them on buttons (worst: `stuti-reader.tsx`, 18). Several are English-only and so appear in English under the Telugu interface: `stuti-practice.tsx:140`, `stuti-sky.tsx:246, 260`, `stuti-home.tsx:509, 692`. The sky ones also misspell "sampradayā" (`sampradāya` elsewhere). Design.

## Worth fixing, lower risk

- **Undefined tokens that do have sensible fallbacks:** `--shadow-lg` (`stuti-components.css:1582, 3017`), `--shadow-md` (1899), `--surface-3` (3243) and `--gold-wash` (3181, 3244). Either define them in `stuti.css` for both themes or use `--shadow`/`--surface-2`. The fallback shadows are plain black rgba, not the warm-brown day shadow. Design. (`--dc-inv-zoom` and `--safe-area-inset-*` are set elsewhere and are fine.)
- **Day and night token parity is clean.** Every token in `[data-theme="day"]` also has a night value.
- **Fixed px text does not scale with the Telugu/Hindi interface bump** (`font-size:111%`/`105%` on the root). Follow, the recordings sheet and the gate use px: `stuti-app.css:40, 47, 58, 77, 89–97, 130, 208, 215, 233, 243`. Inline sizes are also px: `fontSize: 20/21` on `hymn-card-lead` (`stuti-await.tsx:64`, `stuti-library.tsx:43`, `stuti-main.tsx:281`, `stuti-wide-main.tsx:226`), `stuti-reader.tsx:1803` and `stuti-panchanga.tsx:463`. Convert them to rem. Both this side and design.
- **Telugu overrides with no Devanāgarī twin:** `[data-lang="telugu"] .reader-topbar-name, .reader-layers` (`stuti-components.css:687`) and `.search-input` (1635–6). Under an English interface reading Devanāgarī, these fall to `--font-ui`, where Mukta supplies the Devanāgarī, not `--font-deva`. Also `.pdrow-k` size (1237) and `.sky-plate-till` (4076) are bumped for Telugu only. Design.
- **The Telugu interface bold is inert.** `stuti.css:72` sets weight 600 on everything, but `--font-ui`/`--font-display`/`--font-telugu` lead with `'Surasans02 Regular'`, the single-file alias for 300–700. Every weight renders as Regular, so the rule does nothing. The comment at `stuti.css:58–63` ("Mallanna leads") is stale. This is probably the accepted look, so it is only a ruling to make: drop the rule, or point the bold at `'Surasans02'`. Design.

## Housekeeping (clean-up, not launch work)

- **Type scale.** Refining the "104": raw spellings run to 130 in CSS (`.9375rem` and `0.9375rem` counted twice). As actual sizes, the stylesheets have **57 distinct static sizes across 912 declarations**, plus 35 `calc()` forms (mostly the reader's `--rd-scale`) and 20 inline values in `.tsx`. Units are 897 rem, 15 px, 2 % and 1 em. The proposed scale is 11 / 12.5 / 13.5 / 15 / 17 / 20 / 24 px (0.6875, 0.7813, 0.8438, 0.9375, 1.0625, 1.25, 1.5 rem). It is within 1 px of 95% of declarations. The common near-misses are 13 px (111 uses, between 12.5 and 13.5), 14 and 14.5 px (121), 16 px (68), 11.5 px (23) and 20.67 px (1.2917rem, 9). Display sizes (28 px and up, 15 uses) stay bespoke.
- **Radii.** Refining the "~60": there are 116 token uses and 320 pill/circle/0. Of 119 other hard-coded values, 31 are small bar radii of 1–5 px (fine), 25 **equal a token exactly** (12 px = `--r-sm` ×18, 18 px = `--r-md` ×6, 26 px = `--r-lg` ×1; replace mechanically), and about 53 sit between tokens (14 px ×13, 20 px ×9, 10 px ×7, 7 px ×6, 9 px ×4, sheet tops 22–28 px). 113 of the 119 are in `stuti-components.css`.
- **Shadows.** There are 87 `var(--shadow*)` uses and about 30 bespoke drop-shadows (plus focus rings and insets, which are fine).
- **Spacing.** `--gut` is used 3 times, while 102 padding/gap/margin declarations hard-code 18 px.
- **Colour.** About 35 night twins hard-code `#1b150d` to fix `#fff` on `--accent`. One `--on-accent` token in `stuti.css` would collapse them, and it would have prevented faults 1 and 3. `--glass-ground`/`--glass-ink` are defined in `stuti-components.css:4291–2`, not the token file. Literals `#F7EADC` and `#584B3E` (`stuti-components.css:323, 345`) equal `--glass-ground` and a fixed ink on that glass plate. They are deliberate constants across both themes, so they are not faults.
- **Dead rules.** The whole `.seal` day/night/ratna styling in `stuti.css:295–363` is overridden by the glass seal at `stuti-components.css:4294`, which lists every one of those selectors. That is about 15 lines of dead CSS. `.nt-days` (`stuti-components.css:2386`) is used by no component. The 169 same-file and 66 cross-file redeclarations are otherwise deliberate overrides (the compact reader in `stuti-app.css` and the Unified palette).
- **Inline styles.** There are 521 `style={{}}` in `.tsx`, led by practice (41), compass (35) and reader (27). No inline hard-coded colours were found outside `stuti-share.tsx` (canvas image) and `tweaks-panel.tsx` (dev panel).

## Checked and clean

There is no italic anywhere. No `font-family`/`fontFamily` names a face outside the tokens (only `@font-face`, `inherit` and `var(--font-*)`). Every inline `fontFamily` goes through a token.
