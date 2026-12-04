# Night theme audit, roman and Telugu (S102, 4 Dec 2026)

Evidence: `stuti-app/reports/ui-sweep/roman-night/` and `telugu-night/` (198 screens each), compared against `roman-day/` and `telugu-day/`. Build f5014675. Read alongside `styles.md`. About 35 screenshots were read, covering home, daily, calendar, settings, plans, practices, both practice pages, japa, search, both library lenses, four deity books, five vratas and five readers. Contrast figures come from pixels sampled off the screenshots. Nothing outside this file was changed.

## Findings

### 1. The chosen option in Settings cannot be read at night
- **What**: In "Reciter" and "The ending the name takes", the selected choice ("Male", "None"; పురుషుడు, ఏదీ లేదు) is near-black text on a dark brown pill. The contrast is 1.6:1.
- **Where**: settings, in both slices. `roman-night/shots/settings.png`, `telugu-night/shots/settings.png`.
- **Cause**: `stuti-palette.css:93` gives `.sk-seg button.on` and `.fsel-pills .fsel-item.on` a soft dark tint at night (`color-mix(accent 19%, surface-2)`). Line 96 still applies `color:#1B150D`, which was written for a solid gold fill, to the same two selectors. The older twin `stuti-components.css:1261` does the same.
- **Fix belongs in**: design (`stuti-palette.css`). Remove `.sk-seg button.on` and `.fsel-pills .fsel-item.on` from line 96 so they keep `var(--accent-ink)` from line 84. The `.fsel-pills` variant is not in the sweep, but it gets the same rule and so has the same fault.
- **Severity**: high. This is the main settings card, and it is unreadable.

### 2. "Itara Devatās" fades into its cream tile at night
- **What**: The word tile in the Deva grid is pale gold on the fixed cream plate, at 1.8:1. By day it is dark olive.
- **Where**: browse/deity (also search, behind the blur), in both slices. `roman-night/shots/browse_deity.png`, compared with `roman-day/shots/browse_deity.png`.
- **Cause**: `stuti-components.css:340` `.niche-pic .niche-word { color: color-mix(in oklab, var(--accent-ink) 82%, #3A2A18) }`. `--accent-ink` turns light at night, but the plate stays `#E8DCC8` (line 377–378). The deity names next to it are pinned to `#2B2017` (line 347) for this exact reason.
- **Fix belongs in**: design. Pin `.niche-word` to a fixed dark ink as well, for example the day value or `#3A2A18`, so it does not follow the theme.
- **Severity**: high. A main library tile is unreadable.

### 3. The Record chip is dim red on dark (confirms styles.md fault 2)
- **What**: The "● Record" chip in the reader bar is `#a5281c` on the dark bar. The contrast is 2.4:1, and the label reads as a dull smudge.
- **Where**: readers with the record layer (ganesha/guru/pitr), in both slices. `roman-night/shots/reader_ganesha_ganesha_vighnesvara_astottara_satanamavali.png`.
- **Cause**: `stuti-app.css:105–106` hard-codes `#a5281c` and `#c0392b`.
- **Fix belongs in**: this side (`@design` block in `stuti-app.css`, then `mirror-to-design.mjs`). Use `var(--caution)` and the `color-mix` with `--surface`, as styles.md says.
- **Severity**: medium.

### 4. Not seen on screen, confirmed from code only
The sweep does not reach the Follow consent sheet, the account/dana/feedback/limits/tithis screens, or the error boundary, so the shots can neither confirm nor clear these. In the code:
- `.rd-follow-act.primary` (`stuti-app.css:59`) is `#fff` on `--gold-deep`, which is `#FFFFFF` at night (`stuti.css:183`). It is white on white. **High.** This side.
- `.dana-cta` (`stuti-components.css:3355`) is `#fff` on accent, with no night twin. **Medium.** Design.
- The error-boundary button (`stuti-main.tsx:835`, `stuti-wide-main.tsx:579`) is the same. **Low.** Design.

A sweep entry for one of the dana screens and for the Follow sheet would let the next pass see them.

### 5. Every glass seal and emblem is a bright cream disc at night (ruling, not a fault)
- **What**: The emblem discs on vratas, practices, plans and the reader cover, and the twelve deity tiles, keep their day cream ground. On the dark page they are the brightest objects on the screen.
- **Where**: `roman-night/shots/vrata_ekadashi.png`, `practices.png`, `plans.png`, `browse_deity.png`.
- **Cause**: deliberate. `--glass-ground` and `#E8DCC8` are constant across themes (`stuti-components.css:377–382`, `4291`), and the colour art has a white ground baked in.
- **Fix belongs in**: design, only if she wants it: a `brightness(.85)` or a warmer `--frame-c` at night. Flagged only so it is ruled on once.
- **Severity**: low.

## Outside this slice, but found here (serious)

- **Varalakṣmī Vratam shows Gaṇeśa's birth story.** This happens in both themes and every language whenever the page is reached after another vrata with a story. `roman-night/shots/vrata_varalakshmi.png`. The data is correct (`parva-stories/shravana.js` has the Cārumatī kathā). The cause is `ParvaStory` in `stuti-vrata.jsx:437`/`stuti-vrata.tsx:454`: `if (!PS || st) return;` never reloads when `v.id` changes, because `st` still holds the previous vrata's story. Fix in design: reset on `v.id` (`key={v.id}` on `<ParvaStory>`, or `setSt(PS.get(v.id))` at the top of the effect). This is a high-severity content fault. The page also prints the source line (`vr-source`, "Śiva Purāṇa…") to the reciter. The day auditors should weigh that against the reader-never-sees-sources rule.

## Checked and clean (night)

- Home: the night sky, stars, moon, compass and Tirupati chip all lift. The pañcāṅga moon phase matches Kṛṣṇa Ekādaśī. Card edges hold on the dark ground.
- Calendar: event dots turn white and the special-day dot stays gold, so the difference survives. The amāvāsyā disc (8th) is dark but rimmed and visible. The pūrṇimā disc (24th) is light. The today cell keeps its outline. The event cards have visible borders.
- Lens pills and the deity sub-filter (`fsel-index`) are legible. The selected lens is white on a tint.
- Solid gold buttons (Record in japa, Tell me when it's ready, Begin and count the days, Done in search, the selected weekday) have dark ink on gold or white and read well.
- Hymn-card leads are deity-tinted and lift correctly (L 0.82 at night against 0.42 by day). The plan "Begin" badges are legible.
- Body text, eyebrows, list rules and step timelines in vratas, practices and deity books are all readable. The faint japa bead ring is the same by day, so it is not a night fault.
- The Telugu night shows no fault beyond findings 1 and 2. The vr-dont eyebrow and the rules lift correctly.
- No italics, and no light-boxed illustration other than the deliberate seals in finding 5.
