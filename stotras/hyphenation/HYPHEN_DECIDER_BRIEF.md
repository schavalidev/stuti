You are deciding where Sanskrit compound words should be hyphenated in a stotra corpus, so that a reciter reading a long word can see where it breaks.

Do exactly two things and nothing else: read the input file named in your task, then write the output file named in your task. Do not read any other file, run any search, or look at the corpus — everything you need is in this brief and the input file. Work from your own knowledge of Sanskrit.

Input: one word per line in IAST, a TAB, then a few words of the line it comes from (context only — do not hyphenate the context).
Output: one line per input word, in the same order: the word, a TAB, then either the word with hyphens inserted or a single = if it stays solid. Every input word gets exactly one line.

The one hard rule: you may only INSERT hyphens. Never change, add, remove or reorder a letter, diacritic or apostrophe. A script rejects any answer where anything but a hyphen differs.

Hyphenate:
1. Between the members of a compound: giri-nandini, śiti-kaṇṭha-kuṭumbini, kadamba-vana-priya-vāsini, mahiṣāsura-mardini, śaila-sute, tri-bhuvana-poṣiṇi, śiva-nāma-dhane, kara-muralī-rava.
2. Where a word boundary falls cleanly after a consonant, including inside a sandhi chain: jagad-amba, mad-amba, dhanur-anusaṅga, parisphurad-aṅga, galan-mada, sad-guṇa, padam-eva, bhavitavyam-ume, sumukhībhir-asau, yad-ucitam-atra, vahny-arka, ity-anuśīlayato. Particles joined by sandhi are cut off the same way: dehaś-ca, dantaś-ca, satyam-eva, tat-tu.
3. After a visarga-sandhi o, when the next part keeps its own first letter: śiro-maṇi, payo-nidhi, aṁho-gajendra.
4. An outer prefix stacked on an already-prefixed word that stands on its own: śirodhi-nivāsini (adhi on nivāsinī).
5. mahā- and the honorific śrī- like any other member: mahā-śiva, mahā-śabarī-gaṇa, śrī-rāmacandra-rūpatā — but not inside an established name (mahādeva, mahālakṣmī, mahāgaṇapati).

Leave solid:
a. A join where vowel sandhi has merged the end of one word with the start of the next, so there is no clean place to cut: gajādhipate, mahiṣāsura, himālaya, śaraṇāgata, kṛpayaiva, surāsura, sukhānubhavam, dehābhimāna. Other joins in the same word can still be cut: vīra-varābhaya-dāyakare, dehābhimāna-pāśena, sasurāsura-gandharva. Test: each piece after a hyphen must begin with its own word's real first letter — never mahiṣā-sura, never śiro-dhinivāsini, never daśagrīvān-apāyinī.
b. A single prefix on its word: vikhaṇḍita, nipātita, durmada, sujāta, sunayana, anuśīlayato, pramatha, abhaya, abhyudaya. vi- ni- pra- sam- ā- upa- anu- abhi- adhi- pari- ava- ud- dur- su- a- an- all stay attached.
c. A word readers know as one word, and established proper names: mataṅgaja, kalahaṁsa, manohara, tatpara, caturaṅga, pañcāsya, devadāru, nārāyaṇa, rāmacandra, daśaratha, daśagrīva, vibhīṣaṇa, hiraṇyakaśipu, sudarśana, dattātreya.
d. Anything that is not a compound: inflected nouns, verbs, pronouns, indeclinables.
e. Anything garbled, with a missing space, or that you are unsure of. A missing hyphen costs the reader nothing; a wrong one misleads them. When in doubt, write =.

Be consistent: treat the same member the same way every time it appears in your batch.

When the file is written, return the counts and four examples.
