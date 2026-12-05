# Brief — accented Vedic text checked against stotranidhi (S107, 5 Dec 2026)

You are one of several agents. The job is a READ-ONLY check: does the accented (svara-marked)
Devanāgarī in this corpus agree with what stotranidhi.com prints? The user wants to know how
close the two are, because stotranidhi is to be treated as the base for accented text.

Corpus root: /Users/bhavanisrikrishna/Documents/Stuti/stotras  (run commands from there)

## Hard rules
- Do NOT edit any corpus file, and do NOT edit bin/stotranidhi_accent_check.py or any other shared
  tool. If you need a variant of the tool, copy it into your scratch folder
  /private/tmp/claude-501/s/906886173119/scratchpad/<your ID>/ and change the copy.
- The only file you write in the repo is your findings file:
  bin/cache/accent_check/findings/<your ID>.md
- Never judge from memory which accent is right, and never type or reconstruct accented text.
  Report what the corpus prints and what the page prints, lifted by machine. A dropped anudātta
  is invisible to the eye; trust the tool's code points, not your reading.
- Accent is śākhā-specific. Each corpus file names its śākhā in its header
  (`Recension / śākhā:` or the Title). A stotranidhi page in ANOTHER śākhā is not a witness for
  the file at all: say so and stop on that file; do not list its differences as errors.
  (Known trap: stotranidhi's Devī Sūktam page is not the Śākala text; its Rātri Sūktam page is.)
- HARD DEADLINE 22:12 IST today. Run `date` now and again as you go. Write your findings file
  EARLY with whatever you have, and update it as you learn more. A partial file at 22:12 is
  useful; a perfect file at 22:20 is lost.

## The tool
    python3 bin/stotranidhi_accent_check.py <corpus file> [--url URL] [--url URL2 ...]
Without --url it uses the https://stotranidhi.com/... address cited in the file header. It prints
one line of counts and writes bin/cache/accent_check/<path with / as __>.md (and .json) listing
every accented corpus line that is not `same`, with the differing characters and code points.
Classes: same (words and accents agree), accent (same words, different accent marks),
text (line found on the page but the words differ), absent (not found on the page).
Only corpus `deva:` lines that carry an accent mark are checked.
Fetched pages are cached as plain text in bin/cache/stotranidhi/.
The first pass has ALREADY been run on every file; its outputs are in bin/cache/accent_check/.

Already levelled by the tool (never report these): stotranidhi's ASCII colon for visarga; its
Latin ” for the dīrgha svarita ᳚; order of accent mark and anusvāra; spaces, daṇḍas, digits,
hyphens. NOT levelled, so judge them yourself and report them as convention, not error:
line division (the corpus may split or join lines differently), `ग्ं` / `ग्ग्ं` / `ꣳ` nasal spellings,
anusvāra against a class nasal (`ं` vs `ङ्`/`म्` …), ॐ against ओं at odd places.

## Reaching stotranidhi
It answers 403 without a browser User-Agent. Use:
    python3 bin/fetch_source.py <url> -o <file>          # clean page text
    curl -sL -A 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36' <url>
Search: https://stotranidhi.com/?s=<words>  (and /hi/?s=<words> for the Devanāgarī side).
A Telugu-script page (address ends -in-telugu/ or has no language suffix) has a Devanāgarī twin,
usually https://stotranidhi.com/hi/<slug>-in-sanskrit/ or -in-hindi/ ; the Telugu page's HTML
links to it (look for hreflang or the language list). Guessed addresses often 404: confirm.
Be polite: one request at a time, a second's pause between.

## Classify every real difference as one of
 (a) convention only — spelling/line-division habit, no difference a reciter would hear
 (b) corpus differs from the stotranidhi page in ACCENT (same words) — give line, both readings, code points
 (c) corpus differs from the page in WORDS — give line and both readings
 (d) recorded — the file's own header (`Recension note`, `Source / recension`, `Accent`) already
     says this line was taken from another witness or corrected; quote the few words that say so
 (e) different lineage — the corpus text plainly comes from another source (for example it has
     vignanam-style hyphenated sandhi like `ओ-म्भूः`, or the header names another source for accent)
 (f) other śākhā / no such page on stotranidhi
 (g) tool artefact — say what fooled the tool

## Findings file format (plain, short; no essays)
For each file:
    ### <corpus path>
    Page(s): <URL(s) actually compared>   Śākhā of file: …   Śākhā of page: …
    Counts: <the tool's count line after your final run>
    Verdict: one line — e.g. "agrees throughout", "agrees except 2 accent marks",
             "different lineage (vignanam-style); N of M lines still agree in accent",
             "stotranidhi has no accented page in this śākhā"
    Differences: one bullet per real difference: file line no. · class letter · corpus reading ·
                 page reading · code points that differ. Cap at 40 bullets per file; if more,
                 give the count, the pattern, and ten examples.
End the file with one line: DONE or PARTIAL (and what is left).
Your reply to me: under 120 words — verdict per file and the count of (b) and (c) items.
