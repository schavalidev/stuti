#!/usr/bin/env bash
# Regenerates src/ from design_handoff_stuti/app/ end to end. Safe to rerun
# any time the prototype changes: every step is a deterministic script, no
# hand edits live only in src/. Nothing here deletes the src/ tree wholesale
# — transform.mjs overwrites the modules it owns and removes only those
# whose source file has gone (see manifest.json); everything hand-authored
# is restored by setup-entry.mjs from ./templates.
#
# Order matters. fix-name-collisions must precede fix-missing-imports: the
# .js/.jsx self-import collisions masked some "cannot find name" errors,
# and fix-missing-imports reads tsc's output for exactly those.
set -euo pipefail
cd "$(dirname "$0")"
node analyze.mjs
node transform.mjs
node fix-special-cases.mjs
node fix-names-round2.mjs
node fix-nitya-queue.mjs
node fix-alias-collisions.mjs
node fix-name-collisions.mjs
node fix-hand-patches.mjs
node fix-follow-seam.mjs
node fix-record-seam.mjs
node fix-gate-seam.mjs
node fix-count-seam.mjs
node fix-search-seam.mjs
node fix-perf-seam.mjs
node fix-relay-seam.mjs
node fix-legal-seam.mjs
node fix-notify-seam.mjs
node fix-account-seam.mjs
node fix-feedback-seam.mjs
node fix-dana-seam.mjs
node fix-deeplink-seam.mjs
node fix-corpus-seam.mjs
node fix-await-loading.mjs
node fix-genre-tabs.mjs
node fix-deity-head.mjs
node fix-search-no-word.mjs
# each pārāyaṇa page lists its text in order; the Vidhānam pill points at a
# real vidhi or is hidden; Rāmāyaṇam and Purāṇas open a list (S108 audit).
node fix-parayana-seam.mjs
# the next date of every vrata is a day of ephemeris walking, and it was
# being walked again on every launch; let the answer survive one.
node fix-vrata-cache-seam.mjs
# Was written but never listed here, so every full port silently dropped
# the meaning-gap notice from the reader and left a blank page over a
# text whose meanings are not written. Found 27 Oct 2026.
node fix-meaning-gap-seam.mjs
# the verse view sets the next ślokas under the card on a sahasranāma, whose
# four-name śloka otherwise left most of a phone's screen empty (S104).
node fix-verse-ahead-seam.mjs
# the app is called Anushtaanam since 27 Nov 2026; the design still says
# Stuti, so without this every port would put the old name back.
node fix-app-name.mjs
node fix-onboard-tithis.mjs
node fix-deity-seal.mjs
node fix-home-tithi.mjs
node fix-parayana-tiles.mjs
node fix-sukta-order.mjs
node setup-entry.mjs
# after setup-entry, which is what copies the design's CSS in: the fonts
# step edits that copy, so running it first leaves it nothing to strip
# and the @import to Google survives into the build.
node fix-local-fonts.mjs
node fix-font-licence.mjs
node fix-backdrop-prefix.mjs
node fix-missing-imports.mjs
# record which design commit src/ now corresponds to (read by
# ../check-design-updates.sh)
git -C ../../.. log -1 --format=%H -- design_handoff_stuti/ > .ported-at 2>/dev/null || true
echo "pipeline complete (ported design @ $(cut -c1-9 .ported-at 2>/dev/null || echo 'uncommitted'))"
# last word, and they fail the run: src/ can name a painting that was never
# copied into public/, and it can carry a finished text that no catalogue row
# claims — in both cases the build is clean and the reader is short one thing
# the two bodies of text the app fetches a month at a time, which no
# string-literal check can see (see the script's own note)
# the hymns are data, not program: let the engine read them as JSON
node fix-data-as-json.mjs
# and then part the catalogue from the hymns, so the list of names no
# longer drags every verse in the app into the launch chunk. After
# fix-data-as-json: it reads the JSON literal that step leaves behind.
node fix-defer-bodies.mjs
node fix-sheet-backstop.mjs
node fix-audit-routes.mjs
node copy-parva-chunks.mjs
node check-assets.mjs
node check-data.mjs
node check-links.mjs
node check-stamp.mjs
# very last: the ported verses were only needed by the checks above
node fix-no-bundled-texts.mjs
