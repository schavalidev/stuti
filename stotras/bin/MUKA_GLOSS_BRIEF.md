# Mūka Pañcaśatī meanings — brief for the glossing agents (S139)

You write the English (`en`), Telugu (`tel`) and Hindi (`hi`) meaning of a range of verses
of one śataka of the Mūka Pañcaśatī, the five hundred verses to Kāmākṣī of Kāñcī by the poet
Mūka. The file has only `deva:` and `iast:`; those must not change.

## Tools

    cd /Users/bhavanisrikrishna/Documents/Stuti/stotras
    python3 -I bin/merge_meanings.py check <file.txt> <part.json> --from N --to M

Write your part as JSON in the scratchpad path you are given:

    {"1": {"en": "...", "tel": "...", "hi": "..."}, "2": {...}, ..., "colophon": {...}}

Keys are the verse numbers of your range; add `"colophon"` only if your range ends at the
last verse of the file. Run `check` until it prints OK. Write the JSON in parts of about 25
verses and re-read it before the final check, so nothing is truncated.
**Never edit the .txt file and never run git.** Do not explore the rest of the repository.

## What a meaning is

- Translate the verse: what it says, of its own words only. A sentence or two. A meaning, not
  a commentary. Do not explain, moralise or add what the verse does not say.
- Mūka's verses are dense with puns and long compounds. Give the plain primary sense; where a
  double meaning is the whole point of the verse, give it in a short second clause.
- The three languages say the same thing at about the same length.
- The colophon: `Thus ends the Āryāśatakam.` / `ఇది ఆర్యాశతకం సమాప్తం.` / `इति आर्याशतक समाप्त।` in
  the shape of its own title.

## Register — the reader is an elder reciting at home, not a scholar

- Short sentences, plain words, formal and respectful. No slang, no contractions, no literary
  flourish, no rhetorical questions of your own. One line per field. No markup, no asterisks,
  no italics, no quotation of the Sanskrit.
- Never name a source, edition, website or commentator.
- The Goddess and Śiva are spoken of with reverence. Lowercase pronouns (she, her).

## English

- Names in IAST: Kāmākṣī, Kāñcī, Kampā (the river), Ekāmranātha, Śiva, Manmatha / Kāma,
  Pārvatī, Himavat. Keep the vocatives the verse uses: `O Kāmākṣī`, `O Mother`.

## Telugu

- Plain, respectful book Telugu, as read aloud at home. Not Bible style: never చూడుడు, ఏలయన.
  Use రోజు, not దినం.
- Homorganic nasal with anusvāra: కంచి, శంకరుడు.
- Watch the accusative of a relative or adjective phrase: మిగిలిన దానిని, never మిగిలినదిని.
- Natural Telugu word order, verb last. Do not carry the English across in Telugu letters.

## Hindi

- Plain, respectful standard Hindi (not Sanskritised beyond what devotional Hindi uses).
  Natural Hindi word order.

## When the text looks wrong

Do not fix it. Translate what the verse plainly means, and list the verse and the doubt in your
final reply. Bracketed readings `[-…]` are printed variants; translate the main reading.

Final reply: the JSON path, the OK line from `check`, and any doubts — nothing else.

## Bracketed variants

Some lines carry a printed variant in square brackets, often at the end of the line:
`कञ्चन काञ्चीतिलकं [-निलयं] करधृत…`. The corpus writes a variant in round brackets
directly after the word it replaces: `काञ्चीतिलकं(काञ्चीनिलयं)`. For each square bracket in
your range, add to your JSON, under the key `"_brackets"`, the exact line (deva or iast, as it
stands in the file) and the same line rewritten in that form — square bracket removed, round
bracket placed after the word it replaces, holding the whole alternative word:

    "_brackets": {"2": [["<old deva line>", "<new deva line>"], ["<old iast line>", "<new iast line>"]]}

Copy the old line from the file by machine (read it, do not retype it). Change nothing else.
Where you cannot tell which word the variant replaces, leave it out and say so in your reply.
