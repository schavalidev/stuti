# Mahābhārata meanings — brief for the glossing and checking agents

You write the English (`en`) and Telugu (`tel`) meaning of every unit of one adhyāya of the
Gītā Press Mahābhārata. The Sanskrit (`deva`), its IAST and the Gītā Press's own Hindi
translation (`hi`) are already in the file and must not change.

## Tools

    cd /Users/bhavanisrikrishna/Documents/Stuti/stotras/bin
    .venv/bin/python mahabharata/mbh_gloss.py skeleton <adhyaya.txt> <work.json>
    .venv/bin/python mahabharata/mbh_gloss.py check    <adhyaya.txt> <work.json>
    .venv/bin/python mahabharata/mbh_gloss.py path     <adhyaya.txt>

`skeleton` writes every unit of the file, keyed, with its `deva` and `hi` and empty `en` and
`tel`. Fill them in and run `check`: it refuses a missing or malformed meaning and, when
everything is right, saves the meanings to the repository (`path` says where). Keep your work
file in the scratchpad. **Never edit the .txt file, and never run git.** The text is rebuilt
from the pipeline and the meanings are merged in from the saved JSON.

For a long adhyāya, fill the work file in parts (for example 40 units at a time) and re-read
it before `check`, so that nothing is truncated.

## What a meaning is

1. **Translate the Sanskrit verse.** The Gītā Press Hindi is beside it as your guide to the
   sense, the names and the construction. Follow the Hindi wherever it settles a doubt; it is
   the authority's own reading. Do not translate the Hindi word for word; translate the verse.
2. **One verse, one meaning.** Where the print translates several verses together, its Hindi
   stands under the last of them and the others have none. Each verse still gets its own
   meaning, of its own words only.
3. **A speaker line** (`वैशम्पायन उवाच`) opens the meaning: `Vaiśampāyana said: …` and in
   Telugu `వైశంపాయనుడు ఇలా అన్నాడు: …`. Use the speaker's name as the verse gives it.
4. **Bracketed units** (`none.N`) are the Southern additional readings the print includes.
   Translate them like any other verse.
5. **The colophon** gets a short meaning in the form: `Thus ends the 12th adhyāya, called
   "…", in the … of the Ādiparvan of the Śrī Mahābhārata.` Telugu likewise
   (`ఇది శ్రీమహాభారతంలో ఆదిపర్వంలో … అనే పన్నెండవ అధ్యాయం.`).
6. **Length.** About as long as the verse needs: a sentence or two. A meaning, not a
   commentary. Do not explain, moralise or add what the verse does not say.

## Register — the reader is an elder, not a scholar

- Short sentences, plain words, one idea each. Formal and respectful. No slang, no
  contractions, no jokes, no literary flourish, no rhetorical questions of your own.
- Deities, sages, elders and the departed are spoken of with respect. Say "the forefathers",
  never "the dead".
- Never ambiguous: the reader must always know who acts and to whom.
- One line per field. No markup, no italics, no asterisks, no quotation of the Sanskrit.

## English

- Names in IAST with diacritics: Yudhiṣṭhira, Bhīṣma, Kṛṣṇa, Duryodhana, Droṇa, Kuntī,
  Pāṇḍavas, Kauravas, Dhṛtarāṣṭra, Saṁjaya, Vaiśampāyana, Janamejaya.
- Keep the epithets and vocatives the verse uses, rendered plainly: `O king`, `O best of the
  Bharatas`, `O son of Kuntī`. Do not swap an epithet for a name the verse withholds.
- Lowercase reverential pronouns (he, his), as the rest of the corpus.
- Fixed renderings: dharma stays `dharma`; brāhmaṇa `brāhmaṇa`; kṣatriya `kṣatriya`;
  yajña `sacrifice`; tapas `austerity`; svarga `heaven`; ṛṣi `sage`; deva `god`;
  asura / dānava `asura` / `dānava`; rākṣasa `rākṣasa`.

## Telugu

- Plain, respectful book Telugu, the register of a Telugu Mahābhārata read aloud at home.
  Not Bible style: never చూడుడు, ఏలయన, ఇదిగో as a sentence opener.
- Write the homorganic nasal with anusvāra: సంగ్రామం, not సఙ్గ్రామం.
- **Watch the accusative of a relative or adjective phrase**: పరమైన దానిని, మిగిలిన దానిని —
  never పరమైనదిని or మిగిలినదిని. This is the most frequent Telugu fault found in the
  earlier passes.
- Names in their Telugu form: యుధిష్ఠిరుడు, భీష్ముడు, కృష్ణుడు, ద్రోణుడు, కుంతీ, ధృతరాష్ట్రుడు.
- Natural Telugu word order: verb last. Do not carry the English sentence across in Telugu
  letters.

## When the text looks wrong

The text was decoded from the print by machine and checked, but a few faults remain: a word
split by a stray space, a line of Hindi inside the Sanskrit, a verse number missing. Do not
fix the text. Translate what the verse plainly means, using the Hindi, and list the key and
the fault in your final reply, so it can be fixed in the pipeline.

## The checking agent

You check one adhyāya that another agent has glossed. Read the file and the saved meanings
(`path` gives the JSON). For every unit, read the Sanskrit and the Hindi first, then the
meaning, and correct it where it:

- says something the verse does not say, or drops a clause, a negation or a name;
- names the wrong person, or gives one person's action to another;
- reads a vocative as a name, or the reverse;
- has a malformed Telugu case ending (above all the accusative), a Hindi-shaped construction
  in Telugu, or Bible-style Telugu;
- breaks the register rules above.

Do not rewrite a meaning that is right merely to say it your way. Make the corrections in a
work copy of the JSON (same keys, en and tel only), and save it with `check`. Report how many
units you corrected and the three most serious corrections.
