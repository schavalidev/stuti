> SUPERSEDED 26 Dec 2026 (S112): the user ruled that book Telugu is fine and only Bible style is to go. Use bin/tel_bible_sweep.py. This brief is kept for the five files rewritten under it.

# Brief: rewrite the Telugu meanings in spoken Telugu (S112, 26 Dec 2026)

The user is a Telugu speaker. They read the `tel:` meanings and said they sound like old
Christian-sermon Telugu (చూడుడు, కాపాడుడు, రక్షించుగాక), not the Telugu people speak. They want
every Telugu meaning in the corpus in **plain spoken Telugu**, the way a family talks at home,
while staying respectful. They approved the samples below. Follow them.

## What you change

Only the `tel:` meaning lines. Never touch `deva:`, `iast:`, `en:`, `hi:`, headers or anything
else. The tool enforces this:

    python3 bin/tel_rewrite.py dump  <file>              # every tel: field, numbered, with its deva and en
    python3 bin/tel_rewrite.py apply <file> <new.json>   # {"<i>": "<new Telugu>", ...}

Run both from `stotras/`. Write your JSON in the scratchpad given to you, never inside the repo.
Each value is ONE line, no line breaks. Run no git command except `git show HEAD:<path>` to read.

## The rules

1. **Spoken verb forms.** చూసింది, చూడండి, చూడు, కాపాడాలి, ఇచ్చాడు, వెళ్తున్నాడు. Never the old
   forms: చూచెను, చూడుము, చూడుడు, రక్షించుగాక, పలికెను, ఇట్లనెను, ఉండెను, చేయవలెను,
   -చుండెను, -చున్నది. A wish ("may she grant") becomes ఇవ్వాలి / ప్రసాదించాలి / కలిగించాలి.
2. **Drop the book grammar.** No యొక్క. No -బడిన / -బడెను passives ("ఆయనచే పూజింపబడిన" →
   "ఆయన పూజించిన"). No ఏలయన (say ఎందుకంటే). No -మును / -ముచే / -మునందు case forms where a
   spoken form exists: ముఖమును → ముఖాన్ని, ఆ దేశమునందు → ఆ దేశంలో.
3. **Short sentences, simplest level.** One idea each. Break a long chain of epithets into two or
   three plain sentences. The user chose the simpler version over the first one.
4. **Keep real Telugu words.** Change old grammar, not genuine vocabulary. పులకలు is a real
   word, so it stays. Sanskrit names and well-known terms (నమస్కారం, ప్రసాదం, భక్తులు, సంసారం)
   stay. An obscure Sanskrit compound can be said in plain words.
5. **Respect follows the relationship.** Use మీరు and the polite imperative (చూడండి, కాపాడండి)
   for a guru, for a younger person speaking to an elder or a queen, and for Sītā, as Hanumān
   speaks to her. An elder speaking to a younger person uses నువ్వు (Sītā to Hanumān). In a
   prayer addressed to a deity, keep నీవు/నువ్వు, as Telugu people pray ("అమ్మా, నన్ను కాపాడు").
   Use మీరు to a deity only where the verse itself is formal. Sanskrit has no such difference.
   Judge from the forms of address (devī, ārya, bhavān/bhavatī mean మీరు) and from who speaks.
6. **Explain an image that would confuse a literal reader.** If the Sanskrit has a picture that
   means nothing in plain Telugu, say what it means in a few words. Example: in Kanakadhārā 9 the
   devotee is a చాతక పక్షిపిల్ల, the bird that drinks only rain. Say "వాన కోసం ఎదురుచూసే చాతక
   పక్షిపిల్లలా". A bare "little bird in the rain" means nothing; such a bird just gets wet and
   can't fly. Add explanation only where it is needed, keep it to a clause, and never add a
   claim the verse does not support.
7. **Same meaning, nothing lost, nothing added.** Every point of the Sanskrit (and of the English
   beside it) must still be there: who acts, to whom, what is asked. Check against the `deva` and
   `en` the dump gives you. Do not drop an epithet that carries sense. Keep wordplay where you can
   (ఒకే దంతం అయినా ఎన్నో వరాలు).
8. **Respectful always.** Simple is not slangy. No rude or crude words. Deities, gurus and
   forefathers are spoken of with respect (ఆయన, ఆమె, వారు; never వాడు/అది for them).
