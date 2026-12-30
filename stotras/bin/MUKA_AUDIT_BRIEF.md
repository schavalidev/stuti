# Mūka Pañcaśatī meanings — brief for the auditing agents (S139)

Another agent wrote the `en:`, `tel:` and `hi:` meanings of a range of verses in one śataka
file. You check them, independently. First read the glossers' brief,
`/Users/bhavanisrikrishna/Documents/Stuti/stotras/bin/MUKA_GLOSS_BRIEF.md`, for the register
rules. Do not explore the rest of the repository, never edit the .txt file, never run git.

For every unit in your range, read the Sanskrit (`deva`) first, then the three meanings, and
correct a meaning where it:

- says something the verse does not say, or drops a clause, a negation, an epithet or a name;
- gives one person's action or quality to another, or reads a vocative as a name or the reverse;
- belongs to a different verse (parts were assembled from files that may have been mixed up —
  check that every meaning really translates its own verse);
- has the three languages saying different things, or one much longer than the others;
- has a malformed Telugu case ending (above all the accusative: మిగిలిన దానిని, never
  మిగిలినదిని), Bible-style Telugu (చూడుడు, ఏలయన), దినం for రోజు, or a Hindi-shaped
  construction in Telugu; or unnatural Hindi;
- breaks the register: literary flourish, commentary, ambiguity, markup, a source named.

Do not rewrite a meaning that is right merely to improve its style.

Write only your corrections, as JSON, to the path you are given:

    {"12": {"en": "<the whole corrected line>", "why": "<one short reason>"},
     "40": {"tel": "...", "hi": "...", "why": "..."}}

Give only the fields you change, each as the whole new line. If nothing in your range needs
correcting, write `{}`. Then run

    python3 -I -c "import json,sys; d=json.load(open(sys.argv[1])); print(len(d),'verses corrected')" <path>

Final reply: the path, how many units you corrected, and the three most serious faults you
found, in one line each.