9. **Explanatory notes after the meaning** (a ` — ` and a commentary sentence) get the same
   treatment: spoken Telugu, short sentences.
10. **Lists** (things to offer, names) stay lists, same order, same items.
11. **Correct Telugu.** Watch case endings: మిగిలిన దానిని, not మిగిలినదిని; పరమైన దానిని, not
    పరమైనదిని. Use spoken forms consistently within a line; don't mix చూచెను and చూసింది.

## Approved samples

Old: శరీరమంతా గగుర్పాటు (పులకలు) అనే ఆభరణంతో అలంకృతమైన హరి శరీరాన్ని ఆశ్రయిస్తున్న — … — మంగళదేవత (లక్ష్మి) యొక్క ఆ కడగంటి చూపు నాకు మంగళాన్ని ప్రసాదించుగాక.
New: తమాల చెట్టు నల్లగా ఉంటుంది, దాని నిండా మొగ్గలు ఉంటాయి. ఆడ తుమ్మెద ఆ చెట్టు దగ్గరికి వెళ్లినట్లు, లక్ష్మీదేవి చూపు శ్రీహరి మీదికి వెళ్తుంది. ఆనందంతో ఆయన ఒళ్లు పులకరించింది, ఆ పులకలే చెట్టు మొగ్గల్లా ఉన్నాయి. అన్ని సంపదలూ ఉన్న ఆ చూపు నాకు శుభం కలిగించాలి.

Old (Hanumān to Sītā): ఓ మహాభాగా! నేను వానరుడను, ధీమంతుడైన శ్రీరాముని దూతను. ఓ దేవీ! శ్రీరాముని పేరుతో ముద్రితమైన ఈ అంగుళీయకమును చూడుము.
New: అమ్మా, నేను వానరుణ్ణి. బుద్ధిమంతుడైన శ్రీరాముడు పంపిన దూతను. ఈ ఉంగరం చూడండి. దీని మీద రాముడి పేరు ఉంది.

Old: దానిని గ్రహించి, భర్త చేతి ఆభరణమును చూచుచు, జానకి భర్తనే పొందినట్లు సంతోషించెను.
New: సీతమ్మ ఉంగరం తీసుకుని చూసింది. అది తన భర్త చేతి ఉంగరం. భర్తే వచ్చినంత సంతోషపడింది.

Old: …రాహువునుండి విడువబడిన నక్షత్రరాజు వలె ప్రకాశించెను.
New: సీతమ్మ కళ్ళు పెద్దవి, కళ్ళ కొనలు ఎర్రగా, తెల్లగా ఉంటాయి. ఆ క్షణం ఆమె ముఖం వెలిగిపోయింది. గ్రహణం వదిలిన తర్వాత చంద్రుడు మళ్ళీ వెలిగినట్లు ఉంది.

Old (Sītā to Hanumān): …సముద్రము, ప్రశంసనీయమైన పరాక్రమముతో దాటిన నీచే గోష్పదముగా చేయబడినది.
New: ఆ సముద్రం నూరు యోజనాల వెడల్పు, దాని నిండా మొసళ్లు. అలాంటి సముద్రాన్ని నువ్వు ఆవు అడుగులో నిలిచిన కొంచెం నీళ్లను దాటినంత తేలికగా దాటావు.

Old: కరుణాసముద్రుడా, భవసాగర దుఃఖముచే వ్యథచెందిన నా హృదయమును రక్షించుము; … ఓ శంకర దేశికా, నీవే నాకు శరణము.
New: మీకు చాలా దయ. సంసార కష్టాలతో నా మనసు బాధపడుతోంది. నన్ను కాపాడండి. అన్ని శాస్త్రాల సారం నాకు అర్థమయ్యేలా చేయండి. శంకర గురువుగారూ, మీరే నాకు దిక్కు.

New (Liṅgāṣṭakam 2): దేవతలు, మునులు పూజించే లింగం ఇది. మన్మథుణ్ణి కాల్చి బూడిద చేసిన దయగల లింగం ఇది. కైలాసాన్ని ఎత్తబోయిన రావణుడి గర్వాన్ని అణచిన లింగం ఇది. ఎప్పుడూ శుభం కలిగించే ఆ సదాశివ లింగానికి నేను నమస్కరిస్తున్నాను.

A line already in good spoken Telugu may stay as it is, or need only a word changed.
