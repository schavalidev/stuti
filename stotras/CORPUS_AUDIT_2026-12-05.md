# Corpus audit — 5 December 2026 (S106)

**Scope.** Four checks, in one evening, with a fixed stop.

1. The machine lint (`bin/corpus_lint.py`) and the header checks (`bin/audit.py --checks`) over all 2,144 files.
2. A machine collation of every file that cites a stotranidhi.com page against that page: 593 files compared, verse by verse.
3. A close reading of a sample by 28 agents, one per shelf: 149 files, 3111 units, about 5% of the corpus by size. Each agent read the Sanskrit, the IAST and the three meanings of every unit it was given. A second agent then tried to refute every serious finding.
4. Three agents ruled on the lint's high findings, and thirteen ruled on the places where the corpus and stotranidhi differ.

**What this audit is not.** About 95% of the corpus was not read in this pass. The sample shows how often faults occur on each shelf. It does not find all of them. stotranidhi is a witness and not the authority, so a difference from it is listed as a fault only where the corpus reading is wrong on its own evidence.

**The second-reader pass did not run.** Every serious finding below was to be re-read by a
second agent asked to refute it. The session's model limit was reached at 10:30 pm, with the
stop already set for that hour, and the 28 refutation agents failed without starting. So the
findings in §2 are each the judgement of one reader. Expect some of them to be wrong: on an
earlier pass of this kind, a second reader overturned roughly one finding in ten.

**Nothing was changed.** No corpus file was edited. Every quoted text below was checked by machine to be present in the file, byte for byte; 0 findings whose quote was not found were discarded.

---

## In short

The corpus is in good order. Nothing found tonight threatens a release, and the two
machine checks that cover all 2,144 files came back with no new class of fault.

What a close reading of a twentieth of it does say is that the Devanāgarī carries a thin,
even scatter of one-letter slips — a dropped mātrā, two letters transposed, a conjunct read
as a single letter — and that where the Devanāgarī slipped, the IAST beside it almost always
slipped the same way, because it was copied rather than generated. **27 of these are certain
without any witness**, because the file contradicts itself: the word is not a word, or the
file's own meanings translate a different word. Those are one-letter fixes awaiting a ruling.

Two findings are larger than the rest and are not one-letter work:

- `devi/goda/04_naacciyar_tirumozhi.txt` — the Tamil in the `deva` field is broken in **all
  143 units**: vowel signs stand before their consonant some 1,600 times and the ி sign is
  missing about 800 times. The file is unreadable as Tamil.
- `devi/lakshmi/18_lakshmi_gadyam.txt`, passage 10 — the middle of the passage is absent and
  an English placeholder stands in its place in both `deva` and `iast`.

The collation against stotranidhi is reassuring: of 12,245 verses compared across 593 files,
the two agree letter for letter everywhere but 714 places, and of the 390 of those that agents
ruled on, **186 are errors on stotranidhi's own pages and 14 are slips in the corpus**. The
site is the weaker witness, as the project's rules already say.

Three things need your ruling before anyone can act, and none is mechanical: whether the
one-letter fixes may be applied without a printed witness; what to do about the Nācciyār
Tirumoḻi file; and whether the Telugu name tables that write the sunna before న and మ
(296 rows in 21 files) are wrong or are the Telugu print's own habit.

---

## 1. The numbers

| | count |
|---|---:|
| Units read closely | 3111 in 149 files |
| Serious findings (one reader each, unverified) | 161 |
| …of which the file contradicts itself (certain) | 27 |
| Mid findings | 325 |
| Minor findings (register, typos; in `audit_s106/collected.json`) | 393 |
| stotranidhi: verses identical | 12245 |
| stotranidhi: places that differ | 714 in 99 files |
| stotranidhi differences ruled a slip in the corpus | 14 |

### Serious findings by shelf

| shelf | files read | units read | serious found | upheld | refuted | not yet second-read | per 1,000 units |
|---|---:|---:|---:|---:|---:|---:|---:|
| devi-main | 8 | 89 | 16 | 0 | 0 | 16 | 180 |
| devi-mahavidya | 7 | 135 | 21 | 0 | 0 | 21 | 156 |
| subrahmanya | 8 | 112 | 15 | 0 | 0 | 15 | 134 |
| graha-misc | 5 | 55 | 7 | 0 | 0 | 7 | 127 |
| dattatreya-gurucaritra | 4 | 73 | 9 | 0 | 0 | 9 | 123 |
| devi-lalita | 5 | 60 | 7 | 0 | 0 | 7 | 117 |
| puja-smarta | 3 | 60 | 7 | 0 | 0 | 7 | 117 |
| krishna-venkateswara | 6 | 93 | 10 | 0 | 0 | 10 | 108 |
| puja-pauranika | 4 | 79 | 6 | 0 | 0 | 6 | 76 |
| shiva-ganesha | 7 | 101 | 7 | 0 | 0 | 7 | 69 |
| vidhi | 7 | 100 | 5 | 0 | 0 | 5 | 50 |
| veda | 9 | 133 | 6 | 0 | 0 | 6 | 45 |
| narayaniyam | 6 | 67 | 3 | 0 | 0 | 3 | 45 |
| hanuman-rama | 4 | 70 | 3 | 0 | 0 | 3 | 43 |
| vr-uttara | 6 | 170 | 7 | 0 | 0 | 7 | 41 |
| puja-vrata | 4 | 86 | 3 | 0 | 0 | 3 | 35 |
| devi-lakshmi | 7 | 144 | 5 | 0 | 0 | 5 | 35 |
| devi-durga | 4 | 119 | 4 | 0 | 0 | 4 | 34 |
| vr-sundara | 5 | 173 | 5 | 0 | 0 | 5 | 29 |
| vr-yuddha | 5 | 174 | 5 | 0 | 0 | 5 | 29 |
| vishnu-narasimha | 5 | 63 | 1 | 0 | 0 | 1 | 16 |
| bhagavata-c | 4 | 136 | 2 | 0 | 0 | 2 | 15 |
| bhagavata-d | 4 | 140 | 2 | 0 | 0 | 2 | 14 |
| vr-bala-ayodhya | 5 | 160 | 2 | 0 | 0 | 2 | 12 |
| bhagavata-b | 4 | 108 | 1 | 0 | 0 | 1 | 9 |
| bhagavata-a | 4 | 160 | 1 | 0 | 0 | 1 | 6 |
| vr-aranya-kishkindha | 5 | 166 | 1 | 0 | 0 | 1 | 6 |
| gita | 4 | 85 | 0 | 0 | 0 | 0 | 0 |

"Per 1,000 units" counts every serious finding not refuted. Read it as a rough rate for the shelf, from a small sample.


---

## 2. Serious findings — one reader each, not yet second-read

These are places where a reciter would say something wrong, or be told something wrong. Each was found by one agent reading the unit, its neighbours and the three meanings. **The second-reader pass did not run** (see §1), so none of these is confirmed. The grouping is the finding agent's own confidence.

### Certain — the file contradicts itself — 27

The fault is visible inside the file: a word that is not a word, or the file's own IAST or meanings reading otherwise. These need no witness, only a ruling.

**In the Sanskrit — 21**

- `ayyappa/13_shastru_stotram.txt` · verse 1 · deva
  - Text: `पाता पादाब्ज-नम्र-लोकनाम् ।`
  - लोकनाम् is not a word; the genitive plural is लोकानाम्, which the meanings presuppose ('of the people who bow'). The metre confirms it: the second pāda needs 18 mātrās, as in verse 2, and has 17 as printed. The iast has the same lokanām.
  - Fix: पाता पादाब्ज-नम्र-लोकानाम् ।  (iast: pātā pādābja-namra-lokānām ¦)

- `dattatreya/13_datta_aparadha_kshamapana_stotram.txt` · verse 7 ¦ section: Prārthanā · deva
  - Text: `देहीश मे चास्त्वभय हि सर्वतः ।`
  - अभय is a bare stem. अस्तु needs the nominative अभयं, as verse 8 has it twice (चाऽभयं नोऽस्तु, मेऽभयमस्तु). The metre also needs a heavy eighth syllable here, as in the fourth line of the same verse. The iast has abhaya too. An anusvāra has dropped.
  - Fix: देहीश मे चास्त्वभयं हि सर्वतः । and iast dehīśa me cāstv-abhayaṁ hi sarvataḥ ¦

- `devi/goda/03_goda_chathusloki.txt` · verse 3 ¦ section: Catuḥślokī · deva
  - Text: `कल्पदौ हरिणा स्वयं जन-हितं दृष्टेन सर्वात्मनां`
  - कल्पदौ is not a word. The meanings say 'at the dawn of creation', which is कल्पादौ (kalpa + ādau), and the śārdūlavikrīḍita metre needs a long second syllable. The vowel sign ā has been dropped. The iast has the same kalpadau.
  - Fix: कल्पादौ हरिणा स्वयं / kalpādau hariṇā svayaṁ

- `devi/lakshmi/13_padmavati_stotram.txt` · verse 2 ¦ section: Stotram · deva
  - Text: `वेङ्कटेश-प्रिये पूज्ये क्षीराब्दितनये शुभे`
  - क्षीराब्दि is not a word. The word for ocean is अब्धि, with ध, and all three meanings say "daughter of the Ocean of Milk", so they presuppose क्षीराब्धि. iast repeats the fault (kṣīrābditanaye). The Recension note lists the file's other odd spellings but not this one.
  - Fix: क्षीराब्धि-तनये / kṣīrābdhi-tanaye

- `devi/main/23_bhramaramba_ashtakam.txt` · verse 5 ¦ section: Stotram · deva
  - Text: `दीनानामातिवेलभाग्यजननीं दिव्याम्बरालंकृतां`
  - The words are दीनानाम् + अतिवेल ('boundless'), which join as दीनानामतिवेल with a short म. The file prints मा, with a long vowel. आतिवेल is not a word, the metre needs a short syllable at this place, and the meanings say 'boundless good fortune'. The iast has the same long ā (dīnānāmātivela).
  - Fix: दीनानामतिवेल-भाग्य-जननीं / dīnānām-ativela-bhāgya-jananīṁ

- `devi/main/24_jvalamukhi_stotram_1.txt` · verse 14 · deva
  - Text: `दारिद्र्योरग-दष्ट-लोक-त्रितयी-सञ्जिवनीं मातरं`
  - सञ्जिवनीं is printed with a short i. The word is सञ्जीवनी ('that which revives'), and the śārdūlavikrīḍita metre needs a long syllable at this place. The iast has the same short sañjivanīṁ.
  - Fix: सञ्जीवनीं / sañjīvanīṁ

- `devi/meenakshi/06_meenakshyashtakam.txt` · verse 2 · deva
  - Text: `नाना-रत्न-विभूषणे नव-गणे शोभे महासुन्तरि`
  - महासुन्तरि is printed with त where the word is सुन्दरि. Verse 1 has the same phrase as शोभे महा-सुन्दरि, and the meanings here say 'O great beauty'. The iast has the same mahāsuntari.
  - Fix: शोभे महा-सुन्दरि / śobhe mahā-sundari

- `devi/nadi/04_sri_godavari_ashtakam.txt` · verse 8 · deva
  - Text: `यतियमीट्सेविता विश्वविता`
  - The deva reads विश्वविता but the iast reads viśvavittā, and the meanings ('known throughout the universe') translate vittā. The sragdharā metre also needs a long syllable here (vit-tā). The deva has dropped a त्.
  - Fix: यतियमीट्सेविता विश्ववित्ता

- `devi/varahi/12_varahi_svarupa_dhyana_slokah.txt` · verse 8 ¦ section: Vaśya Vārāhī · deva
  - Text: `रूपं देहि यशश्च सततं वश्यं जगत्यावृतम्`
  - The fourth pāda has 17 syllables. The other three pādas keep śārdūlavikrīḍita, which has 19. Two syllables (heavy, light) are missing after यशश्च. The same verse in the sibling file devi/varahi/03_vasyavarahi_stotram.txt reads यशश्च देहि सततं, which scans. iast has the same gap (rūpaṁ dehi yaśaś-ca satataṁ).
  - Fix: रूपं देहि यशश्च देहि सततं वश्यं जगत्यावृतम् ॥ / rūpaṁ dehi yaśaś-ca dehi satataṁ vaśyaṁ jagaty-āvṛtam ¦¦

- `krishna/17_radha_krupa_katakshastotram.txt` · verse 8 · deva
  - Text: `सुवर्णमलिकाञ्चित त्रिरेख-कम्बु-कण्ठगे`
  - मलिका is not a word, and the short म breaks the metre: every line of verses 1-13 has a heavy fourth syllable. The meanings say 'golden necklace', which is मालिका. A long ā has been dropped. iast has the same fault (suvarṇamalikāñcita). This is also the only compound in the verse left without hyphens.
  - Fix: सुवर्ण-मालिकाञ्चित / suvarṇa-mālikāñcita

- `kubera/01_sri_kubera_stotram.txt` · verse 2 ¦ section: Stotram · deva
  - Text: `दाक्षिण्यो धर्म-निरतः दयावन्तो धृढव्रतः ।`
  - धृढ is not a word; the word is दृढ (firm), which tel (దృఢవ్రతుడు) and hi (दृढ़व्रती) both use. The iast has the same dhṛḍhavrataḥ. Separately, दयावन्तो is a plural form among singular names (singular दयावान्); that may stand so in the source.
  - Fix: दाक्षिण्यो धर्म-निरतः दयावन्तो दृढ-व्रतः ।  (iast dṛḍha-vrataḥ); दयावन्तो needs witness

- `kubera/01_sri_kubera_stotram.txt` · verse 3 ¦ section: Stotram · deva
  - Text: `दया-रूपो धर्म-बुद्धिः धर्म संरक्षणोत्सकः ॥`
  - उत्सकः is not a word. The meanings all say 'eager' (hi उत्सुक), which is उत्सुकः; the u-sign has dropped. The iast has the same saṁrakṣaṇotsakaḥ.
  - Fix: दया-रूपो धर्म-बुद्धिः धर्म-संरक्षणोत्सुकः ॥  (iast dharma-saṁrakṣaṇotsukaḥ)

- `puja/pauranika/vrata/03_mangala_gauri_vrata_kalpam.txt` · unit 28 ¦ section: षोडशोपचार पूजा · deva
  - Text: `नीरजनानंतरं शुद्ध आचमनीयं समर्पयामि`
  - नीरजनानंतरं has lost the vowel sign of रा. The word is नीराजन, as the same unit writes it two lines above (नीराजनं गृह्यताम्, कर्पूर नीराजनं). The iast repeats the slip as nīrajanānaṁtaraṁ.
  - Fix: नीराजनानंतरं शुद्ध आचमनीयं समर्पयामि ¦ / nīrājanānaṁtaraṁ śuddha ācamanīyaṁ samarpayāmi ¦

- `puja/smarta/12_hanuman_nitya_puja.txt` · unit 52 ¦ section: षोडशोपचार पूजा · deva
  - Text: `पापोऽहं पाप-कर्माऽहं पापात्मा पाप-सम्भव ।`
  - पाप-सम्भव has no visarga in deva or iast. Without it the word is a vocative and addresses the deity as 'born of sin'. The three nominatives before it (पापः, पापकर्मा, पापात्मा) and all three meanings ('sin is my origin') require the nominative. 27_ayyappa_shodashopachara_puja_1.txt unit 27 prints the same line as पाप-सम्भवः.
  - Fix: पापोऽहं पाप-कर्माऽहं पापात्मा पाप-सम्भवः । (iast pāpa-sambhavaḥ)

- `puja/smarta/27_ayyappa_shodashopachara_puja_1.txt` · unit 25 ¦ section: षोडशोपचार पूजा · deva
  - Text: `नीरजनानन्तरं शुद्धाचमनीयं समर्पयामि ।`
  - नीरजन is not a word; the service is नीराजन, as the same unit spells it three times (नीराजनम्, नीराजनं गृहाणेदं, नीराजनं समर्पयामि) and as tel and hi translate it. The long ā is missing in deva and in iast (nīrajanānantaraṁ). The editorial header lists the source's other defects but not this one.
  - Fix: नीराजनानन्तरं शुद्धाचमनीयं समर्पयामि । (iast nīrājanānantaraṁ)

- `rama/valmiki_sundarakanda/03_sarga_03_lankadhidevatavijayah.txt` · verse 36 · deva
  - Text: `न शक्यमद्य ते द्रष्टुं पुरीयं वनराधम ॥`
  - The deva reads वनराधम with a short first vowel, and the iast follows it (vanarādhama). That is not a word. All three meanings say 'lowest of vānaras' (వానరాధమా, वानराधम), so the ā-mātrā of वानराधम has been dropped.
  - Fix: न शक्यमद्य ते द्रष्टुं पुरीयं वानराधम ॥ (iast: purīyaṁ vānarādhama)

- `rama/valmiki_sundarakanda/03_sarga_03_lankadhidevatavijayah.txt` · verse 41 · deva
  - Text: `सा तु तेन प्रहारेण विह्वलाङ्गी नीशाचरी ॥`
  - नीशाचरी is printed with a long ī, and the iast follows it (nīśācarī). The word is निशाचरी, as verse 37 of this file prints it (निशाचरीम्). The long vowel also makes the fifth syllable of the pāda heavy, which the anuṣṭubh of the neighbouring verses does not allow.
  - Fix: सा तु तेन प्रहारेण विह्वलाङ्गी निशाचरी ॥ (iast: vihvalāṅgī niśācarī)

- `rama/valmiki_sundarakanda/03_sarga_03_lankadhidevatavijayah.txt` · verse none ¦ section: Colophon · deva
  - Text: `सुन्दरकाण्डे तृतयः सर्गः`
  - The colophon reads तृतयः, and the iast follows it (tṛtayaḥ). The ordinal is तृतीयः, as the Devanāgarī header line of this same file prints it. The ī-mātrā has been dropped.
  - Fix: इत्यार्षे श्रीमद्रामायणे वाल्मीकीये आदि-काव्ये सुन्दरकाण्डे तृतीयः सर्गः (iast: tṛtīyaḥ sargaḥ)

- `rama/valmiki_sundarakanda/20_sarga_20_pranayaprarthana.txt` · verse 25 · deva
  - Text: `मत्र्पसादाल्ललन्त्याश्च ललन्तां बान्धवास्तव ।`
  - The first word is a broken akṣara: the र and प have changed places, giving मत्र्पसादात् where the word is मत्प्रसादात् ('through my favour', as all three meanings translate it). The iast carries the same damage (matrpasādāllalantyāśca) and so has lost its word hyphens as well.
  - Fix: मत्प्रसादाल्ललन्त्याश्च ललन्तां बान्धवास्तव । (iast: mat-prasādāl-lalantyāś-ca lalantāṁ bāndhavās-tava ¦)

- `rama/valmiki_yuddhakanda/025_sarga_025_ravana_spies_shuka_sarana_freed.txt` · verse 18 · deva
  - Text: `यथोक्तं वा कृतं कार्य छन्दतः प्रतिगम्यताम्`
  - कार्य stands as a bare stem. It is the subject of कृतं (the task has been done) and must be कार्यं. The anusvāra has been dropped, and the iast (kārya) repeats the slip because it is generated from the deva.
  - Fix: यथोक्तं वा कृतं कार्यं छन्दतः प्रतिगम्यताम् / yathoktaṁ vā kṛtaṁ kāryaṁ chandataḥ pratigamyatām

- `rama/valmiki_yuddhakanda/025_sarga_025_ravana_spies_shuka_sarana_freed.txt` · verse 30 · deva
  - Text: `एते शक्ताः पुरी लङ्कां सप्राकारां सतोरणाम्`
  - पुरी is nominative, but it is the object of उत्पाट्य and stands beside the accusatives लङ्कां सप्राकारां सतोरणाम्. It must be पुरीं, as verse 32 of this file prints (पुरीं लङ्काम्). The anusvāra has been dropped, in the iast too.
  - Fix: एते शक्ताः पुरीं लङ्कां सप्राकारां सतोरणाम् / ete śaktāḥ purīṁ laṅkāṁ

**In the meanings — 4**

- `brahma/10_brahma_stuti.txt` · verse 10 · tel
  - Text: `ఆ దృష్టాంతమునకు ఉదాసీనుడవైన నిన్నే పురుషునిగా ఎరుంగుదురు`
  - tad-darśinam means 'the one who sees it', the witness of Prakṛti, as en and hi have it. The tel has దృష్టాంతము, which means an example or illustration, so it says 'indifferent to that example'. The witness is lost.
  - Fix: దానిని దర్శించు ఉదాసీన సాక్షివైన నిన్నే పురుషునిగా ఎరుంగుదురు

- `devi/gayatri/03_gayatryashtakam.txt` · verse 3 ¦ section: Dhyānam · en
  - Text: `who, sprinkled and offered by devoted brāhmaṇas, wards off great hosts of demons`
  - The compound vipra-preṅkhita-vāri-vārita-mahā-rakṣo-gaṇām says that the great hosts of rākṣasas are warded off by the water (vāri) which the brāhmaṇas toss up. en, tel and hi all leave out the water and make the goddess herself the thing "offered". The next word, mṛṇmayīm, is not translated in any of the three.
  - Fix: who wards off the great hosts of rākṣasas by the water that the brāhmaṇas cast up; (and render mṛṇmayīm) - the same correction in tel and hi

- `devi/varahi/12_varahi_svarupa_dhyana_slokah.txt` · verse 2 ¦ section: Aśvārūḍhā · tel
  - Text: `ఎర్రని గుర్రంపై అధిరోహించి`
  - tel: says she rides a red horse, and hi: says the same (लाल अश्व पर आरूढ़). In the Sanskrit रक्ताम् is a separate feminine word and describes the Goddess: she is red, and she rides a horse. en: has it correctly ('reddish, riding a horse'). tel: and hi: also make the person drawn in masculine (వివశుడైన సాధ్యుని), where साध्यां ... विवशां is feminine.
  - Fix: tel: ఎర్రని వర్ణము కలది, గుర్రంపై అధిరోహించినది; hi: रक्तवर्णा, अश्व पर आरूढ़

- `puja/smarta/27_ayyappa_shodashopachara_puja_1.txt` · unit 23 ¦ section: षोडशोपचार पूजा · en
  - Text: `With truth I sprinkle you about. (In the evening — with right order I sprinkle you about.)`
  - The two forms are turned round. In सत्यं त्वा ऋतेन परिषिञ्चामि the instrument is ऋतेन: 'you, who are truth, I sprinkle about with right order'. In the evening form ऋतं त्वा सत्येन the instrument is सत्येन: 'you, who are right order, I sprinkle about with truth'. The English gives each line the other's instrument and drops the second term. tel (సత్యముతో నిన్ను ... / ఋతముతో నిన్ను ...) and hi (सत्य से मैं तुम्हें ... / ऋत से मैं तुम्हें ...) carry the same reversal.
  - Fix: You, who are truth, I sprinkle about with right order. (In the evening — you, who are right order, I sprinkle about with truth.) Correct tel and hi in the same way.

**Other — 2**

- `Subrahmanya/04_subrahmanya_shodasanama_stotram.txt` · header · header
  - Text: `The stotra opens with a viniyoga, which assigns the mantra to the ṛṣi Agastya.`
  - The Blurb, the Author line and the meanings of verse 1 all say that a prose viniyoga line stands before the dhyāna verse. No such line is in the file. The first unit is the dhyāna verse, and the header does not carry the viniyoga text either. The reciter is told of a line that he is not given.
  - Fix: needs witness: add the viniyoga as its own unit before verse 1, or remove the statements that it is present

- `shiva/10_natarajashtakam.txt` · verse 9 ¦ section: phalaśruti · iast
  - Text: `nāsti punarjaniretī ca dhāma sa śāmbhavamuttamamodakaram ¦¦`
  - iast has -retī with a long ī; deva has पुनर्जनिरेति with a short i (punarjanir eti, 'he goes'). The metre of the hymn (heavy-light-light throughout) needs the short syllable: re-ti-ca. A reciter reading the iast says a wrong vowel.
  - Fix: nāsti punarjanir-eti ca dhāma sa śāmbhavam-uttama-modakaram ¦¦

### Likely — the evidence is in the file but a print would settle it — 103

The metre, the grammar or the three meanings point one way, and the reading points the other.

**In the Sanskrit — 71**

- `Subrahmanya/15_kumara_stuti_viprakrtam.txt` · verse 8 ¦ section: Stutiḥ · deva
  - Text: `त्वं सर्वप्रभुप्रियः खिलविदब्रह्मादिदेवैस्तुत`
  - The third quarter of this śārdūlavikrīḍita verse has 18 syllables; the other three quarters have 19 each. One syllable is missing. The meanings translate 'all-knowing' (akhila-vid), but after 'priyaḥ' the text has 'khilavid', which cannot give that word. The iast has the same.
  - Fix: needs witness

- `Subrahmanya/15_kumara_stuti_viprakrtam.txt` · verse 11 ¦ section: Stutiḥ · deva
  - Text: `-दक्षोऽपि पक्षोभयापार्श्वगुप्तः`
  - The line begins with a stray hyphen. The seventh syllable, yā, is long where the metre kept by the other three lines needs a short syllable. The meanings translate 'guarded on both sides', which is ubhaya-pārśva-guptaḥ with short ya. The iast has the same.
  - Fix: दक्षोऽपि पक्षोभयपार्श्वगुप्तः; needs witness

- `Subrahmanya/15_kumara_stuti_viprakrtam.txt` · verse 6 ¦ section: Stutiḥ · deva
  - Text: `दीन-बन्धुर्दया-सिन्धुः सुसेव्या भक्त-वत्सलः`
  - susevyā is a feminine form standing among masculine nominatives that describe Kumāra (bandhuḥ, sindhuḥ, vatsalaḥ). Before bhakta the masculine susevyaḥ becomes susevyo. The iast has the same.
  - Fix: सुसेव्यो भक्त-वत्सलः; needs witness

- `Subrahmanya/44_subrahmanya_manasa_puja_stotram.txt` · verse 4 ¦ section: Dhyāna · deva
  - Text: `गण्डस्थलचलच्छोत्र कुण्डलं चारु-कन्धरम्`
  - The deva and the iast both read calacchotra. The word meant is śrotra (ear), as all three meanings say ('earrings at his ears', 'శ్రోత్ర కుండలాలు'); calat + śrotra gives calacchrotra, so the r is dropped and 'छोत्र' is not a word. This place is not among the corrupt readings recorded in the Recension note.
  - Fix: गण्डस्थलचलच्छ्रोत्र (iast calacchrotra); needs witness

- `Subrahmanya/44_subrahmanya_manasa_puja_stotram.txt` · verse 14 ¦ section: Upacāras · deva
  - Text: `सुधोर्मि-क्षीर-धवलं भस्मनोधूल्यतावकम्`
  - The deva and the iast read bhasmanodhūlya with a single dh. The meanings translate 'I dust your body with ash', which is the gerund uddhūlya; bhasmanā + uddhūlya gives bhasmanoddhūlya. As printed the form is not a word. The two words uddhūlya and tāvakam are also run together.
  - Fix: भस्मनोद्धूल्य तावकम्; needs witness

- `Subrahmanya/44_subrahmanya_manasa_puja_stotram.txt` · verse 21 ¦ section: Upacāras · deva
  - Text: `अगर्हितैश्च बर्हिष्ठः पाटीदैः पारिजातकैः`
  - barhiṣṭhaḥ stands in the nominative singular inside a run of instrumental plurals, and its own adjective agarhitaiḥ is instrumental plural. All three meanings translate it as 'with unblemished barhiṣṭha'. The ai sign appears to have dropped (ष्ठः for ष्ठैः); the iast has the same.
  - Fix: बर्हिष्ठैः; needs witness

- `Subrahmanya/44_subrahmanya_manasa_puja_stotram.txt` · verse 24 ¦ section: Upacāras · deva
  - Text: `कदलीनारिकेलामृधान्याद्युर्वारुकादिभिः`
  - The compound reads nārikelāmṛdhānyādi. 'āmṛ' is not a word; all three meanings translate 'mangoes', which is āmra. The vowel ṛ stands where ra is meant. The iast has the same. The meanings also leave out dhānya.
  - Fix: कदलीनारिकेलाम्रधान्याद्युर्वारुकादिभिः; needs witness

- `dattatreya/21_dattatreya_ashtottarashatanama_stotram.txt` · verse 20 ¦ section: Stotram · deva
  - Text: `राङ्क्वाततवस्त्राय नर-तत्त्व-प्रकाशिने ॥ १९ ॥`
  - This pāda has 7 syllables (rāṅ-kvā-ta-ta-va-strā-ya) where every other pāda of the hymn has 8. The tel and hi meanings read rāṅkava (రాంకవ వస్త్రము, राङ्कव वस्त्र), which presupposes राङ्कवातत-, 8 syllables. The same short form stands at name 86 and in the iast. It is not one of the three unresolved readings in the Recension note.
  - Fix: needs witness: check the page; metre and the meanings point to राङ्कवाततवस्त्राय here and at name 86

- `dattatreya/dvisahasri_gurucaritra/01_adhyaya_01_charitanusandhanam.txt` · verse 3 ¦ section: Salutation to Dattātreya · deva
  - Text: `दत्ताख्यः कार्तवीर्यं यदुमपि च समान्स्वाश्रितानुद्धार ।`
  - This line has 20 syllables; the other three lines of the verse have 21 (sragdharā). The last word उद्धार is a noun, so the sentence has no finite verb, yet en, tel and hi all translate one (delivered, ఉద్ధరించెను, उद्धार किया). A syllable has dropped out of the verb. The iast is the same.
  - Fix: needs witness: check the page; metre and sense point to स्वाश्रितानुद्दधार

- `dattatreya/dvisahasri_gurucaritra/01_adhyaya_01_charitanusandhanam.txt` · verse 15 ¦ section: Caritānusandhāna — the deeds called to mind · deva
  - Text: `विद्वद्दर्वापहरणं निन्द्यास्याद्वेदवाचनम् ।`
  - दर्व is not a word for pride. en, tel and hi all translate pride (గర్వము, गर्व), which is दर्प. Most likely a प read as व. It is not among the eleven places listed in the Recension note. The iast is the same.
  - Fix: needs witness: check the page; the meanings point to विद्वद्दर्पापहरणं

- `devi/dasamahavidya/20_dhumavati_hridayam.txt` · verse 1 ¦ section: Dhyānam · deva
  - Text: `ध्यायेद्धूमावतीं कुटिलित-नयनां भीतिदां भीषणास्याम्`
  - The verse is in sragdharā. Pādas 1 to 3 have 21 syllables each; this fourth pāda has 20. After ध्यायेद्धूमावतीं (6 syllables) the metre needs one more heavy syllable before the run of six light ones, so a syllable is missing or the middle word is not the original one. The iast has the same 20 syllables.
  - Fix: needs witness

- `devi/dasamahavidya/20_dhumavati_hridayam.txt` · verse 6 ¦ section: Hṛdayastotram · deva
  - Text: `चर्वन्तीमस्तिखण्डानां चण्ड-मुण्ड-विदारिणीं`
  - The line reads अस्ति-खण्डानां, 'pieces of is', which is not a word here. The sense (she chews) and the three meanings need अस्थि, bone. The iast has the same asti. The meanings also say 'skulls' where the word is bones.
  - Fix: चर्वन्तीमस्थिखण्डानां (carvantīmasthikhaṇḍānāṁ); needs witness

- `devi/dasamahavidya/20_dhumavati_hridayam.txt` · verse 10 ¦ section: Hṛdayastotram · deva
  - Text: `हेतिपटङ्कारसम्युक्तान् धनुष्टङ्कार-कारिणीं`
  - The first pāda has 9 syllables where the metre has 8. It ends in सम्युक्तान्, a masculine plural, where every other epithet is feminine singular and the meanings assume 'joined with' of the Goddess. This is also the ṭa verse of the letter-garland and it does not begin with ṭa. The pāda is corrupt.
  - Fix: needs witness

- `devi/dasamahavidya/20_dhumavati_hridayam.txt` · verse 29 ¦ section: Hṛdayastotram · deva
  - Text: `षड्रसास्वादिनीं सौम्यां नेवे धूमावतीमहम्`
  - नेवे is not a Sanskrit verb form. The refrain elsewhere has सेवे in this place (verses 20, 30, 31, 32). The meanings give 'I approach', which no word in the line says. The iast has the same neve.
  - Fix: सेवे (seve); needs witness

- `devi/dasamahavidya/20_dhumavati_hridayam.txt` · verse 34 ¦ section: Phalaśruti · deva
  - Text: `स प्राप्नोति परां सिद्धं धूमावत्याः प्रसादतः`
  - परां is feminine and needs सिद्धिं. सिद्धं does not agree with it, and all three meanings say 'supreme siddhi'. The iast has the same siddhaṁ. The metre is the same either way.
  - Fix: परां सिद्धिं (parāṁ siddhiṁ); needs witness

- `devi/dasamahavidya/32_tara_ashtottarashatanama_stotram.txt` · verse 21 ¦ section: Phalaśrutiḥ · deva
  - Text: `श्रद्धयाश्रद्धया वापि पठेत्ताराहस्यकम्`
  - The second pāda has 7 syllables where the metre has 8. ताराहस्यकम् is not a word; all three meanings say 'the secret of Tārā', which is तारारहस्यकम्. One र has dropped out. Verse 18 has रहस्यकम् in full. The iast has the same paṭhet-tārāhasyakam.
  - Fix: पठेत्तारारहस्यकम् (paṭhet-tārā-rahasyakam); needs witness

- `devi/durga/37_durga_ashtottarashatanama_stotram.txt` · verse 21 ¦ section: Phalaśruti · deva
  - Text: `भौमावास्या-निशामग्रे चन्द्रे शतभिषा गते।`
  - The deva (and the iast generated from it, 'candre śatabhiṣā gate') reads शतभिषा, a nominative, where गते needs the accusative शतभिषां ('when the moon has gone to Śatabhiṣā'). The sibling file devi/durga/50, the same stotra from the same press, prints शतभिषां गते / śatabhiṣāṁ gate. An anusvāra has been dropped.
  - Fix: चन्द्रे शतभिषां गते। / candre śatabhiṣāṁ gate ¦ (confirm against the page image)

- `devi/durga/38_saptashati_pathavidhi.txt` · verse 18 ¦ section: Caṇḍikāśāpavimocanam · deva
  - Text: `त्रिगुणात्मिकायै दुर्गादिव्यै नमः॥`
  - दुर्गादिव्यै is not a word-form: the dative of दिव्या would be दिव्यायै. The regular form is दुर्गादेव्यै, as in चण्डिकादेव्यै in the first mantra of this same file, and as I remember this mantra. The iast (durgādivyai) and all three meanings ('the divine Durgā') follow the misreading. The header does not list this among the print peculiarities it keeps.
  - Fix: दुर्गादेव्यै नमः॥ / durgādevyai namaḥ ¦¦ , meanings 'to the goddess Durgā' (confirm against the page image)

- `devi/goda/03_goda_chathusloki.txt` · verse 5 ¦ section: Maṅgalam · deva
  - Text: `स्वोच्छिष्ट-मालिका-बन्धरजिष्णवे`
  - This half-verse has 12 syllables. An anuṣṭubh half-verse has 16, as the matching line of verse 6 has. Four syllables are missing, and बन्धरजिष्णवे as it stands is not a word. The iast has the same short line, and the meanings translate the broken text. I remember the line as स्वोच्छिष्ट-मालिका-बन्ध-गन्ध-बन्धुर-जिष्णवे, which would explain the loss (the eye skipped from बन्ध to बन्धु), but this must be checked.
  - Fix: needs witness

- `devi/kalika/05_kali_stuti_brahma_krutam.txt` · verse 1 · deva
  - Text: `नमामि कृष्ण-रूपिणीं कृष्णाङ्ग-यष्टि-धारिणीम्`
  - The hymn is in the pramāṇikā metre: every pāda is short-long four times. All 62 pādas keep it except this one. कृष्णाङ्ग begins with a long syllable where the metre needs a short one. कृष्ण also repeats the word of the pāda just before it, which suggests a copying slip. The iast has the same reading.
  - Fix: needs witness

- `devi/kalika/07_kalika_kavacham_vairinashakam.txt` · verse 18 ¦ section: Kavaca proper · deva
  - Text: `त्रोटय त्रोटय यातुदानानि चामुण्डी`
  - यातुदानानि is not a word. The meanings say 'malevolent spirits', which is यातुधान, with ध. The iast has the same yātudānāni.
  - Fix: needs witness

- `devi/kalika/14_kali_tandava_stotram.txt` · verse 4 · deva
  - Text: `घोरहास्यत्कटा कारे कालिकायै नमोऽस्तु ते`
  - हास्यत्कटा कारे is not Sanskrit. The Telugu and Hindi meanings give 'of fierce (utkaṭa) shape (ākāra) through terrible laughter', which is घोर-हास्योत्कटाकारे: the vowel sign of ओ has dropped out and a space has been put inside उत्कटाकारे. The iast has the same ghorahāsyatkaṭā kāre.
  - Fix: घोर-हास्योत्कटाकारे (ghora-hāsyotkaṭākāre); needs witness

- `devi/kalika/14_kali_tandava_stotram.txt` · verse 6 · deva
  - Text: `स्फुरद्वक्त्रोष्ट-दशने कालिकायै नमोऽस्तु ते`
  - The word for lip is ओष्ठ, with ठ. The line has ओष्ट, which is not a word. The meanings say lips, and the Hindi meaning itself writes ओष्ठ. The iast has the same oṣṭa.
  - Fix: स्फुरद्वक्त्रोष्ठ-दशने (sphurad-vaktroṣṭha-daśane)

- `devi/kalika/14_kali_tandava_stotram.txt` · verse 9 · deva
  - Text: `कृपामयि हरे मातः सर्वाशा-परिपुरिते`
  - परिपुरिते has a short u. The word is परिपूरिते, 'who fulfils', which the three meanings translate. The metre also needs a long sixth syllable in this pāda, as every other verse has. The iast has the same paripurite.
  - Fix: सर्वाशा-परिपूरिते (sarvāśā-paripūrite)

- `devi/main/24_jvalamukhi_stotram_1.txt` · verse 13 · deva
  - Text: `दृष्ट्वा देवि त्वदीय-कोप-दहन-ज्वालां ज्वलन्ति तदा`
  - ज्वलन्ति is a plural verb ('they burn') and has no subject here; its last syllable is short where the metre needs a long one. The meanings translate 'the blazing flame', which is the participle ज्वलन्तीं agreeing with ज्वालां. The iast has the same jvalanti.
  - Fix: needs witness (probably ज्वलन्तीं / jvalantīṁ)

- `devi/main/30_mukambika_stotram.txt` · verse 10 ¦ section: Stotram · deva
  - Text: `किञ्चिन्त्काञ्चनकञ्चुके मणिमये पद्मासने संस्थितां`
  - किञ्चिन्त् is not a Sanskrit form; the word is किञ्चित्. The iast repeats it as kiñcintkāñcanakañcuke. The Recension note records the difficulty of the fourth pāda but says nothing about this word, and the en meaning ('seated a little within a golden bodice') shows the translator read kiñcit.
  - Fix: needs witness (probably किञ्चित्काञ्चनकञ्चुके / kiñcit-kāñcana-kañcuke)

- `devi/meenakshi/07_meenakshi_shodashopachara_stuti.txt` · verse 11 · deva
  - Text: `परिदेहि कृपां कृत्वा सर्व-सम्पत्प्रदायिनि`
  - परिदेहि (from dā, 'hand over') does not fit an offering of garments. All three meanings say 'put on' (ధరింపుము, धारण करो), which is परिधेहि (from dhā). The same pāda stands as परिधेहि कृपां कृत्वा in the corpus's own pūjā files, for example puja/smarta/19_durga_shodashopachara_puja.txt. The iast has the same paridehi.
  - Fix: needs witness (probably परिधेहि / paridhehi)

- `devi/meenakshi/07_meenakshi_shodashopachara_stuti.txt` · verse 18 · deva
  - Text: `जाजी पुत्रागमन्दार केतकी-चम्पकानि च`
  - पुत्राग is not the name of a flower. The en and hi meanings give nāgakesara, which translates पुन्नाग, the usual name in such flower lists and common elsewhere in the corpus. The iast repeats putrāga and the tel simply carries the non-word over as పుత్రాగ.
  - Fix: needs witness (probably पुन्नाग / punnāga; tel పున్నాగ)

- `devi/meenakshi/07_meenakshi_shodashopachara_stuti.txt` · verse 13 · deva
  - Text: `श्रीकण्ठचन्दनं दिव्यं गन्धाढ्यं सुमनोहरम्`
  - This sandal-paste verse stands in fifteen places in the corpus's pūjā files as श्रीखण्डं चन्दनं दिव्यं गन्धाढ्यं सुमनोहरम्, where श्रीखण्ड means sandalwood. Here it reads श्रीकण्ठ, a name of Śiva, and the meanings are left to speak of 'Śrīkaṇṭha sandalwood', which is not a known thing. The file has only one source, so the reading may be that source's slip.
  - Fix: needs witness (probably श्रीखण्डचन्दनं / śrīkhaṇḍa-candanaṁ)

- `devi/nadi/01_yamunashtakam.txt` · verse 4 · deva
  - Text: `विहार-रास-स्वेद-भेद-धीर-तीर-मारुता`
  - The hymn is in pañcacāmara, short and long syllables in strict turn, and every other pāda of the eight verses keeps it. Here the conjunct स्व makes the fifth syllable (स of रास) long where it must be short. A word at this place is probably wrong. I remember the line with खेद ('weariness of the rāsa') in place of स्वेद ('sweat'), which fits the metre, but this must be checked.
  - Fix: needs witness

- `devi/nadi/04_sri_godavari_ashtakam.txt` · verse 4 · deva
  - Text: `दर्शन-मात्रेण मुदा गतिदा गोदावरी वरीवर्त्रि`
  - वरीवर्त्रि is not a Sanskrit form. The line ends in a verb that answers नरीनर्ति at the end of the next line; that verb is वरीवर्ति (intensive of vṛt). A र has crept in after त. The iast repeats it as varīvartri.
  - Fix: needs witness (probably वरीवर्ति / varīvarti)

- `devi/nadi/04_sri_godavari_ashtakam.txt` · verse 5 · deva
  - Text: `स्वच्छान्तरोर्ध्वरेतोयोगोमुनीनां हि सा गतिर्भवति`
  - The verse is a gīti of 12 + 18 mātrās, as its first line and both lines of verse 4 show. This line has 12 + 19: योगो is one mātrā too long. A nominative योगो also has no place in the sentence, whose subject is सा. योगि (yogi-munīnāṁ, 'of yogis and sages') fits both metre and sense. The string is also printed with no word break in deva or iast.
  - Fix: needs witness (probably स्वच्छान्तरोर्ध्वरेतो-योगि-मुनीनां)

- `devi/pratyangira/05_pratyangira_apannivarana_stutih.txt` · verse 4 · deva
  - Text: `प्रत्यङ्गिरे महदेवि ज्वाला-मालोज्ज्वलानने`
  - महदेवि has a short a where the word is महादेवि. Verse 8 of the same file prints महादेवि, and the Telugu and Hindi meanings of this verse say మహాదేవీ and महादेवि. The iast has the same short mahadevi.
  - Fix: प्रत्यङ्गिरे महादेवि (pratyaṅgire mahādevi)

- `devi/pratyangira/05_pratyangira_apannivarana_stutih.txt` · verse 5 · deva
  - Text: `पर-कृत्या यन्त्र तन्त्र-जालं छेदय छेदय`
  - This half-verse has 15 syllables. Every other half-verse in the hymn has 16. One syllable appears to be lost in the third or fourth pāda. The iast has the same 15.
  - Fix: needs witness

- `devi/pratyangira/11_tara_pratyangira_kavacam.txt` · verse 14 ¦ section: Phalaśruti · deva
  - Text: `अचिरेनैव तस्यासन् कर-स्था सर्व-सिद्धयः`
  - अचिरेनैव is written with the dental न. After र the instrumental ending takes ण: अचिरेणैव. The iast has the same acirenaiva.
  - Fix: अचिरेणैव (acireṇaiva)

- `devi/saraswati/03_sharada_pancharatna_stotram.txt` · verse 3 · deva
  - Text: `दैत्य-व्रात-विनाशिनीं कच-जित-प्रावृट्पयोदां शिवम्`
  - शिवम् is masculine or neuter, but every other word in the verse is a feminine accusative describing Śāradā, and verse 1 has शिवां in the same position. en, tel and hi all translate a feminine ("the all-auspicious one", మంగళస్వరూపిణి, शुभस्वरूपा). The long ā has probably been dropped; iast has the same short form (śivam).
  - Fix: शिवाम् / śivām; confirm against a witness

- `devi/saraswati/17_vasara_saraswati_stotram.txt` · verse 7 ¦ section: Nirguṇa · deva
  - Text: `सदानन्द-रूपां शुभ-योग-रूपां`
  - The second half of this pāda does not scan. Every other pāda in the hymn keeps bhujaṅgaprayāta (short-long-long, four times), but śu-bha-yo-ga-rū-pāṁ has a short second syllable where a long one is required. A syllable is probably wrong or lost in शुभ (iast has the same reading).
  - Fix: needs witness

- `devi/varahi/12_varahi_svarupa_dhyana_slokah.txt` · verse 8 ¦ section: Vaśya Vārāhī · deva
  - Text: `लक्ष्मी-कारिणी कीर्ति-धारिणि महा-सौभाग्य-सन्धायिनि`
  - कारिणी has a long final ī. The metre needs a light fifth syllable here, and the words beside it are vocatives with short i (धारिणि, सन्धायिनि). The sibling file devi/varahi/03 prints the same verse with लक्ष्मी-कारिणि. iast follows the deva (lakṣmī-kāriṇī).
  - Fix: लक्ष्मी-कारिणि / lakṣmī-kāriṇi

- `devi/varahi/12_varahi_svarupa_dhyana_slokah.txt` · verse 11 ¦ section: Bṛhad Vārāhī · deva
  - Text: `रक्ताम्बुजे प्रेत-वरासन-स्थामर्थोरुकामार्भटिकासनस्थाम्`
  - The word अर्थोरुकाम् (arthorukām) is not a word, and en, tel and hi all leave it untranslated. Verse 12 of this file has कौशेयार्धोरुकां, 'wearing a silk half-thigh garment', with ध. The reading here is probably अर्धोरुकाम् with थ printed for ध. iast follows the deva (sthām-arthorukām).
  - Fix: needs witness (probably प्रेत-वरासन-स्थामर्धोरुकाम्); then add 'wearing a garment to mid-thigh' to en, tel and hi

- `ganesha/11_trailokyamohana_ganapati_kavacham.txt` · verse 12 ¦ section: kavacam 9 · deva
  - Text: `अधो गणपतिः पातु ऊर्धं पातु विनायकः ।`
  - ऊर्धं is not a word. The word for 'above' is ऊर्ध्वं, with ध्व, and all three meanings say 'above'. The iast has the same fault (ūrdhaṁ).
  - Fix: अधो गणपतिः पातु ऊर्ध्वं पातु विनायकः । / adho gaṇapatiḥ pātu ūrdhvaṁ pātu vināyakaḥ ¦

- `ganesha/11_trailokyamohana_ganapati_kavacham.txt` · verse 10 ¦ section: kavacam 7 · deva
  - Text: `दक्षिणस्यां गिरिजजो नैरृत्यां शम्भु-नन्दनः ॥`
  - गिरिजजो has a short a after ज. All three meanings say 'Girijā's son' (గిరిజాతనయుడు, गिरिजातनय), which is गिरिजा-जः with a long ā. The printed form does not give that sense. The iast has the same (girijajo).
  - Fix: needs witness (गिरिजाजो / girijājo expected)

- `hanuman/26_hanumat_kavacam_ananda_ramayane.txt` · verse 14 ¦ section: फलश्रुति · deva
  - Text: `क्षयापस्मार-कुष्टादि-ताप-त्रय-निवारणः`
  - The deva prints कुष्ट and the iast kuṣṭa, with unaspirated ट. That is not a word; the disease is कुष्ठ (kuṣṭha), which is what all three meanings translate (leprosy, కుష్ఠు, कुष्ठ). The Recension note lists two readings left unemended and this is not one of them.
  - Fix: क्षयापस्मार-कुष्ठादि-ताप-त्रय-निवारणः (iast kṣayāpasmāra-kuṣṭhādi-); needs witness for the print's own spelling

- `krishna/07_govardhanashtakam.txt` · verse 7 · deva
  - Text: `आनन्दकृत्सुराशीशकृतसम्भारभोजनम् ।`
  - सुराशीश is not a word. en, tel and hi all translate 'king of the gods', which is सुराधीश (सुर + अधीश). A ध appears to have been printed as श. The metre is the same either way. iast has the same reading (surāśīśa). This is also the only line of the hymn left without compound hyphens.
  - Fix: needs witness (सुराधीश expected: आनन्दकृत्-सुराधीश-कृत-सम्भार-भोजनम्)

- `krishna/17_radha_krupa_katakshastotram.txt` · verse 13 · deva
  - Text: `इति ममद्भुतं स्तवं निशम्य भानु-नन्दिनी`
  - ममद्भुतं is not a possible form: मम + अद्भुतं gives ममाद्भुतं. The metre is also broken, because the second syllable of the line (ति) is light where every other line has a heavy one. The iast repeats it (mamadbhutaṁ). I remember this line as इतीदमद्भुतं स्तवं, which scans, but that is from memory.
  - Fix: needs witness

- `krishna/17_radha_krupa_katakshastotram.txt` · verse 18 · deva
  - Text: `तेन स तत्क्षणादेव तुष्टा दत्ते महा-वरम् ।`
  - स is masculine, but the subject is feminine (तुष्टा दत्ते), and all three meanings say 'she'. The pronoun should be सा. iast has the same short vowel (tena sa).
  - Fix: needs witness (सा expected by the grammar and by the meanings)

- `kubera/01_sri_kubera_stotram.txt` · verse 1 ¦ section: Stotram · deva
  - Text: `कुबेरो धनद श्रीदः राजराजो धनेश्वरः ।`
  - धनद stands as a bare stem with no case ending, in a line where every other name is nominative. The meanings treat it as a separate name ('giver of wealth'), so धनदः is expected. The iast has the same dhanada.
  - Fix: कुबेरो धनदः श्रीदः राजराजो धनेश्वरः ।  — needs witness

- `misc_vedic/02_yama_ashtakam.txt` · verse 10 ¦ section: Phalaśruti · deva
  - Text: `इदं यमष्टकं नित्यं प्रातरुत्थाय यः पठेत्`
  - The deva reads यमष्टकं and the iast yamaṣṭakaṁ, with a short a. Yama + aṣṭaka can only join as yamāṣṭaka; यमष्टक is not a word. The file's own Title (यमाष्टकम्) and all three meanings (Yamāṣṭakam, యమాష్టకాన్ని, यमाष्टक) have the long ā. The metre is the same either way, so it does not show the slip.
  - Fix: इदं यमाष्टकं नित्यं (iast: idaṁ yamāṣṭakaṁ nityaṁ); confirm against a witness

- `puja/pauranika/smarta/29_bagalamukhi_shodashopachara_puja.txt` · unit 10 ¦ section: षोडशोपचार पूजा · deva
  - Text: `नवनीतं समुत्पन्नं सर्व-सन्तोष-कारकम्`
  - With the anusvāra, नवनीतं is a separate nominative and the line says 'fresh butter, arisen'. All three meanings say 'arisen from fresh butter', which needs the compound नवनीत-समुत्पन्नं, and the parallel lines of the same rite are compounds (कामधेनु-समुत्पन्नं, पुष्प-रेणु समुत्पन्नं). The iast has navanītaṁ likewise. The syllable count is the same either way.
  - Fix: नवनीत-समुत्पन्नं / navanīta-samutpannaṁ (needs witness)

- `puja/pauranika/smarta/29_bagalamukhi_shodashopachara_puja.txt` · unit 10 ¦ section: षोडशोपचार पूजा · deva
  - Text: `पयसस्तु समुद्भूतं मधुराम्लं शशीप्रभम्`
  - शशीप्रभम् has a long ī. In a compound the stem is शशि-, so the word is शशिप्रभम् ('bright as the moon', as all three meanings have it). The iast repeats śaśīprabham.
  - Fix: शशिप्रभम् / śaśiprabham

- `puja/pauranika/smarta/29_bagalamukhi_shodashopachara_puja.txt` · unit 11 ¦ section: षोडशोपचार पूजा · deva
  - Text: `इक्षु-सार-समुद्भूतं शर्करां पुष्टि-दां शुभाम्`
  - समुद्भूतं does not agree with the word it describes. शर्करां and every other adjective in the verse are feminine accusative (पुष्टि-दां, शुभाम्, मलापहारिकां, दिव्यां), so the form should be समुद्भूतां. The iast has samudbhūtaṁ likewise.
  - Fix: इक्षु-सार-समुद्भूतां / ikṣu-sāra-samudbhūtāṁ (needs witness)

- `puja/pauranika/smarta/29_bagalamukhi_shodashopachara_puja.txt` · unit 25 ¦ section: नमस्कारः · deva
  - Text: `पापोऽहं पाप-कर्माऽहं पापात्मा पाप-सम्भव`
  - पाप-सम्भव has lost its visarga. It is a nominative beside पापोऽहं and पापात्मा ('I am born of sin', as en, tel and hi translate it), so it should be पाप-सम्भवः. The iast also lacks it.
  - Fix: पापात्मा पाप-सम्भवः । / pāpātmā pāpa-sambhavaḥ ¦

- `puja/pauranika/smarta/38_lalita_shodashopachara_puja.txt` · unit 3 ¦ section: प्राणप्रतिष्ठा · deva
  - Text: `सुप्रसन्नो भव वरदा भव`
  - सुप्रसन्नो is the masculine form, but the line is addressed to the Goddess and every other word in the same formula is feminine (आवाहिता, स्थापिता, वरदा). The iast has suprasanno likewise. The feminine is सुप्रसन्ना.
  - Fix: सुप्रसन्ना भव वरदा भव । / suprasannā bhava varadā bhava ¦ (confirm against the print)

- `puja/smarta/04_ganapati_nitya_puja.txt` · unit 44 ¦ section: षोडशोपचार पूजा · deva
  - Text: `अथवा गणपति नामावली पठनम् ॥`
  - The unit opens with अथवा, 'or else', with nothing before it. The first alternative, the hundred and eight names, is missing from deva, iast and all three meanings, although the vidhi describes it and item 2 offers अष्टोत्तर शत नामावली पूजां. The sibling 12_hanuman_nitya_puja.txt unit 43 has the full line: हनुमान् अष्टोत्तर शत नामावली । अथवा हनुमान् नामावली पठनम् ॥
  - Fix: needs witness

- `puja/vrata/03_mangala_gauri_vrata_kalpam.txt` · unit 19 · deva
  - Text: `देवतायै नमः पुष्पामालिका समर्पयामि ¦`
  - पुष्पामालिका (iast puṣpāmālikā) has a long ā after पुष्प. The word is पुष्प-मालिका, 'garland of flowers', as the tel (పుష్పమాలికలు) and hi (पुष्पमालिका) meanings of this same unit write it; पुष्पा is not a stem.
  - Fix: needs witness; पुष्पमालिकां समर्पयामि (puṣpamālikāṁ)

- `puja/vrata/11_vamana_jayanti_puja.txt` · unit 20 · deva
  - Text: `जगदादिजंगद्रूपो ह्यनादिजंगदन्तकृत्`
  - The line reads jagadādijaṁgadrūpo and hyanādijaṁgadantakṛt. 'jaṁgad' is not a word, and the three meanings translate jagad-rūpa, anādi and jagad-anta-kṛt. A repha over ज (ādir jagad-, anādir jagad-) appears to have been read as an anusvāra, twice in one line; the iast repeats it and could not be hyphenated.
  - Fix: needs witness; the forms and the meanings point to जगदादिर्जगद्रूपो ह्यनादिर्जगदन्तकृत् (and en 'Born at the beginning of the world' would then be 'the beginning of the world')

- `rama/valmiki_sundarakanda/66_sarga_66_sitabhashitaprashnah.txt` · verse 12 · deva
  - Text: `कथं सा मम सुश्रोणि भीरु-भीरुः सती सदा(तदा) ।`
  - सुश्रोणि is printed with a short final i, and the iast follows it (suśroṇi). That is the vocative form, but no woman is addressed here: the word stands with सा and describes Sītā, and all three meanings translate it as a nominative ('my fair one', నా సుశ్రోణి, मेरी वह सुन्दरी). The nominative is सुश्रोणी with long ī. The syllable is the last of an odd pāda, so the metre does not decide it.
  - Fix: needs witness (probably कथं सा मम सुश्रोणी ..., iast suśroṇī)

- `rama/valmiki_uttarakanda/009_sarga_009_ravana_birth_gokarna_penance.txt` · verse 5 · deva
  - Text: `रसातलं प्रविष्टः सम्मर्त्यलोकात् सविस्मयः`
  - सम्मर्त्यलोकात् is not a word. The sense, and all three meanings ('entered Rasātala again from the world of mortals'), need two words: सन् (being) and मर्त्यलोकात्. The conjunct न्म appears to have been read as म्म and the word space lost. The iast 'sammartyalokāt' carries the same fault, unsplit.
  - Fix: रसातलं प्रविष्टः सन् मर्त्यलोकात् सविस्मयः । (iast: praviṣṭaḥ san martyalokāt); confirm against the page

- `rama/valmiki_uttarakanda/009_sarga_009_ravana_birth_gokarna_penance.txt` · verse 12 · deva
  - Text: `तेजसा भास्कर-समो तादृशोऽयं धनेश्वरः`
  - The sandhi is impossible as printed: a final -o (from -aḥ) cannot stand before त. Either the first word is समस् (समस्तादृशो) or the second word begins with a voiced letter. The first half-line has ईदृशास्ते (such sons), which wants the correlative यादृशो (such as this lord of wealth is); समो यादृशो is regular sandhi. I also remember the verse with यादृशो, but that is memory, not a witness.
  - Fix: needs witness (expected: तेजसा भास्कर-समो यादृशोऽयं धनेश्वरः)

- `rama/valmiki_uttarakanda/009_sarga_009_ravana_birth_gokarna_penance.txt` · verse 30 · deva
  - Text: `तस्मिञ्ज्ञाते ततस्तस्मिन् सञ्ज्वालकवलाः शिवाः`
  - The deva reads ज्ञाते (known) and the iast 'tasmiñ-jñāte', but all three meanings say 'when he was born', which is जाते; verse 36 of this file has the same phrase as तस्मिन् जाते. The conjunct ञ्ज has been written ञ्ज्ञ. In the same half-line सञ्ज्वाल- should also be checked on the page; I remember सज्वाल- (with flames), but that is memory only.
  - Fix: तस्मिञ्जाते ततस्तस्मिन् ... (iast: tasmiñ-jāte); सञ्ज्वालकवलाः needs witness

- `rama/valmiki_uttarakanda/009_sarga_009_ravana_birth_gokarna_penance.txt` · verse 43 · deva
  - Text: `दशग्रीव यथा यत्नं कुरुष्वामित-विक्रम`
  - Both half-lines begin with यथा, so the sentence has no main clause. All three meanings translate तथा here ('make such an effort that', 'అటుల ప్రయత్నము', 'ऐसा प्रयत्न'), answered by यथा in the second half-line. त and य appear to have been confused, as also in verse 12.
  - Fix: needs witness (expected: दशग्रीव तथा यत्नं कुरुष्वामित-विक्रम)

- `rama/valmiki_uttarakanda/009_sarga_009_ravana_birth_gokarna_penance.txt` · verse 43 · deva
  - Text: `यथा त्वमपि मे पुत्र भवेवैश्रवणोपमः`
  - भवेवैश्रवणोपमः is not a possible form. With त्वम् the verb is भवेः, which before व becomes भवेर्: भवेर्वैश्रवणोपमः. The repha over वै has been dropped. The iast 'bhavevaiśravaṇopamaḥ' carries the same fault and could not be split.
  - Fix: यथा त्वमपि मे पुत्र भवेर्वैश्रवणोपमः ॥ (iast: bhaver-vaiśravaṇopamaḥ); confirm against the page

- `rama/valmiki_uttarakanda/062_sarga_062_rama_appoints_shatrughna_against_lavana.txt` · verse 5 · deva
  - Text: `संहारे समनुप्रासे व्यादितास्य इवान्तकः`
  - समनुप्रासे is not a word that fits here. All three meanings translate समनुप्राप्ते ('when the time of destruction has drawn near', 'ఆసన్నమైనప్పుడు', 'समीप आने पर'). The प्त ligature appears to have been read as स, the same confusion the sibling files record at 051 verse 18 (शसो for शप्तो) and 075 verse 18. The metre is the same either way. This reading is not recorded as a decision in the Recension note. The iast line 'samanuprāse' carries the same fault.
  - Fix: संहारे समनुप्राप्ते व्यादितास्य इवान्तकः ॥ (iast: samanuprāpte); confirm against the page

- `rama/valmiki_yuddhakanda/025_sarga_025_ravana_spies_shuka_sarana_freed.txt` · verse 29 · deva
  - Text: `रामो दाशरथिः श्रीमाल्लँक्ष्मणश्च विभीषणः`
  - The candrabindu is encoded after the second ल, so the word reads śrīmāl-lam̐kṣmaṇaś, as the generated iast (śrīmāllam̐kṣmaṇaśca) shows. In this sandhi the nasal belongs before the doubled ल. The same construction in sarga 39 verse 26 is written लक्ष्मीवाँल्लक्ष्मणाग्रजः. The Recension note records the choice of candrabindu over anusvāra, not this placement.
  - Fix: श्रीमाँल्लक्ष्मणश्च / śrīmām̐llakṣmaṇaśca

- `rama/valmiki_yuddhakanda/039_sarga_039_rama_views_lanka_from_suvela.txt` · verse 26 · deva
  - Text: `तां समृद्धां समृद्धार्था लक्ष्मीवाँल्लक्ष्मणाग्रजः`
  - समृद्धार्था does not agree with anything in the verse. It describes Rāma (nominative singular masculine, as all three meanings take it), and before ल that form is समृद्धार्थो. The ो sign appears to have been read as ा. The iast (samṛddhārthā) carries the same slip because it is generated from the deva.
  - Fix: समृद्धार्थो / samṛddhārtho, to be confirmed on the page (needs witness)

- `rama/valmiki_yuddhakanda/104_sarga_104_ravana_rebukes_charioteer_returns_battle.txt` · verse 27 · deva
  - Text: `प्रचोदयामास हयान् स सारथिः ।`
  - The closing verse has only two quarters of 12 syllables each, where a complete verse in this long metre needs four. The second line has no subject for अभवत्, and all three meanings supply 'Rāvaṇa', a word the Sanskrit does not carry. The Recension notes of sargas 25 and 77 record that the packet held only the second and fourth quarters of such verses and that the first and third were added from the page; here that repair was not made. (I remember the verse opening ततो द्रुतं and its third quarter naming the chariot, but that is memory, not a witness.)
  - Fix: needs witness

- `veda/taittiriya/06_gayatri_mala_mantrah.txt` · verse 9 ¦ section: गायत्रीमाला · deva
  - Text: `तीक्ष्णद॒ग्म्ष्ट्राय॑ धीमहि`
  - The word is printed with the cluster ग्म्ष्ट्र, that is g + m + ṣṭra, which is not an akṣara of this text. The Taittirīya nasal before a sibilant is written ग्ं everywhere else, including the very next line (नारसिग्ंहः), and the iast reads tīkṣṇadaṁṣṭrāya. A reciter reading the deva would pronounce a g and an m that are not there.
  - Fix: needs witness (expected the same spelling as the next line: तीक्ष्णद॒ग्ंष्ट्राय॑)

- `venkateswara/03_venkateswara_prapatti.txt` · verse 9 · deva
  - Text: `नित्यान्नमद्विधिशिवादिकिरीटकोटि-प्रत्युप्तदीप्तनवरत्नमहःप्ररोहैः ।`
  - नित्यान्नमद् has a doubled न्न. The meanings say 'ceaselessly bowing', which is नित्य + आनमत् = नित्यानमद्, with a single न. नित्यान्नमद् is not a form that gives this sense. iast has the same (nityānnamad).
  - Fix: needs witness (नित्यानमद्विधि expected)

- `vidhi/madhyandina/01_sandhyopasana_vidhi.txt` · unit 16 ¦ section: Mārjana and aghamarṣaṇa · deva
  - Text: `पुनन्तु ब्रह्मणस्पतिर्ब्रह्मापूता पुनातु माम् ।`
  - The deva reads ब्रह्मापूता with a long ā (iast brahmāpūtā), which is not a word that fits: the English ('the purified word of Brahman') and Telugu (పూతమైన బ్రహ్మము) presuppose ब्रह्म + पूता. The same mantra in three sibling files (vidhi/taittiriya/01, vidhi/kanva/01, vidhi/rigveda/01) reads ब्रह्मपूता. The header lists this mantra as not independently collated.
  - Fix: needs witness (check the printed page; expected ब्रह्मपूता / brahmapūtā in deva and iast)

- `vidhi/madhyandina/01_sandhyopasana_vidhi.txt` · unit 29 ¦ section: Gāyatrī · deva
  - Text: `ॐ गायत्र्यस्येकपदी द्विपदी त्रिपदी चतुष्पदपदसि न हि पद्यसे ।`
  - After एकपदी द्विपदी त्रिपदी the series expects चतुष्पदी, which with अपद् असि gives चतुष्पद्यपदसि. The file prints चतुष्पदपदसि (iast catuṣpadapadasi), one conjunct short; the Hindi meaning has चतुष्पदी ... 'अपद्'. The sibling vidhi/kanva/01 prints चतुष्पद्य पदसि for the same mantra.
  - Fix: needs witness (check the printed page; expected चतुष्पद्यपदसि / catuṣpadyapadasi in deva and iast)

- `vishnu/bhagavata/0204_king_question_creation_suka_begins.txt` · verse 16 · deva
  - Text: `सङ्ग व्युदस्योभयतोऽन्तरात्मनः।`
  - सङ्ग stands as a bare stem with no case ending. It is the object of व्युदस्य ('casting off attachment'), as all three meanings translate it, so the accusative सङ्गं is required and the anusvāra has dropped. The iast line, which is generated from the deva, has the same fault (saṅga vyudasyobhayato). The Recension note lists verse 16 among those that differ from the second witness but does not record this as a chosen reading. I also remember the verse with सङ्गं.
  - Fix: सङ्गं व्युदस्योभयतोऽन्तरात्मनः। (iast: saṅgaṁ vyudasyobhayato'ntarātmanaḥ¦) — confirm against the page

- `vishnu/bhagavata/0516_structure_worlds.txt` · verse 22 · deva
  - Text: `यस्तु महा-कदम्बः सुपार्श्व-निरूढे यास्तस्य`
  - निरूढे is a locative with nothing to agree with. The word describes the nominative महा-कदम्बः, and all three meanings read it so ('a great kadamba tree grown on Supārśva'). The parallel sentence in verse 24 has the nominative कुमुद-निरूढो यः. The ending -ो appears to have been read as -े; the iast (nirūḍhe) is generated from the deva and repeats it.
  - Fix: needs witness (expected सुपार्श्व-निरूढो यास्तस्य / supārśva-nirūḍho yās-tasya); check the printed page

**In the meanings — 24**

- `Subrahmanya/32_saravanabhava_mantrakshara_shatkam.txt` · verse 4 ¦ section: Ṣaṭkam · en
  - Text: `who is mounted on his peacock, worshipped by the mountains`
  - nagādhirūḍhāya is translated 'mounted on his peacock' in en, tel (నెమలిపై అధిరోహించిన) and hi (मयूर पर आरूढ़). naga means mountain, and the other four naga- words of this same verse are translated as mountain. The word says 'who has ascended the mountain'; no peacock is named.
  - Fix: who has ascended the mountain (and the same in tel and hi); needs ruling

- `Subrahmanya/34_shanmukha_bhujanga_stuti.txt` · verse 1 ¦ section: Stuti · en
  - Text: `this very thought, the mountain-dweller (Śiva) swiftly instills in me`
  - All the nominatives of the verse (āliṅgita-tanuḥ, mayūrārūḍho'yam, raviḥ, ṣaḍāsyaḥ, acala-nilayaḥ) describe one person, Ṣaṇmukha, and he is the subject of sañjanayati. pratanavai is first person: 'let me make my dwelling'. The meanings in en, tel and hi make Śiva the subject, add 'in me', and turn the thought into a wish about Ṣaṇmukha in the third person.
  - Fix: This six-faced one ..., whose home is the mountain, at once gives rise to this thought: 'Let me make my dwelling in the unmoving hearts of my devotees.' (and the same in tel and hi); needs ruling

- `dattatreya/21_dattatreya_ashtottarashatanama_stotram.txt` · verse 25 ¦ section: Phalaśrutiḥ · en
  - Text: `may it go and give happiness to him who upholds his creatures`
  - प्रजापिने is the dative of pra-jāpin, the one who recites, the same jāpin the file renders as recite at name 12. A protector of creatures would be prajāpāya. en, tel (ప్రజాపాలకునికి) and hi (प्रजापालकको) all tell the reader that the fruit goes to a ruler of people, where the phalaśruti promises it to the reciter.
  - Fix: may it give happiness to the one who recites it; tel and hi likewise (needs ruling on the wording)

- `dattatreya/dvisahasri_gurucaritra/01_adhyaya_01_charitanusandhanam.txt` · verse 8 ¦ section: The Lord's descent in the Kali age for the sake of His devotees · en
  - Text: `in one day of Brahmā, twenty-eight rounds of the four ages have passed`
  - संप्राप्तो युगाष्टाविंश-पर्ययः is singular and uses the ordinal: the twenty-eighth round of the ages has arrived, which leads into verse 9, when this Kali came. en, tel and hi say twenty-eight rounds have passed, and the note in all three adds that a day of Brahmā holds twenty-eight such cycles, which the verse does not say.
  - Fix: In this way, in the day of Brahmā, the twenty-eighth round of the ages has now come; remove the sentence that the day of Brahmā holds twenty-eight cycles; tel and hi likewise (needs ruling)

- `dattatreya/dvisahasri_gurucaritra/02_adhyaya_02_gurusisyacaritanukathanam.txt` · verse 4 · en
  - Text: `a man is not joined by his own people or by the good`
  - ना is the nominative of nṛ, a man, and the en uses it so; the line has no negative. The verse says a man is joined by his own in a favourable time and by the good in an adverse time, and the second half follows from that: I have no one, so you are all. en, tel and hi all negate it, and the note explains the negation.
  - Fix: In a favourable time a man is joined by his own people, and in an adverse time by the good; tel, hi and the note likewise (needs ruling against the author's anvaya)

- `dattatreya/dvisahasri_gurucaritra/02_adhyaya_02_gurusisyacaritanukathanam.txt` · verse 9 · en
  - Text: `not even in worldly matters, who has been unwanted by him`
  - नेष्टोऽस्यासीति is na iṣṭaḥ asya asi iti: you are not dear to him, so it seems to me. कोऽपि नास्मिन् लौकिकेऽपि completes the first half: when he is angry no one can protect, even in worldly matters. Verse 11 restates it so, and the file's own en there says so. Here en, tel and hi say instead that no one has been unwanted by him. The note also speaks of the editing (No reading has been supplied).
  - Fix: needs ruling against the author's anvaya; then rewrite en, tel, hi and remove the editing remark

- `dattatreya/dvisahasri_gurucaritra/02_adhyaya_02_gurusisyacaritanukathanam.txt` · verse 19 · en
  - Text: `He who steals a brother's wife, another man's wife and another's wealth is mine`
  - भ्राता is the nominative, brother; inside the compound it would be भ्रातृ-. The clause says the one who takes another's wife and wealth is my brother, in line with is my life and dear as life beside it. en, tel and hi invent the theft of a brother's wife.
  - Fix: He who takes another man's wife and another's wealth is my brother; tel and hi likewise

- `devi/gayatri/03_gayatryashtakam.txt` · verse 5 ¦ section: Dhyānam · en
  - Text: `who shines resplendent, gazed upon single-mindedly by those devoted in service to the Mother`
  - The third line ends in kheṭīndra-saṁrājitām, "made resplendent by the lord of birds", and none of the three meanings translates kheṭīndra. mātur dāsya is his mother's servitude, so the line describes Garuḍa, whose one thought was his mother's bondage; it matches verse 3, which gives the swan. The meanings instead speak of devotees who serve and gaze at the Mother.
  - Fix: who is resplendent with the king of birds (Garuḍa), whose one thought was his mother's servitude; needs ruling. The sense suggests विमोचन (release) where the text has विलोचन; that needs a witness.

- `devi/varahi/12_varahi_svarupa_dhyana_slokah.txt` · verse 11 ¦ section: Bṛhad Vārāhī · en
  - Text: `and accompanied by jackals (sṛgāḍhyā)`
  - The meaning 'accompanied by jackals' is not supported by the word. The Sanskrit word for jackal is sṛgāla; the text has सृगाढ्यां. The word before it, समस्ताभरणं, also stands in a case that fits nothing. The pāda reads naturally as one compound, samastābharaṇa-srag-āḍhyāṁ, 'rich in every ornament and in garlands', and that scans the same. tel: (నక్కలు పరివేష్టించి) and hi: (सियारों से घिरी) repeat the jackals, and so do the Blurb ('jackal -attended Bṛhad') and the Sections line for verse 11.
  - Fix: needs witness for the deva reading; if स्रगाढ्यां is confirmed, change en, tel, hi, the Blurb and the Sections label

- `devi/varahi/12_varahi_svarupa_dhyana_slokah.txt` · verse 12 ¦ section: Mahā Vārāhī · en
  - Text: `with a garland of kadamba-blossoms and decked with nine gems`
  - The Sanskrit is कदम्ब-मुण्ड-मालाढ्यां. The word मुण्ड (heads, skulls) is left out of en, tel (కదంబ పుష్పమాలలతో) and hi (कदंब-पुष्पों की मालाओं), so a skull garland is turned into a flower garland only.
  - Fix: needs ruling: 'adorned with garlands of kadamba flowers and of skulls' (or 'with a mass of skull-garlands'); the same in tel and hi

- `ganesha/07_ganesha_pancharatnam.txt` · verse 2 · en
  - Text: `terrifying to the foes of those who do not bow to him`
  - The verse has नतेतराति-भीकरं = नत-इतर + अति-भीकरम्, 'very terrifying to those who do not bow'. There is no word for 'foes' (that would need इतराराति, one syllable more). As written, the meaning says he frightens the enemies of the people who do not bow, which turns the sense round. tel (నమస్కరించనివారి శత్రువులకు భయంకరుడు) and hi (न नमन करने वालों के शत्रुओं के लिए भयंकर) carry the same mistake.
  - Fix: en: exceedingly terrifying to those who do not bow to him; tel: నమస్కరించనివారికి మిక్కిలి భయంకరుడు; hi: नमन न करने वालों के लिए अत्यंत भयंकर

- `krishna/17_radha_krupa_katakshastotram.txt` · verse 7 · en
  - Text: `resting on a bewitching, entrancing charm as your curls tumble and mingle in lovely disarray`
  - The third pāda has no word for hair. ललत्, लुलत्, मिलत् are participles ('sporting, swaying, meeting') and qualify the charming enchanter (मोहिना), that is Kṛṣṇa, by whom she is resorted to (आश्रिते). en invents 'curls'. tel and hi invent curls too and say she 'takes the form of Mohinī' (మోహినీరూపము ఆశ్రయించిన, मोहिनी-रूप धारण करने वाली). I remember the usual reading as मोहनाश्रिते, from memory only.
  - Fix: en: 'who are the refuge of the charming enchanter (Kṛṣṇa), who comes to meet you, sporting and swaying'. tel and hi likewise. The reading मोहिना / मोहना needs witness.

- `kubera/01_sri_kubera_stotram.txt` · verse 11 ¦ section: Stotram · en
  - Text: `Delighted by imperishable worship`
  - The deva reads अव्ययोर्चन. A compound of avyaya and arcana would be avyayārcana, so this can only be avyayo'rcana: two names, 'the imperishable one' and 'pleased by worship', with the avagraha dropped. All three meanings instead say the worship is imperishable (tel అవ్యయమైన అర్చన, hi अक्षय अर्चना).
  - Fix: deva अव्ययोऽर्चन-सम्प्रीतः, iast avyayo'rcana-samprītaḥ; en: Imperishable, pleased by worship. Needs witness for the avagraha.

- `puja/vrata/11_vamana_jayanti_puja.txt` · unit 3 · en
  - Text: `bound in the manner laid down, with devotion or according to one's ability`
  - The deva has मार्गेण चर्मणा नद्धं. चर्मणा means 'with a skin' and मार्ग as an adjective means 'of a deer', so the vessel is bound with a deerskin. en, tel (విధి ప్రకారం కట్టాలి) and hi (विधि के अनुसार बाँधे) all render मार्गेण as 'in the manner laid down' and leave चर्मणा untranslated; the vidhi also says only 'it is bound'.
  - Fix: needs ruling; 'bound with a deerskin' in en, tel and hi, since the header lists this phrase as a suspected defect

- `venkateswara/02_venkateswara_stotram.txt` · verse 7 · en
  - Text: `absorbed in whose nature I remain`
  - The last pāda is महनीयम् अहं रघुरामम् अये: 'I go for refuge to the venerable Raghu-Rāma'. अये is the verb, and it governs the accusatives of the whole verse. The file divides it as रघु-राम-मये and translates 'I glorify ... absorbed in whose nature I remain'. Neither 'glorify' nor 'absorbed in his nature' is in the text. tel (స్వభావంలో లీనమైన నేను కీర్తిస్తున్నాను) and hi (स्वभाव में लीन होकर ... स्तुति करता हूँ) carry the same error.
  - Fix: en: '... I take refuge in that venerable Rāma of the Raghus.' tel and hi likewise.

- `venkateswara/03_venkateswara_prapatti.txt` · verse 4 · en
  - Text: `upon the very ground beneath his bold footsteps`
  - साहस-पदेषु does not mean 'bold footsteps'. The verse says the feet cause the talk of their likeness to a fresh lotus to be written down among true acts of rashness (सम्यक्षु साहसपदेषु): to compare them with a lotus is a rash claim. en, tel and hi all say the opposite, that the feet write out their own likeness to the lotus in their footprints.
  - Fix: en: 'Which cause the talk of their likeness to a freshly opened lotus, rich in colour and fragrance, to be set down among true acts of rashness'. tel and hi likewise.

- `vidhi/samanya/07_magha_snana_vidhi.txt` · unit 2 ¦ section: Remembering the holy places · en
  - Text: `Avantikā, and Purī and Dvāravatī — these seven are known to be the cities that give release.`
  - The meaning lists eight names (Ayodhyā, Mathurā, Māyā, Kāśī, Kāñcī, Avantikā, Purī, Dvārāvatī) and then calls them 'these seven'. The verse itself says saptaitāḥ, seven; पुरी द्वारावती is one item, 'the city Dvārāvatī', not two cities. The name is also misspelt Dvāravatī against the deva द्वारावती.
  - Fix: Ayodhyā, Mathurā, Māyā, Kāśī, Kāñcī, Avantikā and the city of Dvārāvatī — these seven are known to be the cities that give release.

- `vidhi/samanya/07_magha_snana_vidhi.txt` · unit 2 ¦ section: Remembering the holy places · tel
  - Text: `అయోధ్య, మథుర, మాయ, కాశి, కాంచి, అవంతిక, పురి, ద్వారావతి — ఈ ఏడు`
  - Same fault as the English: eight names are listed (పురి and ద్వారావతి as two) and then called 'these seven'. पुरी द्वारावती is one city, Dvārāvatī.
  - Fix: అయోధ్య, మథుర, మాయ, కాశి, కాంచి, అవంతిక, ద్వారావతీ పురి — ఈ ఏడు

- `vidhi/samanya/07_magha_snana_vidhi.txt` · unit 2 ¦ section: Remembering the holy places · hi
  - Text: `अयोध्या, मथुरा, माया, काशी, कांची, अवन्तिका, पुरी और द्वारावती — ये सात`
  - Same fault as the English: eight names are listed (पुरी और द्वारावती as two) and then called 'ये सात'. In the verse पुरी द्वारावती is one city.
  - Fix: अयोध्या, मथुरा, माया, काशी, कांची, अवन्तिका और द्वारावती पुरी — ये सात

- `vishnu/08_mahavishnu_stotram_garudagamana.txt` · verse 1 · en
  - Text: `foremost among the slayers of demons like Namuci, whose lotus feet are praised by the wise`
  - The line is one description: vidhi-namuciharaṇa-mukha-vibudha-vinuta-padapadma, "whose lotus feet are praised by the gods (vibudha) headed by (mukha) Brahmā (vidhi) and the slayer of Namuci (Indra)". The en leaves out vidhi altogether, makes Viṣṇu the slayer of Namuci, and renders vibudha as "the wise". The tel (నముచి వంటి రాక్షసులను సంహరించినవాడా, పండితులచే) and the hi (नमुचि जैसे असुरों के संहारक, विद्वानों द्वारा) repeat the same reading.
  - Fix: O lotus-eyed one, whose lotus feet are praised by the gods led by Brahmā and Indra, the slayer of Namuci — O Lord, remove my affliction, remove my sin. (tel and hi to follow)

- `vishnu/bhagavata/0822_bali_hymn_lord_lord_pleased.txt` · verse 10 · en
  - Text: `was afraid of that man who destroyed his own kinsmen`
  - The meaning joins janād (ablative) with sva-pakṣa-kṣapaṇasya (genitive), which cannot agree. The genitive goes with bhavataḥ: Prahrāda, afraid of the world (janād bhītaḥ), took refuge at the feet of the Lord even though the Lord was the destroyer of his own side. The meaning instead makes the destroyer a third man whom Prahrāda feared. tel (తన వారిని నశింపజేసిన ఆ మనుష్యునికి భయపడి) and hi (अपने ही पक्ष का नाश करने वाले उस पुरुष से डरकर) carry the same error.
  - Fix: Having decided in this way, my grandfather, a great soul of unfathomable understanding and the best of good men, was afraid of the world, and he took refuge at your lotus feet, which are lasting and where there is no fear from any quarter, although you were the destroyer of his own side. (tel and hi to match)

- `vishnu/bhagavata/1059_deliverance_bhaumasura_lord_marriage_sixteen.txt` · verse 20 · en
  - Text: `Struck by it, the Lord did not shake, like an elephant struck by a garland.`
  - The one struck is Garuḍa, not the Lord. तं takes up गरुडेन in the line just before it (verse 19: Bhauma saw his army hurt by Garuḍa, so he struck him), and verse 21 then names Acyuta afresh as the next target. The en, tel (ప్రభువు) and hi (प्रभु) all name the Lord as the one who was struck and did not shake.
  - Fix: Struck by it, Garuḍa did not shake, like an elephant struck by a garland. (First sentence: 'Bhauma struck Garuḍa with the spear ...'. tel and hi to follow.)

- `vishnu/bhagavata/1104_avataras_lord.txt` · verse 10 · en
  - Text: `cannot set his foot upon the head of such a hindrance. He can do it only if you are his protector.`
  - The second half is turned round. नान्यस्य ... ददतः is genitive, parallel to सेवतां and व्रजतां in the first half, so it says the gods make no hindrance for the other man, who gives them their shares in sacrifice; a genitive cannot be the subject of धत्ते. The one who sets his foot on the head of the hindrance is the Lord's own devotee, because the Lord protects him. The en, tel and hi all say instead that the sacrificer cannot overcome hindrances unless the Lord protects him.
  - Fix: They place none before the other man, who offers oblations on the sacred grass and gives the gods their own shares. But the one who serves you sets his foot upon the head of every hindrance, because you are his protector. (tel and hi to follow.)

- `vishnu/narayaniyam/081_dasakam_81_subhadra_harana_narakasura_vadha.txt` · verse 2 · en
  - Text: `you went back to Indraprastha along with Arjuna, to please your dear friend`
  - The Sanskrit is बलमनुनयन् प्रत्यगास्तेन सार्धं ... प्रिय-सख-मुदे. तेन refers back to बलम् in the same sentence: the Lord went with Balarāma, to please the dear friend Arjuna. The English names Arjuna as the companion, so the Lord goes with Arjuna in order to please Arjuna. The Hindi (उन्हीं के साथ, following उन्हें for Balarāma) reads it of Balarāma; the Telugu అతనితోపాటు is ambiguous.
  - Fix: you went to Indraprastha along with Balarāma, to please your dear friend Arjuna

**Other — 8**

- `devi/lalita/11_tripurasundari_pancaratna_stotram.txt` · verse 1 ¦ section: స్తోత్రం · iast
  - Text: `campeyapuṣpasuṣamojjvaladivyanāsām`
  - deva reads चाम्पेय with a long ā (cāmpeya, the campaka flower), and iast reads campeya with a short a. The two fields disagree on the first vowel of the line. cāmpeya is the Sanskrit word, so the iast has lost the length mark. This line is also the only one in the file with no compound hyphens in either field.
  - Fix: cāmpeyapuṣpasuṣamojjvaladivyanāsām (hyphenated to match the deva once that is hyphenated)

- `ganesha/30_ganapati_ashtottarashatanama_stotram.txt` · verse 8 ¦ section: Stotram · iast
  - Text: `kāminīkāmanākāmamālinīkelilalitaḥ ¦`
  - iast ends in -lalitaḥ (short a) but deva prints केलिलालितः (long ā), and tel (కేలిలాలితుడు) and hi (केलिलालित) follow the deva. The metre needs the long syllable: the sixth syllable of the pāda mā-li-nī-ke-li-lā-li-taḥ must be heavy. A reciter reading the iast says a wrong syllable.
  - Fix: kāminīkāmanākāmamālinīkelilālitaḥ ¦

- `ganesha/30_ganapati_ashtottarashatanama_stotram.txt` · names · iast
  - Text: `kāminīkāmanākāmamālinīkelilalitāya`
  - Name 43: the iast column has -lalitāya, the deva column has केलिलालिताय. Same slip as in verse 8.
  - Fix: kāminīkāmanākāmamālinīkelilālitāya

- `rama/valmiki_aranyakanda/49_sarga_49_ravana_carries_away_sita_sees_jatayu.txt` · verse 31 · deva
  - Text: `क्षिप्रं रामाय शंस त्वं सीतां हरति रावणः ॥`
  - Verse 31 is a single half-verse while every neighbour has two, and verse 32 has three. Its singular 'śaṁsa tvam' (you, one person, tell) has nobody to address inside the unit, because verse 30 has just addressed the karṇikāra trees in the plural (śaṁsadhvam). The singular addressee is the river Godāvarī of the line now printed first in verse 32, which there has no request attached to it. So either the Godāvarī half-line belongs before this refrain as the first half of verse 31 (the two half-lines are transposed across the verse boundary), or a first half-line of verse 31 has been lost. en, tel and hi follow the same division. I also remember the refrain following a 'vande ...' line, but that is memory only.
  - Fix: needs witness

- `veda/taittiriya/05_durga_suktam.txt` · verse 3 ¦ section: Durgā Sūktam · deva
  - Text: `अग्ने॒ त्वं॑ पा॑रया॒ नव्यो॑ अ॒स्मान्थ्स्व॒स्तिभि॒रति॑`
  - Two svarita marks stand on neighbouring syllables, त्वं॑ and पा॑, and the first follows directly on the anudātta of अग्ने॒. In this notation an anudātta mark is followed by an unmarked udātta, and a svarita cannot follow a svarita. One of the two marks is not right; the mark on त्वं॑ looks like the extra one.
  - Fix: needs witness (expected: अग्ने॒ त्वं पा॑रया॒)

- `veda/taittiriya/05_durga_suktam.txt` · verse 4 ¦ section: Durgā Sūktam · deva
  - Text: `सिन्धुं॒ न ना॒वा दुरि॒ताऽति॑पर्षि`
  - ना॒वा has its udātta on वा. The next syllable दु is unmarked and the one after it, रि॒, is anudātta. A syllable after an udātta must carry the svarita unless it is itself udātta, and दु is not. The same word is marked as expected in verses 1 and 5, where a svarita comes before it. The svarita on दु seems to have been dropped.
  - Fix: needs witness (expected: ना॒वा दु॑रि॒ताऽति॑पर्षि)

- `veda/taittiriya/05_durga_suktam.txt` · verse 7 ¦ section: Durgā Sūktam · deva
  - Text: `नाक॑स्य पृ॒ष्ठमभि सं॒वसा॑नो॒`
  - After पृ॒ three syllables stand unmarked in a row: ष्ठ, म, भि. In this notation that reads as three udāttas together, which pṛṣṭham abhi cannot have. An anudātta mark seems to have been dropped from म.
  - Fix: needs witness (expected: पृ॒ष्ठम॒भि सं॒वसा॑नो॒)

- `veda/taittiriya/06_gayatri_mala_mantrah.txt` · verse 11 ¦ section: गायत्रीमाला · deva
  - Text: `वै॒श्वा॒न॒राय॑ वि॒द्महे॑ लाली॒लाय धीमहि ।`
  - लाली॒लाय carries the anudātta mark but no svarita on its last syllable. In all eleven neighbouring mantras of this section the word before धीमहि carries it (महादे॒वाय॑, वक्रतु॒ण्डाय॑, महासे॒नाय॑, वासुदे॒वाय॑ and so on). The mark appears to have been dropped from this one word.
  - Fix: needs witness (expected: लाली॒लाय॑ धीमहि)

### Suspect — needs the printed page — 31

Reported as doubt, not as error.

**In the Sanskrit — 31**

- `Subrahmanya/15_kumara_stuti_viprakrtam.txt` · verse 13 ¦ section: Stutiḥ · deva
  - Text: `भृत्यः स्वस्य न सेवकस्य गणपस्यागश्शतं सत्प्रभो`
  - As printed the sentence has no verb. The meanings supply 'forgive my hundred faults' and take gaṇapasya as 'of any other chieftain', although svasya, sevakasya and gaṇapasya stand in the same case. I remember this line with gaṇayasi ('you do not count the hundred faults of your own servant'), which gives the verb; प and य are easily confused. This is memory, not a witness.
  - Fix: needs witness

- `Subrahmanya/15_kumara_stuti_viprakrtam.txt` · verse 4 ¦ section: Stutiḥ · deva
  - Text: `विचार्यैवाऽखिलेशान काम पूर्णं कुरुष्व मे`
  - काम stands as a bare stem with a space after it. The meanings translate 'fulfil this desire of mine', which is the object kāmaṁ. The anusvāra may have dropped; the iast has the same bare form.
  - Fix: needs witness (expected कामं पूर्णं)

- `Subrahmanya/34_shanmukha_bhujanga_stuti.txt` · verse 1 ¦ section: Stuti · deva
  - Text: `इतीमं बुद्धिं द्रागचल-निलयः सञ्जनयति`
  - imam is masculine, but it qualifies buddhim, which is feminine. The form expected is imām (itīmāṁ buddhim). The metre is the same either way. The iast has the same short vowel.
  - Fix: needs witness (expected इतीमां बुद्धिं)

- `Subrahmanya/44_subrahmanya_manasa_puja_stotram.txt` · verse 14 ¦ section: Upacāras · deva
  - Text: `सौवर्णवाससाकायां वेष्टयेऽभीष्ट-सिद्धये`
  - The deva and the iast read kāyāṁ. The object 'your body' is tāvakam ... kāyam (kāya is masculine), and the meanings translate it as the object of 'I wrap'. kāyāṁ is not a form of kāya. The words vāsasā and kāyam are also run together.
  - Fix: सौवर्णवाससा कायं; needs witness

- `Subrahmanya/44_subrahmanya_manasa_puja_stotram.txt` · verse 24 ¦ section: Upacāras · deva
  - Text: `साल्यान्नमद्भुतं नव्यं गो-घृतं सूप-सङ्गतम्`
  - The first word reads sālyānnam with dental s and long ā. The meanings translate 'rice of fine grain' (hi: शालि-अन्न), which is śāli + anna = śālyannam. The iast has the same spelling as the deva, so this may be the reading of the base text.
  - Fix: needs witness (expected शाल्यन्नम्)

- `brahma/10_brahma_stuti.txt` · verse 8 · deva
  - Text: `व्यक्तो व्यक्ततरश्चासि प्राकाम्यं ते विभूतिषु ॥`
  - The verse runs in pairs of opposites: fluid and solid, gross and subtle, light and heavy. The last pair as printed is 'manifest and more manifest' (व्यक्ततरः), which is not an opposite and breaks the pattern. I remember the line as व्यक्तेतरः, 'other than manifest'. The meanings in all three languages follow the printed word, so they would change with it.
  - Fix: needs witness

- `devi/dasamahavidya/20_dhumavati_hridayam.txt` · verse 3 ¦ section: Hṛdayastotram · deva
  - Text: `गुणागारा गम्य-गुणा या गुणागुण-वर्धिनी`
  - This half-verse has 15 syllables. Every other anuṣṭubh half-verse in the hymn has 16 (verse 10 apart). One syllable appears to be lost in the second pāda.
  - Fix: needs witness

- `devi/dasamahavidya/20_dhumavati_hridayam.txt` · verse 7 ¦ section: Hṛdayastotram · deva
  - Text: `छिन्न-ग्रीवां क्षताञ्छन्नां छिन्नमस्ता-स्वरूपिणीं`
  - क्षताञ्छन्नां is not a regular form. The meanings say 'covered with wounds', which is क्षत + आच्छन्नां = क्षताच्छन्नां. The ञ् looks like a misprint for च्.
  - Fix: needs witness

- `devi/dasamahavidya/20_dhumavati_hridayam.txt` · verse 24 ¦ section: Hṛdayastotram · deva
  - Text: `यशोदां यज्ञ-फल-दां यजेद्धूमावतीमहम्`
  - यजेत् is third person ('let one worship') but the pāda ends in अहम् ('I'). The two do not agree. Every other verse has a first-person verb before धूमावतीमहम् (भजे, वन्दे, सेवे, नौमि), so यजे is expected. The meanings follow the optative and leave अहम् untranslated.
  - Fix: needs witness

- `devi/durga/38_saptashati_pathavidhi.txt` · verse none ¦ section: Pāṭhavidhiḥ · deva
  - Text: `यह मन्त्र इस प्रकार है—'ॐ श्रीं ह्रीं ह्रीं सप्तशति चण्डिके उत्कीलनं कुरु कुरु स्वाहा।'`
  - The utkīlana mantra, recited 21 times, reads ॐ श्रीं ह्रीं ह्रीं here (also in iast, en, tel and hi). I remember it as ॐ श्रीं क्लीं ह्रीं. Nothing inside the file settles it and no sibling file carries the mantra, so this rests on memory only.
  - Fix: needs witness

- `devi/durga/38_saptashati_pathavidhi.txt` · verse none ¦ section: Pāṭhavidhiḥ · deva
  - Text: `'ॐ श्रीं श्रीं ह्रीं ह्रुं ॐ ऐं क्षोभय मोहय उत्कीलय उत्कीलय उत्कीलय ठं ठं।'`
  - The Mārīcakalpa mantra, recited 108 times, reads श्रीं श्रीं ह्रीं ह्रुं here (also in iast, en, tel and hi). I remember it as श्रीं श्रीं क्लीं हूं. The bīja ह्रुं with a short u is unusual in itself. This rests on memory only; no sibling file carries the mantra.
  - Fix: needs witness

- `devi/kalika/05_kali_stuti_brahma_krutam.txt` · verse 13 · deva
  - Text: `जराः परे शिवेऽधुना प्रसाधि मां करोमि किम्`
  - प्रसाधि is not a regular verb form. With करोमि किम्, 'what shall I do?', the expected word is प्रशाधि, 'instruct me'. The meanings translate it as 'be gracious', which would be प्रसीद and does not fit the metre. The iast has the same prasādhi.
  - Fix: needs witness

- `devi/kalika/07_kalika_kavacham_vairinashakam.txt` · verse 18 ¦ section: Kavaca proper · deva
  - Text: `रुधिर-पूर्ण-वक्त्रे रुधिरावृत्तितस्तनि`
  - रुधिरावृत्तितस्तनि is not a regular form; आवृत्तित is not a word. The meanings give 'breast smeared with blood', which would be रुधिरावृत-स्तनि. The iast has the same rudhirāvṛttitastani.
  - Fix: needs witness

- `devi/kalika/07_kalika_kavacham_vairinashakam.txt` · verse 18 ¦ section: Kavaca proper · deva
  - Text: `धान्यं धनमश्वाश्च गजांश्च रत्नानि`
  - Horses and elephants are both objects of देहि. गजांश्च has the accusative anusvāra, but अश्वाश्च beside it does not (it should be अश्वांश्च). The iast has aśvāś-ca against gajāṁś-ca. An anusvāra appears to be dropped.
  - Fix: needs witness

- `devi/kalika/07_kalika_kavacham_vairinashakam.txt` · verse 29 ¦ section: Phalaśruti · deva
  - Text: `शत्रु-नाश-करं देवि सर्व-सम्पत्प्रदे शुभे`
  - Every other epithet in the verse is a feminine vocative (प्रदे, शुभे, स्तुते, कालिके). शत्रु-नाश-करं is a neuter or masculine accusative and agrees with nothing. The three meanings translate it as a vocative, 'O destroyer of enemies', which would be शत्रु-नाश-करि. The iast has the same karaṁ.
  - Fix: needs witness

- `devi/main/30_mukambika_stotram.txt` · verse 1 ¦ section: Stotram · deva
  - Text: `एला-ललित-नील-कुन्तल-धरां`
  - The hymn is in śārdūlavikrīḍita, whose first three syllables are long; every other pāda of verses 1 to 11 keeps this. Here the third syllable (ल of ललित) is short, so the pāda breaks the metre at that point. A syllable or word is probably wrong.
  - Fix: needs witness

- `devi/nadi/01_yamunashtakam.txt` · verse 3 · deva
  - Text: `तटान्त-वास-दास-हंस-संवृताह्रिकामदा`
  - The end of the pāda, ाह्रिकामदा, does not divide into known words: 'shame' is ह्री with a long vowel, which the metre does not allow here. The meanings ('shame-free freedom', సిగ్గు వీడిన ఆనందాన్ని, निःसंकोच आनन्द) are a guess from it. ह्रि and ह्नि look alike in print, and the reading may be ाह्निकामदा.
  - Fix: needs witness

- `ganesha/11_trailokyamohana_ganapati_kavacham.txt` · verse 2 ¦ section: r̥ṣyādi-viniyoga-nyāsaḥ (prose preamble) · deva
  - Text: `शक्तिः स्वाहा ग्लैं बीजं विनियोगस्य कीर्तितः ॥`
  - The seed syllable is printed ग्लैं here, but the same file prints it ग्लौं in the nyāsa of this unit (ग्लौं गं गणपतये) and in verse 6. The quarter also has only seven syllables. iast, en, tel and hi all follow with glaiṁ.
  - Fix: needs witness (ग्लौं expected)

- `krishna/17_radha_krupa_katakshastotram.txt` · verse 16 · deva
  - Text: `राधाकुण्ड-जले स्थिता यः पठेत् साधकः शतम् ॥`
  - स्थिता is a feminine nominative, but it stands with the masculine यः ... साधकः. The meanings translate 'standing ... recites', which is the gerund स्थित्वा. The metre allows either.
  - Fix: needs witness

- `krishna/30_gopala_shatanama_stotram.txt` · verse 18 · deva
  - Text: `पठनादेवदेवेशि भोगमुक्तफलं लभेत् ॥ १६ ॥`
  - deva and iast read भोगमुक्तफलं (mukta, 'released'), but en, tel and hi all translate 'enjoyment and release', which presupposes भोगमुक्तिफलं (mukti). भोग-मुक्त-फलं does not give that sense. Either a syllable is wrong in the text or all three meanings are loose. This is also the only verse line left without compound hyphens.
  - Fix: needs witness

- `puja/smarta/04_ganapati_nitya_puja.txt` · unit 26 ¦ section: घण्टानादः · deva
  - Text: `आगमार्थं तु देवानां गमनार्थं तु राक्षसाम् ।`
  - राक्षसाम् is not a form: राक्षस makes its genitive plural राक्षसानाम्, which does not fit the metre, and the eight-syllable form that fits is रक्षसाम्, from रक्षस्. The iast has the same long vowel. The header does not record this among the defects kept or corrected.
  - Fix: needs witness

- `puja/smarta/12_hanuman_nitya_puja.txt` · unit 32 ¦ section: षोडशोपचार पूजा · deva
  - Text: `रामचन्द्र पदाम्भोज युगल स्थिरमासनम् ।`
  - The invocation verse ends स्थिरमासनम् (iast sthiram-āsanam). As a compound member this is not a word (sthira + āsana gives sthirāsana), and as two words 'a steady seat' does not construe with हनूमन्तम् in the next line; the seat is offered separately in unit 33. It looks like a transposition of स्थिरमानसम्, 'whose mind is fixed on the pair of lotus-feet of Rāmacandra', which is how I remember the verse. The vidhi and all three meanings were written around the 'seat' reading.
  - Fix: needs witness

- `puja/smarta/12_hanuman_nitya_puja.txt` · unit 53 ¦ section: षोडशोपचार पूजा · deva
  - Text: `पद्भ्यां कराभ्यां कर्णाभ्यां प्रणामोऽष्टाङ्ग उच्यते ॥`
  - The eight-limbed prostration is said to be made with the two ears (कर्णाभ्यां). The ears do not touch the ground in a prostration, and I remember this verse with जानुभ्यां, the two knees. The editorial header does not record this reading as a decision.
  - Fix: needs witness

- `rama/18_shambhu_krta_rama_stavah.txt` · verse 5 ¦ section: Rama Stavah (Shambhu Krtam) · deva
  - Text: `सरयू-नतं प्रिय-पुष्पकं प्रिय-भूसुरं लव-बालकम्`
  - This pāda has 20 syllables (5+5+5+5). Every other pāda of verses 1 to 9 has 18, opening with a three-syllable word (राघवं, माधवं, शङ्करं, श्रीधरं) before three five-syllable groups. The opening सरयू-नतं is two syllables too long for the metre, so a word here is probably not as composed. deva and iast agree with each other.
  - Fix: needs witness

- `rama/18_shambhu_krta_rama_stavah.txt` · verse 10 ¦ section: Rama Stavah (Shambhu Krtam) · deva
  - Text: `ईश्वरोक्तमेतदुत्तमादराच्छत-नामकं`
  - This pāda has 16 syllables. The other three pādas of this verse, and the pādas of verses 1 to 9, have 18 in the same rhythm. Two syllables appear to be missing between ईश्वरोक्तम् and शतनामकं. deva and iast agree with each other.
  - Fix: needs witness

- `rama/valmiki_ayodhyakanda/005_sarga_005_vasishtha_prepares_rama_for_fast.txt` · verse 17 · deva
  - Text: `जन-वृन्दोर्मि-संघर्ष-हर्ष-स्वन-वृतस्तदा ।`
  - The compound ends in the nominative वृतः, so it describes the roar itself as 'covered by the sound of joy'. All three meanings attach it to the road (genitive, with राज-मार्गस्य), which is the form -स्वनवतस्. I also remember the line with वतस्. The line above ends in वृताः, which could have drawn the eye.
  - Fix: needs witness

- `rama/valmiki_balakanda/67_sarga_67_rama_breaks_the_bow.txt` · verse 8 · deva
  - Text: `राजभिश्च महा-वीर्यैरशक्तैः पूरितं तदा ॥`
  - The line reads the participle पूरितं beside अशक्तैः, which gives 'drawn by kings who were unable', a contradiction. All three meanings translate an infinitive ('unable to string it'), which is पूरितुं. I also remember the line with पूरितुं. A dropped u-sign is likely. The en also says 'In olden days' and 'tried', where the text has तदा and no word for trying.
  - Fix: needs witness

- `rama/valmiki_uttarakanda/009_sarga_009_ravana_birth_gokarna_penance.txt` · verse 21 · deva
  - Text: `स तु गत्वा मुनि-ध्यानं वाक्यमेतदुवाच ह`
  - मुनि-ध्यानं is printed as a compound ('sage's meditation'), which leaves the sentence without its subject noun. The natural reading is मुनिर्ध्यानं (the sage, having entered meditation), with a repha over ध्या. A repha is dropped elsewhere in this file (verse 43, भवेवैश्रवणोपमः). I remember this line with मुनिर्, but that is memory only.
  - Fix: needs witness (expected: स तु गत्वा मुनिर्ध्यानं ...)

- `vishnu/bhagavata/1016_lord_grace_kaliya.txt` · verse 36 · deva
  - Text: `तवाङ्घ्रि-रेणु-स्पर्शाधिकारः।`
  - This pāda has 10 syllables. The other three pādas of the verse have 12, and the neighbouring verses keep 11 or 12, so one syllable is missing. The metre is satisfied by स्परशाधिकारः (11 syllables, upendravajrā), which is how I remember the verse, but that is memory and not a witness. The iast (sparśādhikāraḥ) follows the deva.
  - Fix: needs witness

- `vishnu/narayaniyam/001_dasakam_01_bhagavan_mahima.txt` · verse 6 · deva
  - Text: `स्यन्द-संदोहमन्तस्सिञ्जत्संचिन्तकानां`
  - The file prints सिञ्जत् (tinkling), and iast and all three meanings follow it ("murmurs within"). The accusative अमृत-स्यन्द-संदोहम् just before it reads naturally as the object of a transitive verb, and "a flood of nectar that tinkles" is strained; I also remember this pāda as सिञ्चत् (drenching the heart with a flood of nectar). ञ्च and ञ्ज are easily confused on a page image.
  - Fix: needs witness

- `vishnu/narayaniyam/042_dasakam_42_shakatasura_vadha.txt` · verse 8 · deva
  - Text: `सरोज-रम्यौ नु करौ विराजितौ`
  - विराजितौ means shining. The line is the second of two anxious questions, parallel to पदं क्षतं (is the foot hurt?), and all three meanings translate it as a question about injury ("still unharmed?", క్షేమముగనే యున్నవా, क्या सकुशल हैं), which विराजितौ does not say. The sense needs a word for hurt; I remember this pāda as विरोजितौ. On a page image ा and ो differ by one stroke.
  - Fix: needs witness


## 3. Mid findings — 325

Counts that do not match, Sections headers that do not line up, names that disagree, sourcing in a reader field, one meaning short of the other two.

- `Subrahmanya/04_subrahmanya_shodasanama_stotram.txt` · verse 1 ¦ section: Dhyānam · en: The English meaning ends with an editorial sentence that is not part of the verse. It sends the reader to a prose line 'given in the header', and the header does not give it. — Fix: End the en: field at 'the varada (boon-granting) gesture.' and delete the sentence beginning 'This is a viniyoga-and-dhyāna verse'.
- `Subrahmanya/04_subrahmanya_shodasanama_stotram.txt` · verse 1 ¦ section: Dhyānam · tel: The Telugu meaning carries the same editorial sentence about a prose line 'in the header'. It is not part of the verse, and the line is not in the file. — Fix: End the tel: field at 'స్కందుని ధ్యానించాలి.' and delete the sentence that follows.
- `Subrahmanya/04_subrahmanya_shodasanama_stotram.txt` · verse 1 ¦ section: Dhyānam · hi: The Hindi meaning carries the same editorial sentence about a prose line 'given in the header'. It is not part of the verse, and the line is not in the file. — Fix: End the hi: field at 'स्कंद का ध्यान करना चाहिए।' and delete the sentence that follows.
- `Subrahmanya/15_kumara_stuti_viprakrtam.txt` · verse 16 ¦ section: Stutiḥ · deva: The hyphen joins suta to yajña. The meanings read 'O son of Īśāna, complete my sacrifice', so suta belongs with īśāna, and yajña is the object of kuru. As printed yajña also has no case ending. The iast has the same.
- `Subrahmanya/15_kumara_stuti_viprakrtam.txt` · verse 14 ¦ section: Stutiḥ · en: rasa-vaktra is translated 'lovely faces' in en, tel (సుందర ముఖములతో) and hi (सुन्दर मुखों से). rasa here is the number six, as triṣaṭka (three sixes, eighteen eyes) in the same line shows. The word says 'radiant with six faces'. — Fix: eighteen-eyed, radiant with six faces (and the same in tel and hi)
- `Subrahmanya/15_kumara_stuti_viprakrtam.txt` · verse 10 ¦ section: Stutiḥ · en: The verse addresses him as śaṅkara, not as the son of Śaṅkara. All three meanings add 'son' (tel శంకరసుతా, hi शंकरसुत). In verse 9 the same word is translated 'the beneficent Śaṅkara'.
- `Subrahmanya/28_skanda_stavam.txt` · header · header: The header has no Sections field. Verses 1 to 12 carry no section label on their unit lines, while verses 13 and 14 are labelled Phalaśruti and the last unit Colophon. The header and the unit labels do not describe the same structure. — Fix: Add a Sections field (Stava, vv. 1–12; Phalaśruti, vv. 13–14; Colophon) and label verses 1–12 to match.
- `Subrahmanya/28_skanda_stavam.txt` · verse 1 · tel: The unit opens with the speaker line vāmadeva uvāca. The en and hi meanings translate it ('Vāmadeva said:'); the Telugu meaning leaves it out. — Fix: Begin the tel: field with: వామదేవుడు ఇలా పలికెను:
- `Subrahmanya/28_skanda_stavam.txt` · verse 10 · tel: The Telugu meaning leaves out the epithet vihastāya, which en and hi both translate. It also adds '(in some forms)' after 'four arms', which the verse does not say.
- `Subrahmanya/28_skanda_stavam.txt` · verse 8 · en: The bracketed gloss names 'Oṁ Śaravaṇabhava' as the six-syllabled mantra. With Oṁ it has seven syllables; the six are śa-ra-va-ṇa-bha-va. The tel and hi meanings have the same gloss and call it six syllables. — Fix: whose body is the six-syllabled mantra (śa-ra-va-ṇa-bha-va); the same in tel and hi
- `Subrahmanya/32_saravanabhava_mantrakshara_shatkam.txt` · verse 4 ¦ section: Ṣaṭkam · tel: The Telugu says he taught the truth to Pārvatī and to Parameśvara, two persons. nagendra-kanyeśvara is 'the lord of the mountain-king's daughter', one person, Śiva, as en and hi have it. — Fix: పర్వతరాజ పుత్రి అయిన పార్వతీదేవి పతియైన పరమేశ్వరునికి తత్త్వోపదేశం చేసినవాడికి
- `Subrahmanya/32_saravanabhava_mantrakshara_shatkam.txt` · verse 5 ¦ section: Ṣaṭkam · tel: The Telugu renders bhavāya as 'to him who removes the bonds of saṁsāra'. The word is the name Bhava, and en and hi both say 'who is Bhava'. The Telugu gives a different sense from the other two meanings.
- `Subrahmanya/32_saravanabhava_mantrakshara_shatkam.txt` · verse 6 ¦ section: Ṣaṭkam · en: This clause is not in the verse, and it is not true: the mantra śa-ra-va-ṇa-bha-va begins with śa, not with va. The Telugu meaning does not have it. — Fix: End at: to Guha, whose form is the syllable "va."
- `Subrahmanya/32_saravanabhava_mantrakshara_shatkam.txt` · verse 6 ¦ section: Ṣaṭkam · hi: The same added clause as in en. It is not in the verse, and the mantra begins with śa, not with va. — Fix: End at: 'व' अक्षर के रूप वाले गुह को नमस्कार।
- `Subrahmanya/34_shanmukha_bhujanga_stuti.txt` · header · header: Verse 1 is not in bhujaṅgaprayāta. Each of its four lines has 17 syllables (śikhariṇī); verses 2 to 8 have 12 syllables a line. Only seven of the eight verses are in the metre the Blurb names. — Fix: This hymn has eight verses. The first is in the śikhariṇī metre and the other seven are in bhujaṅgaprayāta.
- `Subrahmanya/34_shanmukha_bhujanga_stuti.txt` · verse 2 ¦ section: Stuti · en: sitābhra is a word for camphor, and praṣṭha means 'foremost'. The compound says he is anointed with fragrances of which camphor and agaru are the chief. All three meanings turn sitābhra into a comparison ('white-cloud-like agaru') and leave praṣṭha out. — Fix: who is anointed with fragrant pastes, camphor and agaru foremost among them (and the same in tel and hi)
- `Subrahmanya/34_shanmukha_bhujanga_stuti.txt` · verse 5 ¦ section: Stuti · en: sva-dehābhayā is sva-deha + ābhayā, 'by the radiance (ābhā) of his own body'. There is no word for fearless in the line. en has 'fearless radiance', tel has 'అభయమిస్తూ' (giving freedom from fear) and hi has 'निर्भय आभा'. The verse says he destroys the outer darkness by the radiance of his body and the inner darkness by the gift of knowledge. — Fix: Who destroys the darkness denoted by the syllable "gu", the outer by the radiance of his own body and the inner by the gift of knowledge (and remove the same word from tel and hi)
- `Subrahmanya/35_shanmukha_shatkam.txt` · verse 7 ¦ section: Phalaśruti · tel: The fourth line of the verse is the refrain (jaya jaya he guha ...). The English meaning translates it; the Telugu meaning leaves it out and goes straight to an editorial comment. In verses 1 to 6 the Telugu does translate the refrain. — Fix: After 'పొందుతాడు.' add: ఓ గుహా! షణ్ముఖా! సుందరా! నీకు జయము జయము. నీ పాదద్వంద్వము నందు నాకు భక్తిని ప్రసాదించుము.
- `Subrahmanya/35_shanmukha_shatkam.txt` · verse 7 ¦ section: Phalaśruti · hi: The Hindi meaning leaves out the refrain line, which the English meaning translates and which the Hindi translates in verses 1 to 6. — Fix: After 'पाता है।' add: जय जय हो, हे गुह, सुंदर षण्मुख! अपने दोनों चरणों में मुझे भक्ति प्रदान करो।
- `Subrahmanya/35_shanmukha_shatkam.txt` · verse 3 ¦ section: Stuti · en: The epithet mauni-hṛd-ālaya (whose abode is the heart of the silent sages) is not translated as its own epithet; only the word 'silent sages' is carried over. The tel and hi meanings both have 'in the heart-abode of the sages'. — Fix: Honored by those whose wealth is tranquility, dwelling in the hearts of the silent sages, the very abode granting liberation
- `Subrahmanya/35_shanmukha_shatkam.txt` · verse 3 ¦ section: Stuti · tel: The Telugu says 'whose sound is fine like a conch'. śaṅkha-suvādaka is 'one who sounds the conch well', as en ('sweet sounder of the conch') and hi have it. — Fix: శంఖమును చక్కగా ఊదేవాడా
- `Subrahmanya/44_subrahmanya_manasa_puja_stotram.txt` · verse 4 ¦ section: Dhyāna · en: The English meaning ends with an editorial sentence about a corrupt reading and what 'the Telugu edition's gloss' reads. This is sourcing talk shown to the reciter. The Recension note already records the same point. — Fix: End the en: field at 'necklaces of gems.' and delete the sentence beginning 'The reading'.
- `Subrahmanya/44_subrahmanya_manasa_puja_stotram.txt` · verse 4 ¦ section: Dhyāna · tel: The Telugu meaning carries the same editorial sentence about the corrupt reading and the 'Telugu edition'. Sourcing talk in a reader field. — Fix: End the tel: field at 'వక్షస్థలం కలవాడు.' and delete the sentence that follows.
- `Subrahmanya/44_subrahmanya_manasa_puja_stotram.txt` · verse 4 ¦ section: Dhyāna · hi: The Hindi meaning carries the same editorial sentence about the corrupt reading and the 'Telugu edition'. Sourcing talk in a reader field. — Fix: End the hi: field at 'वक्षस्थल वाले।' and delete the sentence that follows.
- `Subrahmanya/44_subrahmanya_manasa_puja_stotram.txt` · verse 38 ¦ section: Upacāras · en: The English meaning ends with an editorial sentence about imperfect transmission and 'the Telugu edition's gloss'. Sourcing talk in a reader field. The Recension note already records it. — Fix: End the en: field at 'bringing the radiance of camphor.' and delete the sentence that follows.
- `Subrahmanya/44_subrahmanya_manasa_puja_stotram.txt` · verse 38 ¦ section: Upacāras · tel: The Telugu meaning carries the same editorial sentence about the transmission and the 'Telugu edition' commentary. Sourcing talk in a reader field. — Fix: End the tel: field at 'నీరాజనం ఇస్తున్నాను.' and delete the sentence that follows.
- `Subrahmanya/44_subrahmanya_manasa_puja_stotram.txt` · verse 38 ¦ section: Upacāras · hi: The Hindi meaning carries the same editorial sentence about the transmission and the 'Telugu edition'. Sourcing talk in a reader field. — Fix: End the hi: field at 'नीराजन करता हूँ।' and delete the sentence that follows.
- `Subrahmanya/47_subrahmanya_stotram_nilakantha_vahanam.txt` · header · header: The Verse count field says the text ends with a one-line colophon. The file has four verse units and no colophon unit.
- `Subrahmanya/47_subrahmanya_stotram_nilakantha_vahanam.txt` · header · header: The Devanāgarī and Telugu names carry a second name after a dash (Subrahmaṇyaśailavāsin Stotram). The Title does not have it. The three name fields do not give the same name. The verses themselves say kumāra-śaila, not subrahmaṇya-śaila. — Fix: Make the three fields the same: either drop the second name from Devanāgarī and Telugu, or add it to Title. Needs ruling.
- `Subrahmanya/47_subrahmanya_stotram_nilakantha_vahanam.txt` · header · header: The Blurb speaks of 'file 01 of this folder', 'this folder' and 'this corpus', and of word-division against another file. This is working apparatus, not something for the reciter. — Fix: Rewrite the Blurb to say only what the four verses are; move the comparison to the Recension note.
- `Subrahmanya/47_subrahmanya_stotram_nilakantha_vahanam.txt` · verse 1 ¦ section: Kumāraśaila Ślokas · en: The English meaning ends with a sentence about how 'the catalogue' tells this stotra from others of the same title. This is sourcing talk in a reader field. The tel and hi fields carry the same closing sentence without the word catalogue. — Fix: End en, tel and hi after the note that nīlakaṇṭha means the peacock here; delete the clause about the catalogue and the other stotras.
- `Subrahmanya/47_subrahmanya_stotram_nilakantha_vahanam.txt` · verse 2 ¦ section: Kumāraśaila Ślokas · tel: The Telugu meaning ends with a sentence saying that the source printed a wrong form for śaṅkha by a script error and that it is corrected here. This is sourcing talk in a reader field. The en field does not have this sentence. — Fix: Delete the last sentence of the tel: field.
- `Subrahmanya/47_subrahmanya_stotram_nilakantha_vahanam.txt` · verse 2 ¦ section: Kumāraśaila Ślokas · hi: The Hindi meaning ends with the same sentence about a misprint in the source that has been corrected here. Sourcing talk in a reader field; the en field does not have it. — Fix: Delete the last sentence of the hi: field.
- `Subrahmanya/47_subrahmanya_stotram_nilakantha_vahanam.txt` · verse 3 ¦ section: Dhyāna Śloka · tel: The Telugu meaning ends with a sentence saying that the editor of the source himself noted that this verse is found in many collections. Sourcing talk in a reader field; the en field does not have it. — Fix: Delete the last sentence of the tel: field.
- `Subrahmanya/47_subrahmanya_stotram_nilakantha_vahanam.txt` · verse 3 ¦ section: Dhyāna Śloka · hi: The Hindi meaning ends with a sentence that cites 'the editor of the source'. Sourcing talk in a reader field; the en field does not have it. — Fix: Delete the last sentence of the hi: field.
- `Subrahmanya/47_subrahmanya_stotram_nilakantha_vahanam.txt` · verse 4 ¦ section: Bhujaṅgaprayāta Śloka · en: The English meaning ends with an editorial note naming 'file 01' of 'this folder' and comparing readings and word-division. This is apparatus in a reader field; the Recension note already carries it. — Fix: End the en: field at 'whose very being is the great Veda.'
- `Subrahmanya/47_subrahmanya_stotram_nilakantha_vahanam.txt` · verse 4 ¦ section: Bhujaṅgaprayāta Śloka · tel: The Telugu meaning ends with the same editorial note: it names 'the first file in this collection' and speaks of differences of reading. Apparatus in a reader field. — Fix: End the tel: field at 'లోకపాలకుని నేను సేవించుచున్నాను.'
- `Subrahmanya/47_subrahmanya_stotram_nilakantha_vahanam.txt` · verse 4 ¦ section: Bhujaṅgaprayāta Śloka · hi: The Hindi meaning ends with the same editorial note: it names 'the first file of this collection' and speaks of differences of word-division and sandhi. Apparatus in a reader field. — Fix: End the hi: field at 'लोकपालक की मैं उपासना करता हूँ।'
- `bhagavadgita/08_akshara_brahma_yoga.txt` · header · header: Verses 3 and 4 define six terms only (brahman, adhyātma, karma, adhibhūta, adhidaiva, adhiyajña). The seventh question, how he is known at the hour of departure, is answered from verse 5 onward, as the Blurb's own next sentence says. The Sections label 'Kṛṣṇa defines the seven terms (vv. 3–4)', repeated on the unit lines of verses 3 and 4, has the same miscount. — Fix: Kṛṣṇa answers the first six in two brief verses. (and the section label: Kṛṣṇa defines the six terms)
- `brahma/10_brahma_stuti.txt` · header · header: I recognise these twelve verses as the gods' praise of Brahmā in Kālidāsa's Kumārasambhava, sarga 2 (beginning namas trimūrtaye tubhyam). If that is confirmed, the Author field is wrong and the Blurb should say where the hymn comes from. This is from memory and is not shown by the file.
- `dattatreya/13_datta_aparadha_kshamapana_stotram.txt` · verse 7 ¦ section: Prārthanā · deva: नमः takes the dative everywhere else in this sentence (ओषधीभ्यो, वाचे, वाक्पतये, विष्णवे) and the meanings read a dative here, but भूम्यो is not a dative form; भूम्यै would be, and scans the same. The file follows its single source, which was compared only with itself in another script.
- `dattatreya/13_datta_aparadha_kshamapana_stotram.txt` · header · header: The reader-facing Author field says how the attribution was established. The file also carries no colophon unit, so the reader cannot see what it refers to. — Fix: Author: Śrī Vāsudevānanda Sarasvatī (Ṭembe Svāmī, 1854–1914)
- `dattatreya/21_dattatreya_ashtottarashatanama_stotram.txt` · names · tel: The Telugu of name 1 begins with U+0C50, which is not an assigned Telugu character (a mechanical shift of Devanāgarī ॐ). It will show as an empty box. Verse 2 writes the same word as ఓంకార. — Fix: ఓంకారతత్త్వరూపుడు
- `dattatreya/21_dattatreya_ashtottarashatanama_stotram.txt` · header · header: The reader-facing Author field says how the attribution was established (named in the colophon of both stotra and nāmāvalī) and speaks of this workstream. Only the attribution belongs here. — Fix: Author: Śrī Vāsudevānanda Sarasvatī (Ṭembe Svāmī), d. 1914
- `dattatreya/21_dattatreya_ashtottarashatanama_stotram.txt` · header · header: The Sections field ends, on the line after this one, with a stray 60–61. That is the page range of the nāmāvalī in the print (see Source / recension) left in a reader-facing field. The same field also speaks of printed vv. 1–23 and printed v. 24.
- `dattatreya/21_dattatreya_ashtottarashatanama_stotram.txt` · verse 6 ¦ section: Stotram · en: अनसूयवे is the dative of anasūyu, free of envy. A son of Anasūyā would be ānasūyeya. en, tel (అనసూయాసుతుడు), hi (अनसूयानन्दन), name 21 and the Blurb (the son of Atri and Anasūyā) all rest on this rendering.
- `dattatreya/21_dattatreya_ashtottarashatanama_stotram.txt` · verse 16 ¦ section: Stotram · en: विख्यात्रे is the dative of the agent noun vikhyātṛ, one who makes known; the names table itself gives the nominative as -విఖ్యాత / -विख्याता. en, tel and hi render it as the passive renowned, which turns the sense round: he makes known the greatness of his worshippers. — Fix: To him who makes known the greatness of those who worship him; tel and hi likewise
- `dattatreya/dvisahasri_gurucaritra/01_adhyaya_01_charitanusandhanam.txt` · verse 17 ¦ section: Caritānusandhāna — the d · en: Verses 11 to 17 are seven verses, not eight. The Blurb itself says In seven verses. tel and hi of this unit repeat the eight, and the note at verse 11 gives the same name to the list of 11 to 17.
- `dattatreya/dvisahasri_gurucaritra/01_adhyaya_01_charitanusandhanam.txt` · header · header: The Verse count field is reader-facing and carries sourcing: the book's own table of contents, and marked as an interpolation by the edition. It should state the count only. — Fix: Verse count: 41 numbered ślokas and one unnumbered verse; 42 units in all.
- `dattatreya/dvisahasri_gurucaritra/01_adhyaya_01_charitanusandhanam.txt` · verse 6 ¦ section: The Lord's descent in the · en: स्थितौ is dual and agrees with राग-द्वेषौ: attraction and aversion, which are seated in the objects of the senses. en, tel and hi make the objects stand before the man, and the note builds a teaching on that (not withdrawal but steadiness) which the verse does not state. — Fix: He who has conquered the attraction and aversion that are seated in the objects of the senses; revise the note; tel and hi likewise
- `dattatreya/dvisahasri_gurucaritra/01_adhyaya_01_charitanusandhanam.txt` · verse 13 ¦ section: Caritānusandhāna — the d · en: प्रतीपाचरणै is instrumental and goes most naturally with हरणं: the disease removed by contrary treatment. The note's harmful rites worked against a man by another is not in the verse. I remember the caritra's story of the colic cured by the very food that was forbidden, but that is memory, not evidence.
- `dattatreya/dvisahasri_gurucaritra/01_adhyaya_01_charitanusandhanam.txt` · verse 15 ¦ section: Caritānusandhāna — the d · en: विश्वस्ता is the ordinary word for a widow, so the deed is giving non-widowhood to a widow. en, tel (పతివ్రతయైన) and hi (पतिव्रता) render it faithful wife. कर्मप्रकाशनम् has no her in it and may be the teaching of karma, the rites.
- `dattatreya/dvisahasri_gurucaritra/02_adhyaya_02_gurusisyacaritanukathanam.txt` · verse 19 · en: There is no word śukka. शुक् is śuc, grief, with its final hardened before कलह: one who causes grief, quarrel, hatred and torment. en, tel and hi leave grief out, and all three carry this remark about the print, which is apparatus in a reader field. — Fix: and I cause grief, quarrel, hatred and torment; delete the remark in en, tel and hi
- `dattatreya/dvisahasri_gurucaritra/02_adhyaya_02_gurusisyacaritanukathanam.txt` · verse 16 · en: कलिस्तु opens the second half with a contrasting तु, as द्वापरस्तु does at 15d. The first half then reads as the rest of Dvāpara's description, and Kali's begins at कलिस्तु. en, tel and hi give the mixed pairs to Kali and the note builds on it. I also remember the caritra describing Dvāpara this way, which is memory only.
- `dattatreya/dvisahasri_gurucaritra/02_adhyaya_02_gurusisyacaritanukathanam.txt` · verse 16 · en: Editing talk in the meanings: left as printed here, with the same in tel (ముద్రితముగానే ఉంచబడినది) and hi (जैसा छपा है वैसा ही रखा गया है). Verse 10 has the like (has been left as the words stand) in all three. — Fix: delete these sentences from en, tel and hi at verses 10 and 16
- `dattatreya/dvisahasri_gurucaritra/02_adhyaya_02_gurusisyacaritanukathanam.txt` · verse 10 · en: त्यक्त in the compound is not rendered in en, tel or hi. With गुरुस् in the nominative the half-verse reads: the Śrī Guru is the lord of those who have given up doubt; who else is here? The meanings say the opposite kind of man, one whose nature is doubt.
- `dattatreya/dvisahasri_gurucaritra/02_adhyaya_02_gurusisyacaritanukathanam.txt` · verse 1 · en: द्विजोभितः is dvijaḥ + abhitaḥ: the brahmin, Nāmadhāraka, is the subject, and he does not see around him the one seen in the dream. en, tel and hi make dvija the object and leave abhitaḥ out. The deva also lacks the avagraha (द्विजोऽभितः) that the file writes elsewhere. — Fix: Then the brahmin rose and did not see anywhere around him the one he had seen in the dream; deva द्विजोऽभितः if the page allows
- `devi/annapurna/08_annapurna_sahasranama_stotram.txt` · header · header: The Name count field gives no count at all. It only explains that entries 998-1001 repeat one name, and it speaks of "the printed number", which is talk about the edition in a field the reader sees. The Sections line says the nāmāvalī has 1001 entries.
- `devi/bala/10_bala_shanti_stotram.txt` · verse 16 ¦ section: Phalaśrutiḥ · en: The meaning ends with an editor's remark about the layout of the file, using the word 'unit'. It is not part of what the verse says. The same sentence stands in tel: ('ఈ చివరి భాగము సాధారణమైన రెండు పంక్తులకు బదులు మూడు పంక్తులుగా') and in hi: ('यह अंतिम इकाई सामान्य दो पंक्तियों के बजाय तीन पंक्तियों की है'). The Recension note already records the point. — Fix: Remove the last sentence from en, tel and hi.
- `devi/bala/10_bala_shanti_stotram.txt` · header · header: The Verse count is 16 and the file has 16 verses. The Blurb says the hymn 'has twelve verses' and that 'every verse' ends with the refrain. That is true only of verses 1 to 12; the four phalaśruti verses do not carry it. A reader sees two different counts. — Fix: Say that the hymn has sixteen verses: twelve of praise, each ending with the refrain, and four that state the fruit.
- `devi/dasamahavidya/20_dhumavati_hridayam.txt` · header · header: The Author field speaks of the text's own viniyoga, but the file carries no viniyoga. The units begin at the dhyāna verse. Either the viniyoga was left out of the file or the Author line describes something the reader is never shown.
- `devi/dasamahavidya/20_dhumavati_hridayam.txt` · verse 19 ¦ section: Hṛdayastotram · en: The text has पद्मा-रूपां with a long ā. Padmā is a name of Lakṣmī (Kamalā), and the hymn names other forms of the Goddess in the same way (Durgā, Bagalā, Bhuvaneśī, Chinnamastā, Ṣoḍaśī). The three meanings give 'lotus-form' and lose the name. — Fix: of the form of Padmā (Lakṣmī)
- `devi/dasamahavidya/20_dhumavati_hridayam.txt` · verse 32 ¦ section: Hṛdayastotram · en: क्षणदेशेज्य is क्षणदा + ईश + इज्य: worshipped by the lord of the night, that is, the Moon. The hymn has many epithets of this pattern (worshipped by Śiva, by Rāma, by Kāma). All three meanings give 'at a fitting time' instead. — Fix: whose lotus feet are worshipped by the Moon, the lord of the night
- `devi/dasamahavidya/32_tara_ashtottarashatanama_stotram.txt` · header · header: The Sections list ends, on the line after this one, with a stray '113–114'. These are the page numbers of the name list in the printed volume, left behind in a reader-facing field. The name list itself (the '--- names ---' unit, 108 names) has no entry in Sections. The Stotram and Phalaśrutiḥ lines also speak of 'printed vv.', which is talk about the edition.
- `devi/dasamahavidya/32_tara_ashtottarashatanama_stotram.txt` · verse 2 ¦ section: Stotram · en: The name is तनु-क्षीण-पयोधरा. क्षीण means lean or wasted, the opposite of full. The English turns the sense round. The same wording is in the name list at no. 9, 'Slender-bodied and full-breasted'. — Fix: slender, with lean breasts (and at name 9: Slender, with lean breasts)
- `devi/dasamahavidya/32_tara_ashtottarashatanama_stotram.txt` · verse 2 ¦ section: Stotram · tel: In the fifteen Stotram units (verses 2 to 16) the Telugu and the Hindi only write the Sanskrit names again in their own script. They give no meaning. The English gives a meaning for every name. A Telugu or Hindi reader is told nothing about what the names mean. The tel and hi columns of the name list are the same.
- `devi/durga/37_durga_ashtottarashatanama_stotram.txt` · verse none ¦ section: Maṅgalācaraṇam · tel: The Telugu meaning of the first unit names the press and describes how the print sets the line. The hi: field of the same unit carries the same sentence (गीता प्रेस के मुद्रण में ...). The en: field does not have it. Sourcing must not appear in a reader field. — Fix: Remove the sentence about the Gītā Press print from tel: and hi:, leaving only the meaning as en: has it.
- `devi/durga/37_durga_ashtottarashatanama_stotram.txt` · verse none ¦ section: Maṅgalācaraṇam · en: The meaning of the title unit opens with 'The printed title' in en:, and likewise ముద్రిత శీర్షిక in tel: and मुद्रित शीर्षक in hi:. This is talk about the print in a reader field. — Fix: Begin with the meaning itself: "The hymn of the hundred and eight names of Śrī Durgā." Same in tel: and hi:.
- `devi/durga/37_durga_ashtottarashatanama_stotram.txt` · verse 5 ¦ section: Nāmāvalī · en: en:, tel: (ఈ ముద్రణలో) and hi: (इस मुद्रण में) all speak of 'this printing' in the gloss on सदा. That is sourcing talk in a reader field. The file's own Recension note also leaves open whether सदा is a name or the adverb, so the statement is not established.
- `devi/durga/37_durga_ashtottarashatanama_stotram.txt` · verse 9 ¦ section: Nāmāvalī · en: en:, tel: (ఈ ముద్రణలో ఇవి ...) and hi: (इस मुद्रण में ये ...) all refer to 'this printing'. Sourcing talk in a reader field. — Fix: Remove the clause about the printing from en:, tel: and hi:.
- `devi/durga/37_durga_ashtottarashatanama_stotram.txt` · verse 20 ¦ section: Phalaśruti · tel: tel: and hi: (गीता प्रेस ने इसे ... छापा है) end with a sentence about the metre that names the press and how it prints the verse. en: has no such sentence, so the three meanings also differ. — Fix: Remove the last sentence (from 'ఈ స్తోత్రంలో దీర్ఘవృత్తంలో ...' / 'इस स्तोत्र में दीर्घ छन्द ...') from tel: and hi:.
- `devi/durga/37_durga_ashtottarashatanama_stotram.txt` · verse none ¦ section: Samāptivākyam · tel: tel: and hi: (गीता प्रेस के मुद्रण में यह पंक्ति ...) of the colophon add a remark on where the stotra comes from and on the daṇḍa in the Gītā Press print. en: gives only the meaning. Sourcing in a reader field. — Fix: Keep only the first sentence of tel: and hi: (the meaning of the colophon).
- `devi/durga/38_saptashati_pathavidhi.txt` · verse none ¦ section: Pāṭhavidhiḥ · en: The en:, tel: and hi: of this instruction end with a bracketed note on how the four mantras are printed (in single quotes, unnumbered) and why they were kept in one unit. This is editorial apparatus in a reader field. — Fix: Remove the last two sentences of the bracket in en:, tel: and hi: (from 'The four mantras quoted here are printed ...').
- `devi/durga/38_saptashati_pathavidhi.txt` · verse none ¦ section: Caṇḍikāśāpavimocanam · en: en: says 'it is printed unnumbered'; tel: (ముద్రణలో దీనికి సంఖ్య లేదు) and hi: (मुद्रण में यह बिना संख्या के छपा है) say the same. Talk about the print in a reader field. — Fix: Drop the clause about the print from all three meanings.
- `devi/durga/38_saptashati_pathavidhi.txt` · verse 1 ¦ section: Caṇḍikāśāpavimocanam · en: en:, tel: and hi: each close with a sentence about how the volume prints the bracketed (ह्रीं). Sourcing talk in a reader field.
- `devi/durga/38_saptashati_pathavidhi.txt` · verse 11 ¦ section: Caṇḍikāśāpavimocanam · en: A corpus file name is printed inside the meaning, in en:, tel: and hi: alike. — Fix: End the meaning at 'the eleventh chapter's Nārāyaṇī Stuti.' in all three fields.
- `devi/durga/38_saptashati_pathavidhi.txt` · verse 13 ¦ section: Caṇḍikāśāpavimocanam · tel: tel: and hi: tell the reciter that the print has the misprint ब्रहवसिष्ठ for ब्रह्मवसिष्ठ and that it was kept; en: says nothing of it. This is print talk in a reader field, and the three meanings differ. The deva keeps the misprint by a decision recorded in the header, so the reciter is given a non-word in the mantra.
- `devi/durga/38_saptashati_pathavidhi.txt` · verse 16 ¦ section: Caṇḍikāśāpavimocanam · en: The meaning speaks of 'the volume' and prints a corpus file name. tel: (ఈ ముద్రణ ... 05_devi_kavacam.txt) and hi: (इस पुस्तक द्वारा ... 05_devi_kavacam.txt) do the same. — Fix: This names the Devī Kavaca, the first of the aṅgas. (Same cut in tel: and hi:.)
- `devi/durga/38_saptashati_pathavidhi.txt` · header · header: Title is 'Saptaśatī Pāṭhavidhiḥ' and Telugu is 'సప్తశతీ పాఠవిధిః', but the Devanāgarī name is only पाठविधिः. The three names do not agree. — Fix: Devanāgarī: सप्तशती पाठविधिः
- `devi/durga/38_saptashati_pathavidhi.txt` · header · header: The Sections field, which the reader sees, refers to 'the printed footnotes' and gives page numbers of the print. — Fix: Footnotes — notes to the instruction
- `devi/durga/38_saptashati_pathavidhi.txt` · header · header: The three section names in the Sections field are written in Telugu script (పాఠవిధిః, చండికాశాపవిమోచనమ్, పాదటిప్పణ్యః) inside an English header, while the unit labels are roman (Pāṭhavidhiḥ, Caṇḍikāśāpavimocanam). A reader of English or Hindi cannot read them, and they do not match the labels as written. — Fix: Write the names as the unit labels have them: Pāṭhavidhiḥ, Caṇḍikāśāpavimocanam, and the footnote section's label.
- `devi/gayatri/03_gayatryashtakam.txt` · verse 9 ¦ section: Phalaśruti · en: purandara-samāḥ is nominative plural and describes the brāhmaṇas: they become equal to Indra and like the sun. en attaches it to the sins and invents "Indra's peak"; tel and hi leave the phrase out altogether. — Fix: cut away entirely those sins that are like mountains ... and, becoming equal to Indra and radiant like the sun, attain the supreme goal (add the phrase in tel and hi)
- `devi/goda/03_goda_chathusloki.txt` · verse 2 ¦ section: Catuḥślokī · en: ज्ञातारः is the plural of jñātṛ, 'knower'. The line says: the wise are your children, raised on the sweet milk of your words. 'Kinsmen' would be ज्ञातयः. All three meanings have kinsmen (tel బంధువులు, hi बंधुजन). — Fix: if the wise are your children, nourished by the sweet milk of your words (tel జ్ఞానులు, hi ज्ञानीजन)
- `devi/goda/03_goda_chathusloki.txt` · verse 2 ¦ section: Catuḥślokī · tel: The Sanskrit says 'if' (चेत्, यदि): since her mother, father, brother and Beloved are so great, how could she be ordinary? The Telugu says 'even though' (అయినా), and the Hindi 'ही सही', which turn the argument round, as if these relations were a reason to think her ordinary. The English has 'if'. — Fix: నీ తల్లి తులసి అయితే, నీ తండ్రి మహానుభావుడైన శ్రీవిష్ణుచిత్తుడు అయితే ... (hi: यदि तुम्हारी माता तुलसी हैं, पिता महान् श्रीविष्णुचित्त हैं ...)
- `devi/goda/03_goda_chathusloki.txt` · verse 6 ¦ section: Maṅgalam · en: The verse has three datives side by side with no 'and' (च): -पाणये, तनूजायै, गोदायै. They describe one person, Godā, who has tied the kaṅkaṇa on her hand to protect the helpless. The meanings in all three languages make two recipients, the Lord 'and' Godā. Verse 5 is treated the same way ('to him who delights ... and to Godā'). — Fix: Eternal auspiciousness to Godā, daughter of Viṣṇucitta, whose hand bears the vow-thread tied on for the protection of the helpless such as I am (and the same in tel and hi; verse 5 after its text is restored)
- `devi/kalika/05_kali_stuti_brahma_krutam.txt` · verse 8 · en: द्विजेन्द्र, 'lord of the twice-born', is a common name of the Moon. द्विजेन्द्र-मौलि is the one who wears the moon on his head, Śiva, and भाविनी is his lady. The epithet says she is the beloved of the moon-crested Śiva; the next pāda also speaks of Śiva. The three meanings instead make her an ornament on the heads of brahmins. — Fix: the beloved of Śiva, who wears the moon on his head
- `devi/kalika/07_kalika_kavacham_vairinashakam.txt` · verse 16 ¦ section: Kavaca proper · en: The Sanskrit says only मम द्विषः, 'my enemies'. This gloss, added in en, tel and hi, says they are the six inner enemies. No other verse of the file has it, and the rest of the text speaks of outward enemies: verse 18 asks that they be killed, verse 23 has their figures drawn on the ground, and verse 24 sends the enemy to the abode of Yama. The gloss tells the reader something this text does not say.
- `devi/kalika/14_kali_tandava_stotram.txt` · verse 8 · tel: The Telugu meaning ends with an editor's note in brackets: the first pāda is doubtful in the printed text and has been translated as it stands. The Hindi meaning ends with the same note (इस श्लोक का प्रथम पाद मुद्रित पाठ में संदिग्ध है …). This is sourcing talk shown to the reader, in two fields. The English does not have it, and the Recension note already records the doubt. — Fix: Remove the bracketed note from tel and from hi
- `devi/lakshmi/13_padmavati_stotram.txt` · header · header: The Verse count field, which the reader sees, talks about the sources. It also calls the text "one continuous unit" although it is set out as ten units. — Fix: Verse count: 10 verses.
- `devi/lakshmi/13_padmavati_stotram.txt` · verse 10 ¦ section: Stotram · en: Editorial remark about the source's spelling inside the English meaning. tel and hi do not carry it, and the Recension note already records the point. — Fix: End en at "who is sung of in the hymns of the Veda."
- `devi/lakshmi/29_lakshmyashtaka_stotram.txt` · header · header: The Verse count field, which the reader sees, talks about the editions compared ("in both editions", "is printed ... in either edition"). It also promises "an unnumbered prose colophon" that is not present as text anywhere in the units. — Fix: Verse count: 8 verses.
- `devi/lakshmi/29_lakshmyashtaka_stotram.txt` · verse 4 ¦ section: Stotram · en: Editorial remark about the editions inside en (repeated in tel and hi). The remark is also untrue: the verse scans as a regular Mālabhāriṇī (aupacchandasika), pādas of 11/12/11/12 syllables, uu-uu-u-u-- and uu--uu-u-u--, so it is not irregular. — Fix: Remove the second sentence from en, tel and hi; the meaning ends at "salutations to you."
- `devi/lakshmi/29_lakshmyashtaka_stotram.txt` · verse 6 ¦ section: Stotram · en: Editorial note about the printed source and the translator's choice inside the meaning; the same sentence is in tel and hi. This belongs in the Recension note, which already records it. — Fix: Remove the last sentence from en, tel and hi.
- `devi/lakshmi/29_lakshmyashtaka_stotram.txt` · verse 7 ¦ section: Stotram · en: Sourcing talk inside the meaning ("Both editions print"), repeated in tel and hi. The Recension note already records the mūrtha/mūrdha point. — Fix: Remove the last sentence from en, tel and hi.
- `devi/lakshmi/29_lakshmyashtaka_stotram.txt` · verse 7 ¦ section: Stotram · en: ahetumīmāṁsya cannot be a separate feminine vocative (that would be -mīmāṁsye); it is the first part of the compound ahetumīmāṁsya-mahānubhāve, "whose great majesty is not to be examined by reasoning". en, tel and hi all split it into two epithets and turn the sense to "to be inquired into without a reason".
- `devi/lakshmi/29_lakshmyashtaka_stotram.txt` · verse 8 ¦ section: Stotram · en: en, tel and hi translate a closing colophon that is not in the deva or iast of this unit, and then add a sentence of commentary on Pāñcarātra doctrine. The meaning says more than the text printed above it.
- `devi/lalita/11_tripurasundari_pancaratna_stotram.txt` · header · header: The Author field, which the reader sees, speaks of 'either source consulted' and then gives a paragraph of comment on the closing verse. Only the attribution belongs here. — Fix: Author: Traditional; no composer is named.
- `devi/lalita/11_tripurasundari_pancaratna_stotram.txt` · header · header: The Verse count field, which the reader sees, speaks of 'both sources', 'Both independent sources' and 'the corpus's numbering rule'. The count itself is right: six verses and one closing colophon line, seven units. — Fix: Verse count: 6 (five verses of praise and one closing verse of offering)
- `devi/lalita/11_tripurasundari_pancaratna_stotram.txt` · verse 4 ¦ section: స్తోత్రం · en: The meaning stops to tell the reader that a word is of uncertain sense and is 'reproduced as printed'. tel: ('మూలంలో ఉన్నట్లుగానే ఇక్కడ ఉంచబడింది') and hi: ('मूल में जैसा है वैसा ही यहाँ रखा गया है') say the same. The Recension note already records this. The result is that the meaning quotes mṛgarājapatrām and does not translate it.
- `devi/lalita/11_tripurasundari_pancaratna_stotram.txt` · verse none ¦ section: Colophon · header: The Sections header names the last section 'పుష్పిక — Puṣpikā'. The unit is labelled 'Colophon', a name that is not in Sections. The other six units are labelled with the Telugu half of the section name (స్తోత్రం, సమర్పణ శ్లోకః), where the other files of this slice label units with the Latin half. — Fix: Label the last unit 'Puṣpikā', and use one form of the section names in the unit lines.
- `devi/lalita/11_tripurasundari_pancaratna_stotram.txt` · header · header: The text does not say her waist is dark as a bee. In verse 3 it is the line of hair (roma-rāji) that surpasses a row of bees, and the waist is said only to bend under the weight of the breasts (sunamra-madhyāṁ). — Fix: her full breasts, the line of hair that surpasses a row of bees, and her waist bent by their weight
- `devi/lalita/29_rajarajeshvari_stavah.txt` · verse 11 ¦ section: Stavaḥ · en: The meaning tells the reciter that a word of the verse is 'printed' wrongly and is 'very likely a corruption'. This is text-critical talk about the source, and it belongs in the Recension note, which already records it. The tel: ('ముద్రితమైన "వాయ" అను పదము ... పాఠదోషమని') and hi: ('मुद्रित "वाय" शब्द ... पाठ-दोष') fields carry the same sentence.
- `devi/main/23_bhramaramba_ashtakam.txt` · header · header: The count field, which the reciter sees, carries an editor's remark about reproducing a mismatch and not correcting it. The count field should state the count and what the units are; the explanation belongs in the Recension note. — Fix: Verse count: 9
- `devi/main/24_jvalamukhi_stotram_1.txt` · verse 14 · iast: The iast has a space inside two words on this line: 'ghar mabhānu' for gharmabhānu, and 'amaraj yeṣṭhatām' for amarajyeṣṭhatām. The deva prints both words whole. The line also runs two pādas and several words together with no break. — Fix: stavair-ātmabhūr / udyad-bhāsvara-gharmabhānu-sadṛśīṁ prāpto'mara-jyeṣṭhatām ¦
- `devi/main/24_jvalamukhi_stotram_1.txt` · verse 13 · en: कमलिनी-कान्त is 'the beloved of the lotus plant', that is the Sun, not Viṣṇu. The text says: Viṣṇu is greatly troubled, and even the Sun feels fear. In the last line the verb क्रन्दति is singular and its one subject is the god Saṅkrandana (Indra), whose cheeks are yellow as saffron. The meanings in all three languages give the fear to Viṣṇu and then make 'the sun-god and Indra' cry out. — Fix: Viṣṇu is greatly troubled, and even the Sun feels fear ... then the god Indra (Saṅkrandana), his cheeks yellow as saffron, cries out (and the same in tel and hi)
- `devi/main/24_jvalamukhi_stotram_1.txt` · verse 16 · en: The meanings in all three languages begin 'that Śiva who' and make Śiva the doer of all three acts. The Sanskrit has no word for Śiva as the doer; the relative यत् answers तत् ... विचित्रम् ... भवत्याः, 'that wonder is yours'. As translated, Śiva takes Śambhu's own head into his own mouth, which cannot be meant.
- `devi/main/24_jvalamukhi_stotram_1.txt` · verse 12 · en: The text lists four things in her hands: पाश, अम्भोज, वर, अभय (noose, lotus, boon, fearlessness). All three meanings leave out the lotus. सद्धेतयः ('good weapons') describes these four; tel and hi count it as a further item, 'and true weapons'. — Fix: in whose lotus-hands the noose, the lotus, the boon-gesture and the gesture of fearlessness are the good weapons (and the same in tel and hi)
- `devi/main/24_jvalamukhi_stotram_1.txt` · verse 6 · en: भक्षय-द्वयम् is 'the word bhakṣaya twice', that is the words 'devour, devour' in the mantra, just as verse 5 quotes the words मम सर्वशत्रून्. The meanings call it a pair of seed-syllables (tel భక్షణ బీజాక్షర ద్వయాన్ని, hi दो भक्षण-बीजों), which it is not. — Fix: if a sādhaka devotedly repeats in his mind the word bhakṣaya ('devour') twice
- `devi/main/24_jvalamukhi_stotram_1.txt` · verse 18 ¦ section: Phalaśruti · hi: In the Sanskrit कल्पवृक्षं is accusative and describes the hymn (स्तवम् इमं): the hymn is a wish-granting tree on earth. The Telugu says this. The Hindi says the reciter himself becomes like the tree. The English sentence has lost its subject ('for him, on earth, becomes like'). — Fix: hi: यह स्तव इष्ट देने के समय भूमि पर कल्पवृक्ष के समान है; en: this hymn, which is like a wish-fulfilling tree on earth when it grants desires
- `devi/main/24_jvalamukhi_stotram_1.txt` · verse 7 · en: The meanings give the worshipper eight lotus-hands. अष्ट more naturally counts the siddhis (the eight siddhis), which come within his hands. The deva hyphenates अष्ट-हस्त-कमलेषु as one compound, which supports the odd reading.
- `devi/main/24_jvalamukhi_stotram_1.txt` · verse 2 · deva: गद्यः (masculine nominative of a neuter word) and पद्यमयीं (accusative) do not agree with the nominatives भारती and निरर्गलतरा that they describe, and तिष्ठति takes no object. The meanings translate a nominative ('in both prose and verse'). An anusvāra or visarga may be wrong.
- `devi/main/24_jvalamukhi_stotram_1.txt` · header · header: The salutation verses are 9 to 11 and the description of her form is verse 12, in the middle of the hymn. The hymn closes with verses 13 to 17 and a phalaśruti in verse 18. The first sentence of the Blurb is also very long and full of technical terms, which does not suit the reader. — Fix: Verses 9 to 12 salute her directly and describe her radiant form. The last verse tells the fruit of reciting the hymn.
- `devi/main/30_mukambika_stotram.txt` · header · header: The Blurb says the 'nānā' verse stacks eight epithets meaning 'of many forms'. Verse 8 has seven compounds beginning with nānā-, and only the last (nānā-rūpa-dharāṁ) means 'of many forms'; the others mean many colours, many flowers, many people and so on. — Fix: The 'nānā' verse opens seven epithets in a row with the word nānā, 'many'.
- `devi/main/30_mukambika_stotram.txt` · verse 4 ¦ section: Stotram · iast: The deva reads सन्ध्यारागसमाऽननां (samā + avagraha + nanāṁ). The iast reads sandhyārāgasamā'ananāṁ, with an extra 'a' after the apostrophe. This adds a syllable that the deva and the metre do not have. — Fix: sandhyārāgasamā'nanāṁ
- `devi/main/30_mukambika_stotram.txt` · verse 4 ¦ section: Stotram · deva: कम्पि stands alone between spaces and is not a clear word here. The three meanings do not agree on it: en renders it as hands that 'move with grace', while tel and hi leave it out altogether. Verse 6 has कम्बु (conch) and verses 2 and 11 list the conch among what she holds, so कम्बु may be intended.
- `devi/main/30_mukambika_stotram.txt` · verse 4 ¦ section: Stotram · tel: The Sanskrit names the ketakī flower (सुकेतकी-दल), and en and hi both say ketakī. The Telugu says మొల్లపూలు, which is a jasmine, a different flower. The Telugu name for ketakī is మొగలి. — Fix: అప్పుడే వికసించిన మొగలిపూల రేకులతో
- `devi/main/30_mukambika_stotram.txt` · verse 9 ¦ section: Stotram · en: The text reads लोकावली-नाशिनीं, 'who destroys the multitude of worlds'. All three meanings say she destroys the world's miseries (tel లోకదుఃఖములను, hi संसार के दुःखों का). No word for misery is in the text. Either the meanings are softened or the text should read another word.
- `devi/main/30_mukambika_stotram.txt` · verse 10 ¦ section: Stotram · en: The English sentence does not make sense as written ('seated a little within a golden bodice'), and it is interrupted by a note on the text ('the closing phrase ... is textually dense and can also be read as') before ending '— in her radiant presence'. The tel and hi carry the same note and call the phrase the last pāda, though it is only the first word of that pāda. The Recension note records the choice to flag the phrase, but the reciter is shown a text-critical remark inside the meaning.
- `devi/main/30_mukambika_stotram.txt` · verse 12 ¦ section: Stotram · deva: The pāda has the right number of syllables (19) but its last seven (रप्सरोभिश्च सेव्यां: long, short, long, long, short, long, long) do not follow the śārdūlavikrīḍita close (long, long, short, long, long, short, long) that every other pāda keeps. This may be the source's own fault or a changed word.
- `devi/meenakshi/06_meenakshyashtakam.txt` · verse 2 · en: The meaning tells the reciter that a word is flagged as uncertain in the source transliteration. The tel and hi carry the same remark in brackets. This is talk about the source and belongs in the Recension note, where it is already recorded. — Fix: Remove the bracketed remark from en, tel and hi.
- `devi/meenakshi/06_meenakshyashtakam.txt` · header · header: The Recension note says the source does name a composer: 'Rajapujitha Sri Kulandayananda Swamigal' in its header, with the other reading 'Bālānanda' in the verse colophon. The Author field says no composer is named.
- `devi/meenakshi/06_meenakshyashtakam.txt` · verse 4 · en: The text has षोडाधार, not षोडशाधार. Every epithet in this line begins with 'six' (षट्चक्र, षडानन, षड्बीज, षडक्षरि), and षोडा here is most likely षोढा, 'sixfold'. All three meanings say sixteen (tel షోడశాధార, hi षोडश आधारों), and the Blurb also speaks of 'the sixteen ādhāras'.
- `devi/meenakshi/06_meenakshyashtakam.txt` · verse 3 · deva: This pāda has 20 syllables. Every other pāda in the hymn has the 19 of śārdūlavikrīḍita. करुणालये is one syllable longer than the metre allows at this place.
- `devi/meenakshi/07_meenakshi_shodashopachara_stuti.txt` · header · header: The word gṛhāṇa is used in only six of the fifteen offering verses (4, 8, 12, 14, 15, 16). The others say pratigṛhyatām (6, 7, 9, 13), gṛhyatām (17), snānaṁ kuruṣva (10), a word for 'put on' (11) or arpayāmi (18). — Fix: At each step it addresses her directly and asks her to accept the offering, with words such as gṛhāṇa and pratigṛhyatām.
- `devi/meenakshi/07_meenakshi_shodashopachara_stuti.txt` · header · header: The Blurb, which the reciter sees, speaks of 'what survives in this transcription'. This is talk about the source and its state, which belongs in the editorial fields. — Fix: The text covers roughly the first half of the traditional sixteen services.
- `devi/nadi/01_yamunashtakam.txt` · verse 2 · deva: The line is printed with no word break, and the meanings take it as 'very skilled in spreading the cooling breeze'. This is odd praise beside a first line about removing impurity. I remember this line as speaking of sins (पातक) and of deceiving them, with प and व placed differently, but I cannot show it from the file.
- `devi/nadi/01_yamunashtakam.txt` · verse 5 · deva: सैकतान्तरातितं ends in a neuter or accusative form among feminine nominatives, and ातितं does not give a word (अतीत has a long vowel, which the metre forbids here). The meaning 'where her waves cross over the sandbanks' is built on it. The reading is doubtful.
- `devi/nadi/01_yamunashtakam.txt` · verse 6 · deva: भेदिना is an instrumental ('by the splitter') and does not join with अतिकोविदा. The meanings say 'very skilled at parting the seven seas', which needs the action noun भेदन (भेदनातिकोविदा). The iast has the same bhedinā.
- `devi/nadi/01_yamunashtakam.txt` · verse 5 · en: सदासिता can be divided sadā + sitā (always white) or sadā + asitā (always dark). The Yamunā is the dark river, and verse 1 of this hymn says her stream is dark as Kṛṣṇa's body. All three meanings say she is always white (tel తెల్లగా, hi श्वेत). — Fix: Who is ever dark ... (and the same in tel and hi)
- `devi/nadi/01_yamunashtakam.txt` · verse 7 · en: चम्पकालि is 'a row (āli) of campaka flowers': she wears as a garland the campaka flowers that fall from the ends of Rādhikā's loosened hair. The bees (ali) belong to the first line. All three meanings put bees here as well (tel తుమ్మెదల, hi भ्रमर-पंक्ति). — Fix: who wears as a garland the row of campaka flowers fallen from Rādhikā's loosened tresses
- `devi/nadi/01_yamunashtakam.txt` · verse 1 · tel: त्रिविष्टप is heaven, the world of the gods. The Telugu and the Hindi (तीनों लोकों को) say 'the three worlds', which then clashes with the next phrase, where she removes the sorrow of the three worlds. The English has 'heaven'. — Fix: స్వర్గాన్నే గడ్డిపరకగా భావించునది (hi: स्वर्ग को भी तृण के समान गिनने वाली)
- `devi/nadi/04_sri_godavari_ashtakam.txt` · verse 9 ¦ section: closing verse · deva: Units 8 and 9 are the two halves of one sragdharā verse. A sragdharā verse has four pādas of 21 syllables; unit 8 holds two (गोदा ... वन्द्या, पारावार ... विश्ववित्ता) and unit 9 holds the other two (पापाद्या ... पघ्नी, वन्दे ... वन्द्याम्). So the hymn has eight verses, as the name aṣṭakam says, and unit 9 is not a separate closing verse. Unit 8's lines are also broken after the tenth syllable, not at the pauses of the metre. — Fix: Join units 8 and 9 as verse 8, four pādas; set the count to 8 and drop the 'closing verse' label.
- `devi/nadi/04_sri_godavari_ashtakam.txt` · header · header: The count field says there are 8 verses and a closing colophon-verse that identifies Śiva and Gaṅgā. Unit 9 is neither a colophon nor about Śiva or Gaṅgā; it is a salutation ('I salute her, of divine form'), and by its metre it is the second half of verse 8. — Fix: Verse count: 8
- `devi/nadi/04_sri_godavari_ashtakam.txt` · header · header: No verse in the file is in śārdūlavikrīḍita (19 syllables to a pāda). Verses 1, 6 and 7 are anuṣṭubh, 2 and 3 have 11 syllables to a pāda (upajāti), 4 and 5 are gīti, and 8 with 9 is sragdharā. — Fix: It changes metre several times, moving from anuṣṭubh to upajāti to short gīti couplets and ending in sragdharā.
- `devi/nadi/04_sri_godavari_ashtakam.txt` · header · header: Verse 1 calls her the daughter of Sahya (पुत्री सह्यस्य), not the sister of the Sahyādri range; the file's own meanings say 'daughter of the Sahyādri mountain'. — Fix: It calls her the sister of the river Kṛṣṇaveṇī and the daughter of the Sahyādri mountain.
- `devi/nadi/04_sri_godavari_ashtakam.txt` · verse 7 · en: The text is गोदार्तिहा, that is Godā + ārtihā: 'Godā, who removes affliction'. Godā is the river's name in this hymn (verse 8 opens with गोदा). 'Affliction of cattle' would need go + ārti and leaves the syllable दा unexplained. tel (గోవుల ఆర్తిని) and hi (गायों की पीड़ा) have the same reading. — Fix: May Godā, who always removes affliction, who is the Gaṅgā ... protect us (and the same in tel and hi)
- `devi/nadi/04_sri_godavari_ashtakam.txt` · verse 9 ¦ section: closing verse · en: The text is पापाद् या पाति अपापा: 'she who, herself sinless, protects from sin'. अपापा is nominative feminine and describes the river; it is not the object. The meanings in all three languages say she protects the sinless and take पापाद्या as 'first refuge from sin', which the grammar does not give. — Fix: She who is sinless and protects from sin; who grants steadfastness, wisdom and the path (and the same in tel and hi)
- `devi/nadi/04_sri_godavari_ashtakam.txt` · verse 4 · en: नरीनर्ति is the intensive of nṛt, 'dances again and again'. It has no word for mankind in it, yet all three meanings add 'before mankind' (మానవుల ముందు, मनुष्यों के समक्ष). The first half of the line, समवर्तिविहायद्रोधासी, is printed as one unbroken string in deva and iast, and the meaning given for it is a guess.
- `devi/nadi/04_sri_godavari_ashtakam.txt` · verse 6 · en: The last pāda पावनी नोद्यताशिनी is not divided, and the meaning given says the river does not accept offerings made in haste. This is a strange thing to say in praise and rests on one possible splitting (na + udyata + āśinī). पावनी नो can equally be 'purifier of us' (naḥ). The reciter may be told something the verse does not say.
- `devi/nadi/04_sri_godavari_ashtakam.txt` · verse 1 · en: The first line is one compound ending in धुनीस्वसा, 'sister of the rivers'. वासुदेवमहेशात्म describes those rivers: Kṛṣṇā and Veṇī, whose nature is Vāsudeva and Maheśa. The meanings make her the sister of Vāsudeva and of 'Maheśa's own self', which is not clear English and is probably not what the compound says. The Blurb repeats it.
- `devi/pratyangira/05_pratyangira_apannivarana_stutih.txt` · header · header: The Blurb says every line opens with 'pratyaṅgire'. Only the first line of each verse does; the second line of each of the eight verses opens with another word. — Fix: in which every verse opens with the vocative
- `devi/pratyangira/11_tara_pratyangira_kavacam.txt` · header · header: The Author field says the text is framed as spoken by Īśvara. The text in this file has no speaker line; verse 1 begins directly with the eight śaktis. The file's own Source field says the base text lacks 'īśvara uvāca' and only the other witness has it. The Author field states something the reader's text does not show.
- `devi/pratyangira/11_tara_pratyangira_kavacam.txt` · verse 15 ¦ section: Phalaśruti · deva: The colophon spells the name उग्रतरा with a short a. The mantra in verse 14 has उग्रतारायै and the Blurb has Ugratārā. The Author field and the three meanings of this verse follow the colophon and write Ugratarā. The name is spelled two ways in one file.
- `devi/pratyangira/11_tara_pratyangira_kavacam.txt` · verse 15 ¦ section: Phalaśruti · en: The English meaning ends with an editor's note in brackets about how the word is transmitted in 'both recensions'. The Telugu and Hindi meanings end with the same note. This is apparatus shown to the reader, in three fields. The Source field already records it. — Fix: Remove the bracketed note from en, tel and hi
- `devi/saraswati/03_sharada_pancharatna_stotram.txt` · header · header: The Blurb's statement is not borne out. Only verse 4 begins every line on one sound (kā-, kā-, kā-, ka-). Verse 1 begins śrī-, śṛ-, pī-, rā- and verse 3 begins ī-, dai-, saṁ-, va-. Verses 2 and 5 rhyme on the second syllable (-dā/-dyā, -tyā), not on the opening syllables the Blurb lists. — Fix: Remove the clause, or say only that verses 2, 4 and 5 keep a rhyme at the head of each line.
- `devi/saraswati/03_sharada_pancharatna_stotram.txt` · header · header: Verse 1 does not say this. racite describes pīṭhe: the seat was made by Śaṅkara, as the file's own en says. The hymn speaks of Śaṅkara in the third person and verse 2 names Vidyātīrtha, a later teacher of the Śṛṅgeri seat, so the text itself tells against Ādi Śaṅkarācārya as its author.
- `devi/saraswati/03_sharada_pancharatna_stotram.txt` · verse 2 · en: vidyātīrtha-gurūttamaiḥ is translated as a common noun ("fords of knowledge"; hi: ज्ञान के उन तीर्थों). In a hymn to the Śṛṅgeri seat Vidyātīrtha is the name of its teacher, and tel keeps it as a name (విద్యాతీర్థులైన). The name is lost in en and hi.
- `devi/saraswati/17_vasara_saraswati_stotram.txt` · verse 5 ¦ section: Nirguṇa · deva: The hyphen is a line-break mark carried over from the source, not a word break. It cuts abhāvyām before its final m and joins that m to the next word (abhāvyā-mabhedyām). iast has the same hyphen, and unlike line 3 of the same verse it marks no other word boundary in this line. — Fix: Remove the hyphen: ...मनाद्यामभाव्यामभेद्या... and in iast anantām-agamyām-anādyām-abhāvyām-abhedyām-adāhyām-alepyām-arūpām
- `devi/saraswati/17_vasara_saraswati_stotram.txt` · verse 6 ¦ section: Nirguṇa · deva: Same fault as verse 5: the hyphen is the source's line-break mark and falls inside akhaṇḍām, separating the stem from its final m (akhaṇḍā-mabhinnātmikām). iast repeats it. — Fix: Remove the hyphen: ...मनाम्नीमखण्डामभिन्नात्मिका... and in iast manovāgatītām-anāmnīm-akhaṇḍām-abhinnātmikām-advayāṁ
- `devi/syamala/15_syamala_panchashatsvara_varnamalika_stotram.txt` · verse 2 ¦ section: Through the six cakras · en: The meaning speaks of 'the source' and of what is 'printed', and says that a different reading from the deva line has been translated. tel: ('మూలమునందలి ... ఆ పాఠమునే అనువదించితిమి') and hi: ('स्रोत का ... जैसा छपा है') say the same. Text-critical remarks of this kind also stand in the meanings of verse 3 ('the rendering above is provisional'), verse 7 ('resists identification') and verse 8 ('The verse is the most damaged in the hymn and its case-endings do not agree'). The Recension note already records all four. — Fix: Remove the text-critical sentences from en, tel and hi in verses 2, 3, 7 and 8; keep them in the Recension note only.
- `devi/syamala/15_syamala_panchashatsvara_varnamalika_stotram.txt` · header · header: The Blurb says every verse closes on the refrain. Verses 1 to 8 do. Verse 9, the phalaśruti, closes on 'sidhyanti mokṣaṁ tathā' and does not carry the refrain. — Fix: Verses 1 to 8 each close on the same line: ...
- `devi/varahi/12_varahi_svarupa_dhyana_slokah.txt` · header · header: The Author field, which the reader sees, runs to five lines of editorial talk: 'in any recension consulted', 'file 11 in this folder', how the text is transmitted. Only the attribution belongs here. — Fix: Author: Traditional; no composer is named.
- `devi/varahi/12_varahi_svarupa_dhyana_slokah.txt` · header · header: The Verse count field, which the reader sees, speaks of how 'the source' numbers the verses and of 'the fetched recension'. The count itself, 12, matches the 12 units. — Fix: Verse count: 12
- `devi/varahi/12_varahi_svarupa_dhyana_slokah.txt` · verse 9 ¦ section: Kirāta Vārāhī · en: The English meaning ends with a cross-reference to another file of the corpus. It is an editor's note, not part of the meaning, and tel: and hi: do not have it. — Fix: Remove the last sentence of en: and keep the cross-reference in the Recension note.
- `ganesha/06_ekadanta_stotram.txt` · verse 3 · deva: A hyphen left from the source's line break cuts a word from its own last consonant, and two quarters run on one line. Here भूतम् अमायिनम् is printed भूत-ममायिनं, which reads as 'mama'. The same fault is in deva and iast at verse 4 (गणेश-मभेद), verse 8 (त्रिसंस्था-स्तमेकदन्तं), verse 12 (य-त्तमेकदन्तं), verse 15 twice (स्वभावा-त्तदन्तरे, एक-स्तमेकदन्तं), verse 16 (कार्या-त्तमेकदन्तं), verse 18 (समुद्र-स्तमेकदन्तं) and verse 21 (वायु-र्यदाज्ञया): nine hyphens in eight verses. Several split a conjunct.
- `ganesha/06_ekadanta_stotram.txt` · verse 18 · iast: deva has यदाज्ञयाऽऽपः (one long ā, marked by a double avagraha). The iast writes ā'ā, two vowels, which adds a syllable and breaks the eleven-syllable quarter. Verse 2 writes the same sandhi with one vowel (prapūjyā'dau). — Fix: yad-ājñayā''paḥ pravahanti nadyaḥ ¦
- `ganesha/06_ekadanta_stotram.txt` · verse 1 · tel: The Telugu leaves out the speaker line. गृत्समद उवाच is not translated in verse 1 or verse 24, and देवर्षय ऊचुः is not translated in verse 3. en and hi give all three ('Gṛtsamada said:', 'The gods and sages said:'). Only verse 26 has its speaker line in Telugu. — Fix: begin verse 1 and verse 24 tel with 'గృత్సమదుడు పలికెను:' and verse 3 tel with 'దేవర్షులు పలికిరి:'
- `ganesha/06_ekadanta_stotram.txt` · verse 8 · en: en says he 'is upheld by' your existence; hi says the opposite, that he is its support (जो तुम्हारी अपनी सत्ता का ही आधार है). सत्ता-धर means the bearer of existence, which agrees with hi. Also एकदन्तं in this line is accusative, not an address. tel, for its part, leaves out भजन्तः: en and hi say the three states worship him, tel says he shines in the three states.
- `ganesha/06_ekadanta_stotram.txt` · verse 12 · tel: tel leaves out सुसिद्धि-रूपं ('in the form of accomplishment'), which en and hi have. It also joins 'by your grace' to the dividing, where the verse, en and hi join it to the remaining one (सदैकरूपं कृपया च ते).
- `ganesha/07_ganesha_pancharatnam.txt` · header · header: The Blurb names the wrong metre. Every quarter of verses 1–6 has 16 syllables in a steady short-long beat (mu-dā ka-rāt-ta-mo-da-kaṁ ...), which is pañcacāmara. Śārdūlavikrīḍita has 19 syllables and a different pattern. The wording is also scholarly and hard for a plain reader.
- `ganesha/11_trailokyamohana_ganapati_kavacham.txt` · verse 3 ¦ section: dhyānam · deva: A hyphen left from the source's line break cuts रसात् from its ending (रसा-दाश्लिष्टं for रसादाश्लिष्टं), and the first two quarters run on one line. The iast has the same (rasā-dāśliṣṭaṁ). — Fix: remove the hyphen: रसादाश्लिष्टं / rasād-āśliṣṭaṁ
- `ganesha/11_trailokyamohana_ganapati_kavacham.txt` · verse 6 ¦ section: kavacam 3 · en: The kavacam gives the words of the mantra one by one to the parts of the body (oṁ, śrīṁ, hrīṁ, klīṁ, glauṁ gaṁ gaṇapataye, vara, varada, sarvajanaṁ me, vaśam, ānaya, svāhā), as the nyāsa in verse 2 also does (वर-वरद). So वरदं here is the mantra word 'varada', like 'vara' before it. en, tel (వరదముద్ర) and hi (वरदमुद्रा) all make it a hand gesture, which the verse does not say. — Fix: and may the word "varada" protect my hands (and the same in tel and hi)
- `ganesha/11_trailokyamohana_ganapati_kavacham.txt` · header · header: The dhyāna verse does not say six arms. It names eleven things he carries (citron, mace, bow, trident, discus, lotus, noose, blue lotus, ear of paddy, his own tusk, jewelled pot), and the en meaning lists twelve. Six arms cannot hold them. — Fix: a dhyāna verse describing the elephant-faced Lord, embraced by his consort
- `ganesha/11_trailokyamohana_ganapati_kavacham.txt` · verse 13 ¦ section: kavacam 10 (phalaśruti) · header: Every one of the 13 units carries its own section label (namaskāraḥ, the nyāsa, dhyānam, kavacam 1 to kavacam 10), but the header has no Sections field. The ten kavacam verses are each a separate 'section'. Verse 13 is labelled phalaśruti though it promises no fruit; it only names the kavacam. The label of verse 2 writes r̥ where the corpus writes ṛ.
- `ganesha/30_ganapati_ashtottarashatanama_stotram.txt` · header · header: The Sections field ends, on the line after this one, with a stray '13–14' and nothing else. It looks like the remains of a page reference for the nāmāvalī. The names block (108 rows) has no entry in Sections at all. — Fix: replace the stray line with an entry for the names, for example 'नामावली — Nāmāvalī, the hundred and eight names'
- `ganesha/30_ganapati_ashtottarashatanama_stotram.txt` · header · header: Sections is a reader-facing field and here it speaks of the print's verse numbering ('printed vv. 1–18') and of 'blocks'. That belongs in the Recension note, which already records it. — Fix: स्तोत्रम् — Stotram, the hundred and eight names in verse
- `ganesha/30_ganapati_ashtottarashatanama_stotram.txt` · header · header: The hymn does not end here: the thousand-headed Person is in verse 15, and two more verses of names and two closing verses follow. Also the Puruṣa Sūkta opens with these words (सहस्रशीर्षा पुरुषः सहस्राक्षः सहस्रपात्); it does not end with them.
- `ganesha/30_ganapati_ashtottarashatanama_stotram.txt` · header · header: The names do not end with laḍḍuka-priyaḥ (verse 16, name 102). Verse 17 gives six more names, and the last name is yājaka-priyaḥ (name 108).
- `ganesha/30_ganapati_ashtottarashatanama_stotram.txt` · verse 2 ¦ section: Stotram · tel: In all sixteen name verses (verses 2–17) and in all 108 name rows, tel and hi only repeat the Sanskrit name with a Telugu or Hindi ending. They give no meaning. en glosses every name. A Telugu or Hindi reader learns nothing from names such as కాంతికందలితాశ్రయుడు or गुहाब्धिस्थ.
- `hanuman/26_hanumat_kavacam_ananda_ramayane.txt` · verse 9 ¦ section: मन्त्राः · en: हनुमते का आज्ञा फुरे is the vernacular closing formula of a śābara mantra (फुरे is not Sanskrit, and the meanings themselves render it 'let it take effect'). In that formula का is the genitive particle, so the sense is 'may the command of Hanumān take effect', not a question. en, tel and hi all turn it into a question ('What is Hanumān's command?').
- `krishna/07_govardhanashtakam.txt` · verse 10 · hi: hi gives the composer's name as जनश्रीराम. The text has ज्ञानिरामस्य, and en and tel have Jñānirāma. The Hindi name is wrong. — Fix: ज्ञानी ज्ञानिराम की यह रचना सदा विजयी हो।
- `krishna/07_govardhanashtakam.txt` · header · header: The Blurb says the hill meditates 'upon its own divinity' in verse 5. Verse 5 says it sits in the svastika posture meditating 'Kṛṣṇa, Kṛṣṇa' (ध्यायन्तं कृष्ण कृष्णेति). It meditates on Kṛṣṇa. — Fix: seated in meditation on the name of Kṛṣṇa in verse 5
- `krishna/17_radha_krupa_katakshastotram.txt` · verse 1 · en: भानु here is the name of Rādhā's father, (Vṛṣa)bhānu, a chief of Vraja. It is not the sun. en, tel (వ్రజేంద్రుని సూర్యుని కుమార్తె) and hi (व्रजेन्द्र के सूर्य की पुत्री) all translate it as 'the sun', which gives no sense and names the wrong father. — Fix: en: 'daughter of Vṛṣabhānu, the chief of Vraja'. tel: వ్రజేంద్రుడైన వృషభానుని కుమార్తె. hi: व्रजेन्द्र वृषभानु की पुत्री.
- `krishna/17_radha_krupa_katakshastotram.txt` · verse 13 · en: भानु-नन्दिनी is 'the daughter of (Vṛṣa)bhānu'. en says 'the daughter of the sun', which is a title of Yamunā, not of Rādhā. tel and hi keep the name and are correct. — Fix: may the daughter of Vṛṣabhānu (Rādhā) ...
- `krishna/17_radha_krupa_katakshastotram.txt` · verse 19 · en: en, tel and hi each carry a colophon in brackets, labelled 'Colophon:' (కొలొఫోన్, कोलोफोन). The colophon is not printed in deva or iast, so the meanings contain text the reciter does not have, and an editorial label.
- `krishna/17_radha_krupa_katakshastotram.txt` · header · header: The Blurb says the colophon presents the hymn as spoken by Śiva to Pārvatī. The colophon given in the file says only 'in the Ūrdhvāmnāya'; it does not name Śiva or Pārvatī. The Author field also ends with '(per colophon)', which is a note on how the attribution was established. — Fix: Blurb: 'A hymn to Rādhā from the Ūrdhvāmnāya Tantra, traditionally held to be spoken by Śiva to Pārvatī.' Drop '(per colophon)' from Author.
- `krishna/30_gopala_shatanama_stotram.txt` · header · header: The Sections field ends with a stray line that reads only '78–79', directly after this line. These are page numbers left over from the source note, in a reader-facing field. The Sections list also has no entry for the 100-name list that follows the colophon. — Fix: Remove the '78–79' line; add a Sections entry for the nāmāvalī (100 names).
- `krishna/30_gopala_shatanama_stotram.txt` · header · header: The Author field argues how the attribution was established ('the colophon places it', 'no source text named', 'so the frame is consistent throughout') instead of stating it. Its verse numbers are the printed ones, not the unit labels a reader sees: 'Verse 16' is unit verse 18, and 'v. 14' is unit verse 16. — Fix: Author: Traditional; presented as spoken by Śiva to Pārvatī. Move the reasoning to the Recension note.
- `kubera/01_sri_kubera_stotram.txt` · header · header: Sourcing talk in the reader-facing Author field: it speaks of 'the printed source'. — Fix: Author: Traditional; no composer is named.
- `kubera/01_sri_kubera_stotram.txt` · header · header: The Blurb speaks of the source sites and of how thin Kubera's 'stotra corpus' is. That is sourcing and editorial talk in a reader field. — Fix: Remove the first two sentences of the Blurb; begin with what the hymn is.
- `misc_vedic/02_yama_ashtakam.txt` · verse 3 ¦ section: Stotram · tel: The Sanskrit says kāmānurūpaṁ, according to desire. The Telugu renders it as according to their karma, and the en: and hi: add 'and deeds' / 'और कर्मों' beside desire. Either the meanings add a word the text does not have, or they were written for the reading karmānurūpaṁ and the deva is wrong. I remember the reading karmānurūpaṁ in this verse, but that is memory only.
- `narasimha/08_ahobala_nrsimha_stotram.txt` · verse 6 · en: The deva and iast read dhāma (lustre, abode), but all three meanings translate "garland" (tel మాలవలె, hi माला-सी), which is dāma. As printed, the phrase means "lovely with the lustre of fresh dark tulasī leaves". Either the meanings are wrong or the text should read दाम; the file cannot settle which.
- `narasimha/08_ahobala_nrsimha_stotram.txt` · verse 6 · deva: dānava-māna-bhṛṅgaṁ, "a bee to the pride of the demons", gives no natural sense, and the meanings have to add a whole simile that is not in the text ("as a bee drains a flower"). The usual expression is māna-bhaṅga, "the breaking of pride", and bhṛṅgaṁ already ends verse 2 in the same position. The reading may be a slip for भङ्गं carried over from the source page.
- `narasimha/17_nrsimha_saptakam.txt` · verse 7 ¦ section: Stotram · en: In the deva, kañcana artham is the direct object of prakaṭīkaroṣi: "being fierce in face and gentle in body, you make a certain truth plain", and the yad-clause then states that truth. The en (and the tel నిన్ను నీవు ప్రకటించుకుంటావు, and the hi स्वयं को प्रकट करते हो) supply "yourself" as the object and turn artham into "for a purpose". No word for "yourself" stands in the verse.
- `narasimha/17_nrsimha_saptakam.txt` · verse 4 ¦ section: Stotram · deva: The last pāda scans 17 mātrās. In every other gaṇa-metre verse of this hymn (vv. 2, 3, 5, 6) the last pāda scans exactly 18, and the other three pādas of this verse are regular (12+18, 12). One mātrā seems to be missing here, or the source page itself is defective. The iast agrees with the deva, so the file cannot settle it.
- `navagraha/04_suryashtakam.txt` · header · header: The Blurb says all eight core verses end with the refrain taṁ sūryaṁ praṇamāmyaham. Verse 1 ends prabhākara namo'stu te; only verses 2 to 8 carry the refrain. — Fix: Verses 2 to 8 each end with the same refrain
- `navagraha/04_suryashtakam.txt` · verse 6 ¦ section: Stotram · deva: The variant धरं stands in square brackets after the closing double daṇḍa, so the reciter cannot tell which word it replaces (it replaces रथं, as the en note says). The corpus form is round brackets directly after the word. The iast line has the same stranded [dharaṁ]. The Source field records keeping it, but calls it a variant of the verse's final word, which is not right either.
- `navagraha/04_suryashtakam.txt` · verse 6 ¦ section: Stotram · en: Sourcing talk in a reader-facing meaning field: the en meaning ends with a note about what the printed source marks. — Fix: Remove the bracketed note from en; the variant belongs in the deva/iast bracket and the Recension note.
- `navagraha/04_suryashtakam.txt` · verse 6 ¦ section: Stotram · tel: The tel meaning ends with a note that 'the source' marks a variant for 'the last word', quoting it in Devanāgarī. This is sourcing talk in a reader field, and it also disagrees with en, which says the variant replaces the end of ekacakrarathaṁ, not the last word. The hi meaning carries the same note (मूल में अंतिम पद के लिए). — Fix: Remove the bracketed note from tel and hi.
- `pitr/02_ruci_pitr_stotram.txt` · header · header: The three section names in the Sections header do not match the labels on the units. Header: 'Namasye'ham, the forefathers as worshipped by each order of beings', 'Pitṝnnamasye, the forefathers where they dwell and what they receive, in upajāti', 'Pitṛgaṇāḥ, the four guardian classes and the thirty-one companies'. Unit labels: 'Namasyeham — the worshippers of the forefathers', 'Pitṛnnamasye — the forefathers and their offerings' (short ṛ, where the text has पितॄन्), 'Pitṛgaṇāḥ — the guardians and the thirty-one companies'. The verse ranges do agree.
- `pitr/05_brahmakrta_pitr_stotram.txt` · header · header: The Blurb speaks of 'this folder', which is the corpus's own filing and means nothing to the reciter. It also calls the one addressed 'a single living man', while the hymn is Brahmā's praise of his father Viṣṇu; the sentence is not a plain statement of what the text is.
- `puja/pauranika/smarta/29_bagalamukhi_shodashopachara_puja.txt` · unit 5 ¦ section: षोडशोपचार पूजा · vidhi: 'Have none' refers to nothing. In the Vedic form the sentence before it must have said that each service has a Vedic mantra; that sentence was removed when this form was made, and this one was left behind. As it stands the instruction cannot be understood. — Fix: The invocation.
- `puja/pauranika/smarta/38_lalita_shodashopachara_puja.txt` · header · header: 'Those verses' follows the sentence about the three meditation verses, so the Blurb says the meditation verses describe the offerings. The pavilion, the water with dūrvā, the garments and the ornaments are in the verses of the services (units 5 onward), which the Blurb never introduces. A sentence appears to have dropped out. — Fix: Each service is then offered with its own verse. These verses describe each offering richly: a jewelled pavilion, ...
- `puja/pauranika/smarta/38_lalita_shodashopachara_puja.txt` · unit 18 ¦ section: षोडशोपचार पूजा · deva: This line is a cross-reference ('see the Lalitā aṣṭottaraśatanāmāvalī') carried over from the source page. It stands in deva and iast as if it were part of the rite to be recited, and en, tel and hi translate it as 'See ...'. The vidhi already tells the worshipper to recite the nāmāvalī. — Fix: Remove the line from deva and iast and its rendering from en, tel and hi; keep the direction in vidhi only.
- `puja/pauranika/smarta/38_lalita_shodashopachara_puja.txt` · unit 9 ¦ section: षोडशोपचार पूजा · en: The Sanskrit is जलजद्युतिना करेण ... आचमनं विधीयताम्: let the sipping be done with the lotus-bright hand, that is, the Goddess's own hand. The English adds 'offered' and so makes it the worshipper's hand; tel (చేతితో ఇచ్చిన) and hi (हाथ से दिये गये) do the same. No word for 'offered' or 'given' is in the verse. — Fix: O Bhagavatī, with your hand that is bright as a lotus, let the sipping be done with this very cool water, like nectar, fragrant with nutmeg, takkola and clove. (tel and hi to match)
- `puja/pauranika/smarta/41_parameshvara_shighra_puja_vidhanam.txt` · unit 8 ¦ section: पूर्वाङ्गम् · vidhi: The instruction says seven rivers, but the verse that follows names eight (Gaṅgā, Yamunā, Kṛṣṇā, Godāvarī, Sarasvatī, Narmadā, Sindhu, Kāverī), and en, tel and hi each list all eight. — Fix: Prayer over the water-vessel, calling the sacred rivers into it.
- `puja/pauranika/vrata/03_mangala_gauri_vrata_kalpam.txt` · unit 26 ¦ section: षोडशोपचार पूजा · tel: The Telugu sentence 'నీవు అమృతానికి కప్పు' ('you are the covering of nectar') translates a Vedic line that is no longer in this unit. The deva has only उत्तरापोशनं समर्पयामि at this place, and en and hi have nothing corresponding. The translation of the removed mantra was left behind in tel only. — Fix: ఉత్తరాపోశనం సమర్పిస్తున్నాను.
- `puja/pauranika/vrata/03_mangala_gauri_vrata_kalpam.txt` · unit 26 ¦ section: षोडशोपचार पूजा · vidhi: The instruction announces mantras said over the food, but in this form those mantras were removed. What follows is only the offering of drinking water, the washing of hands and feet, the sipping water and the offering of the mahā-naivedya. The English 'Between one and the next I offer drinking water' has the same leftover reference. — Fix: Drinking water, the water after the meal, the washing of the hands and feet, and the offering of the food itself.
- `puja/pauranika/vrata/03_mangala_gauri_vrata_kalpam.txt` · unit 33 ¦ section: व्रतकथा · vidhi: This is a note about sources standing in the reader-facing vidhi, and 'that booklet' refers to something the reader has not been told of. — Fix: The story begins.
- `puja/pauranika/vrata/03_mangala_gauri_vrata_kalpam.txt` · header · header: Sections gives units 4–31 to षोडशोपचार पूजा, but units 21 and 22 lie inside that range and carry their own section labels (अङ्गपूजा, अष्टोत्तरशतनामावली), which the header also lists separately. The ranges overlap, and the unit labels seen do not match a single 4–31 block. — Fix: षोडशोपचार पूजा (units 4–20 and 23–31), or mark the two as sub-sections.
- `puja/pauranika/vrata/03_mangala_gauri_vrata_kalpam.txt` · header · header: The reader-facing Author field talks about how the story is printed and about another telling of it. That is apparatus, not attribution. The Blurb has a smaller case of the same ('the text prints no list'). — Fix: Author: Traditional. No compiler is named.
- `puja/pauranika/vrata/03_mangala_gauri_vrata_kalpam.txt` · unit 22 ¦ section: अष्टोत्तरशतनामावली · deva: The two पश्यतु lines are cross-references ('see the nāmāvaḷi') carried over from the source. They stand in deva and iast as if they were to be recited, and the vidhi describes the text ('It points to two nāmāvaḷis') instead of telling the worshipper what to do. The second line also writes ललित for ललिता and drops the visarga the first line has. — Fix: Remove the two lines from deva, iast and the meanings; vidhi: Recite the hundred and eight names of Śrī Maṅgaḷagaurī, or those of Śrī Lalitā.
- `puja/pauranika/vrata/03_mangala_gauri_vrata_kalpam.txt` · unit 24 ¦ section: षोडशोपचार पूजा · en: लक्ष्मीम् here is the common noun 'splendour': the worshipper makes the splendour of the palace blaze with rows of lamps. Written as the name Lakṣmī, the English says another goddess is lit up in the middle of the lamp-offering to Gaurī. tel and hi keep the Sanskrit word and can be read the same wrong way. — Fix: I make the splendour blaze in a palace bright with heaps of jewels, with rows of divine lamps ... (tel: శోభను వెలిగిస్తున్నాను; hi: शोभा को उज्ज्वल करती हूँ)
- `puja/pauranika/vrata/03_mangala_gauri_vrata_kalpam.txt` · unit 34 ¦ section: व्रतकथा · deva: The heading 'the story begins' is the whole deva and iast of unit 33, and it is printed again as the deva and iast of units 34 and 35, where the story is already under way. The story itself is only in en, tel and hi.
- `puja/smarta/04_ganapati_nitya_puja.txt` · unit 28 ¦ section: श्री महागणपति पूजा · vidhi: The two verses that follow give sixteen names, from सुमुख to स्कन्द-पूर्वज, and en, tel and hi each list sixteen. The instruction says twelve. — Fix: The sixteen names of Gaṇeśa.
- `puja/smarta/04_ganapati_nitya_puja.txt` · unit 30 ¦ section: गणपति ध्यानम् · vidhi: The reader-facing instruction reports an editorial correction, sends the reciter to 'the header', and speaks of 'the generic template'. All of this is apparatus. — Fix: Meditation on Gaṇapati. The Vedic mantra is repeated, and then the Gaṇapati Gāyatrī is recited.
- `puja/smarta/04_ganapati_nitya_puja.txt` · unit 40 ¦ section: षोडशोपचार पूजा · vidhi: The instruction speaks of the source page and the template ('this page keeps the template's generic mantra rather than a Gaṇapati-specific one'). The reciter should only be told what is offered. — Fix: The sacred thread, with the yajñopavīta verse.
- `puja/smarta/04_ganapati_nitya_puja.txt` · unit 44 ¦ section: षोडशोपचार पूजा · vidhi: The instruction speaks of 'the source', 'the page itself', 'us' and 'the corpus'. Sourcing talk must not reach the reciter. — Fix: The nāmāvalī. Recite the hundred and eight names of Gaṇeśa, or at least the names that are known, offering a flower or a grain of rice at each name.
- `puja/smarta/04_ganapati_nitya_puja.txt` · unit 38 ¦ section: षोडशोपचार पूजा · deva: The svarita mark sits on त (मा॒त॑रः). मातरः is accented on -ta-, so the udātta syllable त is left unmarked and the svarita falls on the last syllable: मा॒तरः॑. As printed the mark is one syllable early. 12_hanuman_nitya_puja.txt unit 37, from the same site, has the same placement, so the slip is probably in the source.
- `puja/smarta/04_ganapati_nitya_puja.txt` · unit 48 ¦ section: षोडशोपचार पूजा · deva: The anudātta mark is under धि (धि॒यो). In the Gāyatrī the word is dhíyo, with धि udātta and unmarked, and the mark belongs under यो. 27_ayyappa_shodashopachara_puja_1.txt unit 23 prints धियो॒ यो नः॑ प्रचो॒दया᳚त्. 12_hanuman_nitya_puja.txt unit 47, from the same site as this file, has the same misplacement.
- `puja/smarta/04_ganapati_nitya_puja.txt` · header · header: The Blurb is not borne out. In unit 48 सत्यं त्वा ऋतेन परिषिञ्चामि, अमृतोपस्तरणमसि, the five प्राणाय स्वाहा offerings and अमृतापिधानमसि are printed without accent (27_ayyappa unit 23 carries them accented), and the यज्ञोपवीतं परमं पवित्रं mantra in unit 40 is unaccented too. — Fix: Remove the sentence, or write: The Vedic mantras carry their accent marks where the text has them.
- `puja/smarta/12_hanuman_nitya_puja.txt` · unit 37 ¦ section: षोडशोपचार पूजा · deva: The svarita mark sits on त (मा॒त॑रः). मातरः is accented on -ta-, so the udātta syllable त is left unmarked and the svarita falls on the last syllable: मा॒तरः॑. As printed the mark is one syllable early. 04_ganapati_nitya_puja.txt unit 38, from the same site, has the same placement, so the slip is probably in the source.
- `puja/smarta/12_hanuman_nitya_puja.txt` · unit 47 ¦ section: षोडशोपचार पूजा · deva: The anudātta mark is under धि (धि॒यो). In the Gāyatrī the word is dhíyo, with धि udātta and unmarked, and the mark belongs under यो. 27_ayyappa_shodashopachara_puja_1.txt unit 23 prints धियो॒ यो नः॑ प्रचो॒दया᳚त्. 04_ganapati_nitya_puja.txt unit 48, from the same site as this file, has the same misplacement.
- `puja/smarta/12_hanuman_nitya_puja.txt` · unit 41 ¦ section: षोडशोपचार पूजा · vidhi: The instruction shown to the reciter talks about the print and the editorial decision to keep it ('the generic one of this paddhati', 'printed so and kept so'). This is apparatus and belongs in the editorial header, where the same note already stands. — Fix: The archana: unbroken rice and flowers are offered.
- `puja/smarta/12_hanuman_nitya_puja.txt` · unit 43 ¦ section: षोडशोपचार पूजा · vidhi: The reader-facing instruction speaks of 'the source' and ends 'it does not print the list'. Sourcing talk must not reach the reciter. — Fix: The nāmāvalī. Recite the hundred and eight names of Hanumān, or such of his names as are known, offering a flower or a grain of rice at each name.
- `puja/smarta/12_hanuman_nitya_puja.txt` · unit 51 ¦ section: षोडशोपचार पूजा · vidhi: The reader-facing instruction reports the collation ('both witnesses print it') and an editorial rule about accent. This belongs in the editorial header, where it is already recorded. — Fix: The mantra-flower: the Hanumān Gāyatrī is recited and flowers are offered.
- `puja/smarta/12_hanuman_nitya_puja.txt` · header · header: The Blurb says all seventeen aṅga-pūjā names are deeds. In unit 42 seven of them are plain epithets (son of the wind, serene-faced, tawny-eyed, devoted to the Veda, wearer of the upright mark, wearing a jewelled necklace, giver of all desires). — Fix: most of those names recall a deed from the Rāmāyaṇa rather than a title
- `puja/smarta/27_ayyappa_shodashopachara_puja_1.txt` · unit 19 ¦ section: षोडशोपचार पूजा · vidhi: The reader-facing instruction speaks of the source page ('not printed on this page') and calls the unit 'a direction, not a text'. The reciter should simply be told what to do here. — Fix: Recite the hundred and eight names of Śrī Ayyappa here, offering a flower at each name.
- `puja/vaishnava/02_vishvaksena_laghu_shodashopachara_puja.txt` · unit 4 · vidhi: Editorial talk in a reader-facing vidhi: a file name, how each file 'prints' the word, and that neither file is corrected from the other. The reciter needs only 'The meditation, in three verses.' Unit 1's vidhi also shows a file name to the reader ('use 01_purvanga_vidhanam.txt first'). — Fix: vidhi of unit 4: 'The meditation, in three verses.' In unit 1 name the rite, not the file: 'do the pūrvāṅga first'.
- `puja/vaishnava/02_vishvaksena_laghu_shodashopachara_puja.txt` · unit 10 · deva: The svarita mark stands on त (मा॒त॑रः). The word is mātáraḥ, with the udātta on ta, so the mark belongs on the last syllable, as this same mantra writes नः॑ and वः॑ one line above. An anudātta followed at once by a svarita is written only for an independent svarita, which this word does not have. The sibling file puja/smarta/10 (line 679) prints the same, so the slip may be shared by both sources.
- `puja/vikalpa/01_veda_mantra_vikalpa.txt` · unit 6 · deva: यजुर्वेदो stands before सामवेदो. A final -aḥ becomes -o only before a voiced sound, and स is not voiced, so the sandhi form here is यजुर्वेदः; the iast repeats it (yajurvedo sāmavedo). The sibling puja/smarta/01 (line 382) prints the same, so the reading is inherited from the base.
- `puja/vikalpa/01_veda_mantra_vikalpa.txt` · unit 5 · vidhi: Sourcing talk in a reader-facing vidhi: 'the source files 082 and 070', 'their rubric reads', 'in the words the source uses'. The reciter is shown handout numbers that mean nothing to them.
- `puja/vikalpa/01_veda_mantra_vikalpa.txt` · unit 7 · vidhi: A repository path and a statement of where the reading comes from stand in the vidhi. Unit 8 does the same ('again the reading of ../smarta/02'). — Fix: remove the sentence in unit 7 and the words ', again the reading of ../smarta/02' in unit 8
- `puja/vikalpa/01_veda_mantra_vikalpa.txt` · unit 9 · vidhi: The instruction names rites only by repository path and file number ('../smarta/17, 18, 19 and 22', '../smarta/05 ... 07 ... 08 ... 11'). A reciter cannot tell which four rites cannot be adapted or which worship to use instead.
- `puja/vikalpa/01_veda_mantra_vikalpa.txt` · unit 11 · vidhi: Sourcing talk in the vidhi ('the source files themselves use this device'). — Fix: remove the sentence about the source files; keep 'Where no substitute verse is given, the offering is made with the deity's name ...'
- `puja/vrata/03_mangala_gauri_vrata_kalpam.txt` · unit 17 · en: The verse gives each place one mark: the musk tilaka on the forehead (फाल-फलके), the gorocanā leaf-drawing on the round of the cheeks (गोरोचना-पत्रकम् गंडादर्शन-मंडले), the collyrium on the eyes (नयनयोः). en, tel and hi cut at the line end, so the leaf-drawing goes to the forehead and the collyrium is put on the cheeks as well as the eyes. — Fix: On the forehead is the mark of musk. On the round of your cheeks is the leaf drawn in gorocanā. On your eyes is the divine collyrium I have offered. (tel and hi likewise)
- `puja/vrata/03_mangala_gauri_vrata_kalpam.txt` · unit 22 · deva: The first two deva lines are not text to be recited. They are pointers ('see the nāmāvaḷi of Maṅgaḷagaurī', 'see the nāmāvaḷi of Lalitā') and they stand in deva and iast as if they were part of the rite. The second also reads ललित for ललिता. Only the third line is the offering.
- `puja/vrata/03_mangala_gauri_vrata_kalpam.txt` · unit 26 · deva: अमृतापिधानमसि is printed as two words, अमृतापि धानमसि (iast amṛtāpi dhānamasi). अपिधान, 'covering', is one word, and the en translates it so. In the same unit धियो योनः (iast yonaḥ) joins the two words यो नः. — Fix: अमृतापिधानमसि (amṛtāpidhānam-asi); धियो यो नः प्रचोदयात् (dhiyo yo naḥ)
- `puja/vrata/03_mangala_gauri_vrata_kalpam.txt` · unit 10 · deva: आचम्य तां (iast ācamya tāṁ) is the one verb आचम्यतां, 'let it be sipped', which is what en, tel and hi translate. As two words it reads 'having sipped her', and तां cannot refer to the neuter तोयं. — Fix: आचम्यतां महादेवि रुद्र-कांते नमोऽस्तु ते (ācamyatāṁ)
- `puja/vrata/03_mangala_gauri_vrata_kalpam.txt` · unit 19 · deva: क्लुप्ताः (iast kluptāḥ) is the Telugu spelling carried over letter for letter. In Devanāgarī and IAST the word is क्लृप्ताः, kḷptāḥ, 'made ready'.
- `puja/vrata/03_mangala_gauri_vrata_kalpam.txt` · unit 26 · en: The deva is सत्यं त्वा ऋतेन परिषिंचामि: सत्यं is the object ('you, who are truth') and ऋतेन the means ('with right order'). en, tel and hi all make truth the means and leave ऋतेन out. — Fix: You, the true, I sprinkle around with right order. (tel and hi likewise)
- `puja/vrata/03_mangala_gauri_vrata_kalpam.txt` · unit 14 · vidhi: Sourcing talk in a reader-facing vidhi ('the source's own direction'). — Fix: The garment. Two verses. The second names the upper cloth as well, and the bodice cloth is offered with them.
- `puja/vrata/03_mangala_gauri_vrata_kalpam.txt` · header · header: The Author field speaks of how the story 'is printed' and of another telling. That is a comparison of editions and belongs in the editorial fields. — Fix: Author: Traditional. No compiler is named.
- `puja/vrata/11_vamana_jayanti_puja.txt` · unit 9 · deva: The second pāda has nine syllables (pā-dyaṁ gṛ-hā-ṇa na-mo-'stu te) where every neighbouring anuṣṭubh pāda has eight. The header records that the print's गृह्ण was changed to गृहाण 'because the metre wants four syllables', but it is गृह्ण that gives eight syllables here; the change is what makes the pāda too long.
- `puja/vrata/11_vamana_jayanti_puja.txt` · unit 15 · deva: Same case as unit 9: the second pāda has nine syllables (puṣ-paṁ gṛ-hā-ṇa na-mo-'stu te). The header's recorded repair of गृह्ण to गृहाण is what lengthens it; with the print's गृह्ण the pāda has eight.
- `puja/vrata/11_vamana_jayanti_puja.txt` · unit 25 · en: The deva line is ब्राह्मणान् भोजयित्वा तु द्वादशाष्ट-व्रती नृप. द्वादशाष्ट ('twelve or eight', the same words as in the next verse) is not translated in en, tel or hi, so the number of brāhmaṇas to be fed is lost in all three.
- `puja/vrata/11_vamana_jayanti_puja.txt` · unit 10 · vidhi: Sourcing talk in a reader-facing vidhi: 'the base', 'the Dharmasindhu and the Telugu print', 'this file's source note'. The reciter needs only the first paragraph of the instruction. — Fix: remove the second paragraph of the vidhi (from 'This is the base's own arghya' to 'not written in here.')
- `puja/vrata/11_vamana_jayanti_puja.txt` · unit 14 · vidhi: Sourcing talk in the vidhi ('the base', 'printers'). The reciter is also left with only the opening words of the sandal verse (श्रीखण्ड-चन्दनं दि॰) and cannot recite it from this unit.
- `puja/vrata/11_vamana_jayanti_puja.txt` · unit 19 · vidhi: Sourcing talk in the vidhi: 'the base', 'printing', 'the compiler did not repeat what stands elsewhere'. — Fix: reword as an instruction, e.g. 'The food offering and the services that follow it. No verse is given for them here; each is done with its verse from the common sixteen services.'
- `puja/vrata/11_vamana_jayanti_puja.txt` · unit 24 · vidhi: Sourcing talk in the vidhi ('the base ... does not print', and 'everything else in this file'). — Fix: reword, e.g. 'The mantra it uses is the Vedic इदं विष्णुर्विचक्रमे, named here by its opening words.'
- `puja/vrata/11_vamana_jayanti_puja.txt` · unit 26 · vidhi: Sourcing talk in the vidhi: another edition's reading and 'this file's source note' are mentioned to the reciter. — Fix: remove the sentence beginning 'The Dharmasindhu gives' to the end of the vidhi
- `rama/18_shambhu_krta_rama_stavah.txt` · verse 10 ¦ section: Rama Stavah (Shambhu Krt · en: en, tel and hi each end with a bracketed '(Colophon: ...)' sentence, but the colophon line is not in the deva or iast of this unit; it is quoted only in the editorial Source field. The meanings translate a line the reciter is not shown, and tel and hi carry the English word transliterated (కొలొఫోన్, कोलोफोन).
- `rama/18_shambhu_krta_rama_stavah.txt` · header · header: The Blurb lists 'guardian of Vraja' among the names of verse 3. व्रज-पालकं is in verse 2; verse 3 has सुर-पालकं. Verse 3 also carries बलि-यज्ञ-गं (Vāmana) and वृक-घातकं, so it is not 'Kṛṣṇa's life entire'. — Fix: Remove 'guardian of Vraja' from the list for verse 3 (it belongs to verse 2).
- `rama/sundarkand/07_dohas_31_35.txt` · verse 3 ¦ section: Caupāī · tel: The Telugu meaning ends with a sentence that names the press and its commentary ('the Gītā Press ṭīkā clearly says the tears are self-interested'). This is sourcing shown to the reader inside a meaning field. — Fix: Delete the last sentence of tel (కన్నీరు ఇలా స్వార్థపూరితమైనదని గీతా ప్రెస్ టీక స్పష్టంగా చెబుతుంది.); the sense is already given in the sentence before it.
- `rama/sundarkand/07_dohas_31_35.txt` · verse 3 ¦ section: Caupāī · en: The English meaning closes with a sentence about what 'the ṭīkā' says, and the Hindi does the same (टीका आँसुओं को इसी अर्थ में स्वार्थपूर्ण बताती है।). That is commentary about the source edition, not a meaning of the verse, and the reader has not been told what ṭīkā is meant. — Fix: Delete the final sentence of en ('The ṭīkā takes ... lets them see.') and the final sentence of hi.
- `rama/sundarkand/07_dohas_31_35.txt` · header · header: The Verse count field, which the reader sees, explains that the units are counted as 'the printed page' divides them and that each dohā is 'printed with' its caupāī group. The Sections field likewise says 'a printed dohā couplet'. The count itself is right (5 + 18 + 2 = 25 units present). — Fix: Verse count: 25 units — 5 dohās (31 to 35, each with the caupāī group that follows it), 18 caupāī units and 2 chhands. Move the remark about the print to the Recension note.
- `rama/valmiki_ayodhyakanda/005_sarga_005_vasishtha_prepares_rama_for_fast.txt` · verse 4 · en: In the text मन्त्रविन् is nominative and describes Vasiṣṭha; only मन्त्र-कोविदम् is accusative and describes Rāma. All three meanings give both words to Rāma. tel and hi have the same fault. — Fix: To make the heroic Rāma, who was skilled in the mantras, observe the fast, Vasiṣṭha, a knower of the mantras and firm in his vows, mounted an excellent chariot fit for a brahmin, which stood yoked and ready.
- `rama/valmiki_balakanda/15_sarga_15_putreshti_begins_vishnu_reassures_gods.txt` · verse 12 · en: The second line (हन्तायं विदितस्तस्य वधोपायो दुरात्मनः) is the opening of Brahmā's own speech: 'Ah, here is the known means of slaying that wicked one.' तस्य goes with दुरात्मनः, not 'to him'. All three meanings turn it into narration, so verse 13 then begins in the first person with no speaker. tel and hi have the same fault. — Fix: Addressed in this way by all the gods, Brahmā thought for a while and then said: Ah, this is the means, known to me, of slaying that wicked one.
- `rama/valmiki_kishkindhakanda/53_sarga_53_angada_monkeys_resolve_to_fast.txt` · verse 27 · en: The words just heard are Tāra's (verses 25-26); Aṅgada has not spoken since verse 19. In aṅgadasyāpi vaco'nukūlam the genitive goes with anukūlam: the words were agreeable to Aṅgada also. en, tel and hi all make them Aṅgada's own words, which tells the reader that Aṅgada spoke here. — Fix: Hearing these words, which were agreeable to Aṅgada as well, all the monkeys, now reassured, said: (and the same change in tel and hi)
- `rama/valmiki_sundarakanda/03_sarga_03_lankadhidevatavijayah.txt` · verse 26 · deva: The pāda is divided as पुर-द्वारेव तिष्ठसि, and the English follows that division with 'as it were at the city gate'. But 'at the gate' needs the locative द्वारे, and द्वारे + इव cannot give द्वारेव by sandhi. The Telugu and Hindi meanings translate a plain locative with no 'as it were'. The words are most likely पुर-द्वारेऽवतिष्ठसि (dvāre + avatiṣṭhasi) with the avagraha lost and the space put in the wrong place. The syllables recited are the same; the word break and the English 'as it were' are what is wrong.
- `rama/valmiki_sundarakanda/12_sarga_12_hanumadvishadah.txt` · verse 1 · deva: The first two pādas are run together on one line, where verses 2 to 5 in the same metre are set one pāda to a line. The join is a hyphen inside मारुतिर्, between the stem and its case ending, so the repha is stranded on the next word (मारुति-र्लता). This is a line-break hyphen carried over from the source, not a compound hyphen. The iast has the same fault (māruti-rlatāgṛhāṁścitragṛhānniśāgṛhān) and so has none of the usual word hyphens in that line. No syllable is wrong. — Fix: स तस्य मध्ये भवनस्य मारुतिर् / लता-गृहांश्चित्र-गृहान्निशा-गृहान् । on two lines (iast: sa tasya madhye bhavanasya mārutir / latā-gṛhāṁś-citra-gṛhān-niśā-gṛhān ¦); the exact compound hyphens need ruling
- `rama/valmiki_sundarakanda/20_sarga_20_pranayaprarthana.txt` · verse 2 · en: नाग-नासोरु is translated in all three languages as thighs like a serpent's hood (నాగము పడగ, नाग की फण). नासा means nose, and with नाग it is the trunk of an elephant; it never means a hood. The epithet is 'whose thighs are like an elephant's trunk'. — Fix: O you whose thighs are like the trunk of an elephant (tel: ఏనుగు తొండము వంటి తొడలు గలదానా; hi: हाथी की सूँड़ जैसी जाँघों वाली)
- `rama/valmiki_sundarakanda/34_sarga_34_ravanashankanivaranam.txt` · verse 10 · en: The line is कथितं हि यदस्य मे. English, Telugu and Hindi all take it as 'what he told me'. The words can equally mean 'that I spoke to him', and that is what the context supports: Sītā has just spoken freely to him (verses 6-7) and now calls it her own ill deed (दुष्कृतम्) because she fears he is Rāvaṇa. As translated, the ill deed has no clear owner and who spoke to whom is turned round.
- `rama/valmiki_sundarakanda/66_sarga_66_sitabhashitaprashnah.txt` · verse 8 · en: सिञ्चन्ती is a feminine participle and agrees with Sītā, the subject of किमाह. The verse asks what Sītā said, she who sprinkles him with the water of her words. English, Telugu and Hindi all turn it into a request to Hanumān to sprinkle Rāma with 'your words' (నీ మాటల జలముతో, अपने वचनरूपी जल से), which would need the masculine सिञ्चन्. The grammatical subject is changed in all three. — Fix: What did Sītā Vaidehī say, she who sprinkles me with the water of her words as one sprinkles a thirsty man with water? Tell me again and again, O gentle one. (tel and hi to match)
- `rama/valmiki_sundarakanda/66_sarga_66_sitabhashitaprashnah.txt` · header · header: The Blurb gives this comparison to the poet and applies it to Rāma's tears. In the text it is Rāma himself who says it, in his speech to Sugrīva (verses 2-3), and it is said of his heart (तथा ममापि हृदयं), not of his tears. — Fix: He says that his heart melts at the sight of the jewel, as milk flows from a loving cow for her calf.
- `rama/valmiki_sundarakanda/66_sarga_66_sitabhashitaprashnah.txt` · header · header: Verse 2 says Rāma spoke these words to Sugrīva (सुग्रीवमिदमब्रवीत्), and verse 4 follows in that same speech. Lakṣmaṇa is first addressed at verse 9. The Blurb does not mention Sugrīva at all. — Fix: He tells Sugrīva that this jewel was given to Vaidehī by his father-in-law Janaka
- `rama/valmiki_uttarakanda/062_sarga_062_rama_appoints_shatrughna_against_lavana.txt` · header · header: The Title calls this Sarga 64, but the Devanāgarī and Telugu header lines say द्विषष्टितमः / ద్విషష్టితమః (sixty-second), the colophon unit says sixty-second in all five fields, and the file is numbered 062. The reader is shown two different sarga numbers for the same text. — Fix: Title: ... Uttarakāṇḍa, Sarga 62: ...
- `rama/valmiki_uttarakanda/075_sarga_075_rama_searches_reaches_ascetic.txt` · header · header: The Title calls this Sarga 77, but the Devanāgarī and Telugu header lines say पञ्चसप्ततितमः / పంచసప్తతితమః (seventy-fifth), the colophon unit says seventy-fifth in all five fields, and the file is numbered 075. The reader is shown two different sarga numbers for the same text. — Fix: Title: ... Uttarakāṇḍa, Sarga 75: Rāma searches every direction of his kingdom and reaches a Śūdra ascetic
- `rama/valmiki_uttarakanda/082_sarga_082_rama_returns_to_ayodhya.txt` · header · header: The Title calls this Sarga 84, but the Devanāgarī and Telugu header lines say द्व्यशीतितमः / ద్వ్యశీతితమః (eighty-second), the colophon unit says eighty-second in all five fields, and the file is now numbered 082. The Recension note explains 084 as an older corpus sequence number, but the reader still sees two different sarga numbers. — Fix: Title: ... Uttarakāṇḍa, Sarga 82: Rāma returns from Agastya's hermitage to Ayodhyā
- `rama/valmiki_yuddhakanda/025_sarga_025_ravana_spies_shuka_sarana_freed.txt` · verse 21 · en: विकर्षिणौ with the genitive शत्रु-पक्षस्य means those who pull the opposing side apart, that is, who harass it or sow division in it. All three meanings say instead that the two work for the enemy's side, which turns the relation round.
- `rama/valmiki_yuddhakanda/104_sarga_104_ravana_rebukes_charioteer_returns_battle.txt` · verse 27 · en: The subject 'Rāvaṇa' is not in the Sanskrit as printed here; tel and hi supply it in the same way. This follows from the missing quarters reported for the deva, and the three meanings should be rewritten once the full verse is restored.
- `rama/valmiki_yuddhakanda/104_sarga_104_ravana_rebukes_charioteer_returns_battle.txt` · verse 13 · en: कश्चिल्लघुरिवानार्यो is nominative and goes with त्वं, the king: you should not, like some petty and ignoble person, find fault with me. en and tel attach the comparison to the charioteer instead, and hi can be read either way. — Fix: O great king, I am devoted to your welfare and your pleasure. In this matter you should not find fault with me as some petty and ignoble person would. (tel and hi to match)
- `shani/01_shani_vajrapanjara_kavacham.txt` · verse 5 ¦ section: కవచం · en: The deva and iast read भास्करः / bhāskaraḥ, which is Bhāskara, not Bhāskara's son. All three meanings add 'son' (tel భాస్కరుని పుత్రుడు, hi भास्करपुत्र), so the name in the meaning is not the name in the text.
- `shiva/10_natarajashtakam.txt` · header · header: The Blurb says each verse leads to the refrain 'bhaja nṛtyapatim'. Only verse 1 ends with those words (verse 7 ends with nṛtya-patim). Verses 2, 3, 4, 5, 6 and 8 end with other words (dhana-rāja-sakham, sāmbaśivam, sakalāṇḍa-dharam, bhaja śūla-dharam, ...). The hymn has no refrain. Patañjali, too, is named only in verse 1, not in each verse.
- `shiva/10_natarajashtakam.txt` · header · header: The Author field is shown to the reader, and here it speaks of the source ('named on source'). It should give only the attribution. — Fix: Author: Traditional; no composer is named.
- `shiva/10_natarajashtakam.txt` · verse 9 ¦ section: phalaśruti · header: Verse 9 carries a section label, but the header has no Sections field and verses 1–8 carry no section.
- `shiva/10_natarajashtakam.txt` · verse 6 · deva: The hyphen cuts विनाशम् from its ending and joins the म to the next word, giving 'mahaskara'. All three meanings read the word as the Sun (अहस्कर: 'knocked out the Sun-god's teeth'), so the division is विनाशम् + अहस्कर-दन्त-निपात-करम्. The iast has the same wrong break (moha-vināśa-mahaskara), though elsewhere it writes such joins correctly (kṛtāmbaram-amburuhāsana). — Fix: नश्वर-संसृति-मोह-विनाशमहस्कर-दन्त-निपात-करम् / naśvara-saṁsṛti-moha-vināśam-ahaskara-danta-nipāta-karam
- `shiva/10_natarajashtakam.txt` · verse 1 · hi: एण-धरम् is 'who holds a deer', as en ('who holds a deer') and tel (జింకను ధరించి) have it. hi says 'who wears a deer-skin'. hi also leaves out शङ्करम्, which en and tel translate. — Fix: मृग धारण करने वाले; and add शंकर (कल्याणकारी) before यम के गर्व को हरने वाले
- `shiva/18_daridryadahana_shiva_stotram.txt` · verse 10 ¦ section: Phalaśruti · header: Verse 10 carries a section label, but the header has no Sections field and verses 1–9 carry no section. The header and the unit labels do not agree.
- `shiva/24_pradoshastotrashtakam.txt` · header · header: The Blurb names two claims, and both are in verse 7 (Śiva alone is to be worshipped; when Maheśa is worshipped all the lords of the gods are pleased). Verse 5 comes before verse 7, so it does not sit between them.
- `veda/madhyandina/01_purusha_suktam.txt` · header · header: The Verse count field is reader-facing and carries sourcing talk: 'the closing colophon of the printed edition', 'this printed recitation book closes at 16 ... and turns straight to the Śrī Sūkta', and 'the companion file named above', which points at an editorial field the reader never sees. The count itself (18 units, 16 mantras) is right. — Fix: 18 — the sixteen mantras of VS 31.1–16, with the opening invocation and the closing line counted as the first and last units. The sūkta proper is 16 mantras. (Move the rest to the Recension note.)
- `veda/madhyandina/01_purusha_suktam.txt` · header · header: The Sections lines are reader-facing and describe two sections by the print: 'the opening invocation and the printed title' and 'the closing colophon of the printed edition'. — Fix: Maṅgalācaraṇam (the opening invocation) ... Samāptivākyam (the closing line)
- `veda/madhyandina/01_purusha_suktam.txt` · verse 12 ¦ section: Puruṣa Sūktam · deva: The svarita mark sits on वै, which makes vaiśyaḥ an unaccented word after yad. The word carries its udātta on the first syllable, so the mark would be expected one syllable later, on श्यः. A second place of the same kind is in verse 14, द्यौः॒ सम॑वर्तत, where the nominative dyauḥ is marked anudātta. The notation does not contradict itself at either place, so both rest on the accent of the word and need the witness.
- `veda/rigveda/03_devi_suktam.txt` · header · header: The Blurb says this hymn is the reason the Devī Māhātmya is read as the speech of the Goddess herself. Nothing in the eight ṛcs bears this out, and the Devī Māhātmya is narrated by a sage, not spoken by the Goddess. The statement should say only that the hymn is recited with the Devī Māhātmya.
- `veda/taittiriya/02_narayana_suktam.txt` · verse 27 ¦ section: Nārāyaṇa Sūktam · deva: This line has nineteen syllables. Every other line of the sūkta is an anuṣṭubh half-verse of sixteen (one has fifteen). Without the words स हरिः it scans as sixteen: sa brahma sa śivaḥ sendraḥ / so'kṣaraḥ paramaḥ svarāṭ. I remember these two words as an addition that many prints set in brackets and that the Āraṇyaka text does not carry, but that is memory only. If so, the header's statement that the twenty-six lines agree character for character with the Āraṇyaka witness cannot be right for this line.
- `veda/taittiriya/04_nila_suktam.txt` · verse 1 ¦ section: Nīḷā Sūktam · en: The line ends rantir āśā no astu: may the quarter (āśā) be a delight (ranti) to us. The verb astu and the adjectives ghṛtavatī and payasvatī are singular. The meaning turns the one quarter into 'the quarters' and renders the last clause as 'may they stand near to us', which seems to come from cutting the run-together पय॑स्वती॒रन्ति॒राशा॑नो as payasvatīr + anti. There is no word for 'near' in the line. The tel: (అవి మాకు దగ్గఱగా ఉండును గాక) and hi: (वे हमारे समीप रहें) say the same.
- `veda/taittiriya/04_nila_suktam.txt` · header · header: The count field, the Sections line and the labels Ṛc 1, Ṛc 2, Ṛc 3 in the meanings say the sūkta is three ṛcs. The text is eight pādas of eleven syllables, which is two triṣṭubh ṛcs of four pādas each. The three units hold two, four and two pādas, so unit 2 joins the second half of one ṛc to the first half of the next, and no unit is a whole ṛc.
- `veda/taittiriya/05_durga_suktam.txt` · verse 5 ¦ section: Durgā Sūktam · deva: The anudātta mark sits on वो, which makes देवो an unaccented word. देवो is a nominative and carries its udātta on the last syllable, so the mark belongs one syllable earlier, on दे, as in दे॒वीग्ं in verse 2. The notation does not contradict itself here, so this rests on the accent of the word.
- `veda/taittiriya/05_durga_suktam.txt` · verse 6 ¦ section: Durgā Sūktam · deva: सनाच्च॒ carries no mark before the च, so the word sanāt is left without an accent. I remember this pāda with an anudātta on स (स॒नाच्च॒), but that is memory only. The notation does not contradict itself here.
- `veda/taittiriya/06_gayatri_mala_mantrah.txt` · verse 1 ¦ section: गायत्रीमाला · tel: The Telugu meaning carries a sentence about where the Āraṇyaka prints this mantra. That is sourcing talk in a reader field, and the en: of the same unit does not have the sentence. — Fix: remove the sentence from tel:
- `veda/taittiriya/06_gayatri_mala_mantrah.txt` · verse 1 ¦ section: गायत्रीमाला · hi: The Hindi meaning carries the same sentence about where the Āraṇyaka prints this mantra (छापता है). That is sourcing talk in a reader field, and the en: of the same unit does not have the sentence. — Fix: remove the sentence from hi:
- `veda/taittiriya/06_gayatri_mala_mantrah.txt` · verse 5 ¦ section: गायत्रीमाला · deva: तन्नः carries no svarita here, while the same word carries one in every other mantra of the file (तन्नो॑). The file's own Recension note quotes the Āraṇyaka reading of this place with the mark, तन्न॑ष्षण्मुखः, and treats the difference only as one of sandhi.
- `venkateswara/02_venkateswara_stotram.txt` · header · header: The Author field is wrong on two points that the text itself shows. Only verses 6-8 address Rāma; verses 9-11 address Veṅkaṭeśa by name, as the Blurb says. Verses 1-8 are in toṭaka (twelve syllables, four sa-gaṇas), not a 'rathoddhatā-family metre'. 'Drawn from earlier Rāma-stotra material' is not borne out by anything in the file. — Fix: Author: Traditional. Move or drop the rest.
- `venkateswara/02_venkateswara_stotram.txt` · header · header: The Blurb gives verses 4-5 to Kṛṣṇa. Verse 4 is about the Lord on the Veṅkaṭa hill, the beloved of Kamalā (अधिवेङ्कटशैलम् ... कमलादयितात्). Only verse 5 is about Kṛṣṇa. — Fix: Veṅkaṭeśvara (vv. 1–4), Kṛṣṇa (v. 5), Rāma (vv. 6–8).
- `venkateswara/02_venkateswara_stotram.txt` · verse 11 · en: en, tel and hi each end with a sentence about a colophon ('The text closes with the colophon ...'). No colophon is printed in deva or iast, so the meanings describe text the reciter does not have, and they speak about the text instead of translating it. In the same unit अशेषान् ('all, without remainder') is given as 'countless' in all three meanings.
- `venkateswara/03_venkateswara_prapatti.txt` · verse 1 · en: ईशानां जगतोऽस्य is a feminine accusative and describes Śrī: 'the sovereign lady of this world'. en gives it to Viṣṇu ('lord of this world'). tel and hi leave the phrase out altogether. — Fix: en: 'the sovereign of this world, the supreme beloved of Viṣṇu, lord of Veṅkaṭa'. Add ఈ జగత్తుకు ఈశ్వరి in tel and इस जगत् की ईश्वरी in hi.
- `venkateswara/03_venkateswara_prapatti.txt` · verse 7 · en: कमलाकर-पल्लवाभ्यां is 'by the two tender hands of Kamalā (Lakṣmī)': कमला with long ā is her name, and the dual is her two hands. en, tel and hi read it as 'lotus-hands' and bring in 'consorts', who are not in the verse. The hyphen also groups कमलाकर as one word. — Fix: en: 'by the two tender hands of Kamalā (Lakṣmī), who presses them with love and fear'. tel and hi likewise. deva कमला-कर-पल्लवाभ्यां.
- `venkateswara/03_venkateswara_prapatti.txt` · verse 15 · en: सौम्योपयन्तृ-मुनि is a proper name. उपयन्तृ means 'bridegroom', so the name is Saumya-jāmātṛ Muni (Maṇavāḷa Māmuni), the composer's teacher. en translates it as 'gentle sage-mediator'; उपयन्तृ does not mean mediator. tel and hi say only 'the gentle ācārya' and lose the name. This verse also bears on the Author field, which says no author is named.
- `venkateswara/03_venkateswara_prapatti.txt` · verse 16 · en: स्फुरन्त्या is a feminine instrumental and agrees with श्रिया. It is Śrī who is the mediatrix when the Lord is the means, and who herself shines as the goal when he is attained. en, tel and hi all make the Lord the one who shines as the goal. — Fix: en: 'O Lord of Śrī, through Śrī, who is the mediatrix when you are the means, and who herself shines as the goal when you are attained ...'. tel and hi likewise.
- `venkateswara/03_venkateswara_prapatti.txt` · verse 16 · en: en, tel and hi each end with a sentence about a colophon. No colophon is printed in deva or iast. The meanings speak about the text instead of translating it.
- `venkateswara/03_venkateswara_prapatti.txt` · header · header: Verse 16 is addressed to the Lord (श्रीश, वृष-गिरीश). It asks him that the devotee may be his servant, with Śrī as the mediatrix. It does not ask Śrī. — Fix: The closing verse asks the Lord, through Śrī as mediatrix, that the devotee may be his servant always.
- `vidhi/madhyandina/01_sandhyopasana_vidhi.txt` · unit 22 ¦ section: Arghya and sūryopasthāna · vidhi: The reciter is told to read a viniyoga, but its text is cut short with an ellipsis and only the first and last words are given. The same happens at unit 23 ('udvayamiti … sūryopasthāne viniyogaḥ') and unit 30 ('… savitā devatā jape viniyogaḥ'). The other viniyogas in this window are given in full.
- `vidhi/madhyandina/01_sandhyopasana_vidhi.txt` · unit 33 ¦ section: Concluding rites · vidhi: Sanskrit that the worshipper must say aloud is given only in Roman letters inside the English instruction, so a reader who follows the Devanāgarī or Telugu never sees it. This sentence is one case; the arghya sentence in unit 22 ('brahmasvarūpiṇe sūryanārāyaṇāya ...') and the viniyogas of units 16, 17, 18, 19, 21, 28, 29, 31, 33 and 34 are the others. Units 14, 20 and 35 give the same kind of text as proper deva/iast units, so the file is not consistent with itself.
- `vidhi/madhyandina/01_sandhyopasana_vidhi.txt` · header · header: The reader-facing count field goes on, after '36 units', to discuss the corpus's own numbering and the printed book ('the unit numbering below is this corpus's, not the book's; the book numbers nothing'). The count itself is right: 36 units. — Fix: Verse count: 36 units (mantras and mantra-groups).
- `vidhi/madhyandina/01_sandhyopasana_vidhi.txt` · header · header: The Blurb talks about the printed source and the file: 'This is the smārta form printed for about a hundred years', 'The book gives ...', 'The book records these in brackets, and this file keeps them'. Sourcing talk does not belong in a reader-facing field.
- `vidhi/madhyandina/05_samkshipta_bhojana_prayoga.txt` · header · header: The Blurb describes the printed source instead of the rite: 'the shortest section in the volume', 'two pages', and further on 'The book adds a long footnote which householders often quote'. Sourcing talk does not belong in a reader-facing field.
- `vidhi/madhyandina/05_samkshipta_bhojana_prayoga.txt` · unit 1 ¦ section: Before eating · vidhi: The instruction shown to the reciter says the rules are 'given in the book's footnote'. That is sourcing talk inside a vidhi field. — Fix: Drop 'given in the book's footnote' so the bracket opens 'The ṛṣis' rules for eating: wash both feet ...'
- `vidhi/madhyandina/05_samkshipta_bhojana_prayoga.txt` · header · header: The Blurb says the rite begins with the brahmārpaṇa verse, but unit 1 is ॐ नमो भगवते वासुदेवाय with the setting out of the food; the brahmārpaṇa verse is unit 2.
- `vishnu/08_mahavishnu_stotram_garudagamana.txt` · verse 2 · deva: With the imperative bhava ("be") the predicate should be the masculine nominative bhaya-hārī; a vocative would be -hārin. The short -hāri printed here (deva and iast alike) is neither. I also recall the line as ending in -hārī, but that is memory only.
- `vishnu/08_mahavishnu_stotram_garudagamana.txt` · header · header: The Blurb's statement is not borne out. Verses 3 and 4 carry three epithets each, verse 2 carries two, and verse 5 has no epithet at all: it asks Viṣṇu to protect the composer, Bhāratītīrtha. — Fix: Each verse calls on Viṣṇu by his names and qualities, such as the one borne upon Garuḍa, the lotus-eyed, and the one who rests upon the serpent. The last verse asks him to protect the composer.
- `vishnu/14_vishnu_shatpadi_stotram.txt` · header · header: The Blurb says the hymn is named after a "ṣaṭpadī measure". The verses are in plain āryā (every pāda scans 12/18/12/15), and the file itself says elsewhere that the name means the six verses (verse 7 en: "this six-versed hymn"; the closing note: "The title counts six verses"). The Blurb also calls the hymn "unusually free of ornament", while the meanings of verses 4, 6 and 7 each point out its word-play.
- `vishnu/29_vishnu_ashtottarashata_divyasthaniya_nama_stotram.txt` · header · header: The Sections field ends, on the line after this one, with a bare "207–208". That is a page range left behind from the source volume, and it stands where the entry for the nāmāvalī of 112 names should be. The Sections list therefore shows page numbers to the reader and does not name the names block that the file carries. — Fix: Replace the stray line "207–208" with a Sections entry for the nāmāvalī (112 names), without page numbers.
- `vishnu/29_vishnu_ashtottarashata_divyasthaniya_nama_stotram.txt` · header · header: The Author field describes how the printed volume's contents page classes the text ("the contents list the text as compiled"). That is sourcing apparatus in a reader-facing field; Author should state only the attribution. — Fix: Author: Traditional; no composer is named in the colophon. (Keep the note on the speakers if wanted; move the remark about the contents page to an editorial field.)
- `vishnu/29_vishnu_ashtottarashata_divyasthaniya_nama_stotram.txt` · verse 30 ¦ section: Stotram · tel: The Telugu meaning spells the place name as ధన్వింగలక, dropping the syllable మ. The deva has धन्विमङ्गलके and the nāmāvalī row 107 has ధన్విమంగలక. — Fix: ధన్విమంగలకమునందు శౌరిని
- `vishnu/29_vishnu_ashtottarashata_divyasthaniya_nama_stotram.txt` · names · tel: Row 84: the Telugu name is written శార్ంగీ, with an anusvāra placed after a virāma (ర్ + ం). That is a broken akṣara; the anusvāra spelling does not apply inside the cluster rṅg. Verse 23 of the same file writes the word correctly as శార్ఙ్గిని. — Fix: శార్ఙ్గీ (భూతస్థాన)
- `vishnu/bhagavata/0113_vidura_advice_dhrtarastra_gandhari_go.txt` · verse 41 · deva: The speaker line नारद उवाच— stands at the head of verse 41, but Nārada's speech begins at verse 40 (मा कञ्चन शुचो राजन्), which follows verse 39's 'Then the blessed Nārada spoke' and has no speaker line. So the line falls in the middle of the speech, and the reciter says it between two verses of one address. It is also the only one of the file's six speaker lines that ends with a dash (सूत उवाच, सञ्जय उवाच and युधिष्ठिर उवाच have none), which suggests it was attached to the wrong verse. The quote is from the en line of the unit, because the deva line itself is shorter than fifteen characters.
- `vishnu/bhagavata/0113_vidura_advice_dhrtarastra_gandhari_go.txt` · verse 30 · en: पितरौ here is the two elders, Dhṛtarāṣṭra and Vidura: verse 33 calls the same pair पितृव्यौ ('those two uncles'), and verse 50 says Dhṛtarāṣṭra left with his brother and Gāndhārī. Rendering it 'his father and mother' counts Gāndhārī twice, since the daughter of Subala is named beside it. tel (తల్లిదండ్రులను, సౌబలిని) and hi (माता-पिता और सौबली) do the same. The same rendering recurs for पित्रोः at verse 36 ('your parents ... nor what Gāndhārī') and verse 38 ('my parents ... And where has my mother gone') in all three languages. — Fix: and he did not see his two uncles, nor the daughter of Subala. (likewise 'your two uncles' at 36 and 'my two uncles' at 38; tel పితృవ్యులను, hi दोनों पितृव्यों को)
- `vishnu/bhagavata/0113_vidura_advice_dhrtarastra_gandhari_go.txt` · verse 36 · tel: मुषितोऽस्मि means 'I have been deceived' (hi: ठग लिया). The Telugu says 'I was stolen by those great souls', because దొంగిలించు takes the stolen thing as its object. It reads as a word-for-word rendering of the English 'robbed'. — Fix: ఆ మహాత్ములచే నేను వంచింపబడితిని.
- `vishnu/bhagavata/0119_pariksit_vow_fasting_arrival_suka.txt` · verse 2 · deva: Two words are run together: निष्कृतायमे is not a word. It is the dative निष्कृताय followed by मे, and all three meanings translate the मे ('my sin', నా పాపమునకు, मेरे पाप की). The syllables recited are unchanged, but the line shows a form that does not exist. The iast line carries the same fault (agha-niṣkṛtāyame). The Recension note lists the spaces put right in this file and this one is not among them. — Fix: तदस्तु कामं त्वघ-निष्कृताय मे (iast: tv-agha-niṣkṛtāya me)
- `vishnu/bhagavata/0320_many_kinds_beings_created_brahma.txt` · verse 36 · deva: The hyphen stands after सु, so the reciter is shown अमलासु as one word (a locative plural) followed by शिखा-समूहः. The सु belongs to the next word (सु-शिखा, fine hair), and the file's own meaning reads it so ('the mass of your hair is pure and fine'). The Recension note records that the print's undivided string was kept; it does not record this hyphen. The iast line carries the same break (amalāsu-śikhā-samūhaḥ).
- `vishnu/bhagavata/0509_bharata_born_brahmana_family.txt` · verse 18 · en: The text is हन्तु-कामेवेदं, 'as if wishing to destroy this (idam)'. idam is neuter singular and cannot mean the men, who are plural and whom she does in fact kill in the next clause; it means this world. The meaning turns it into 'them'. tel (వారిని చంపగోరినట్లు) and hi (उन्हें मार डालना चाहती सी) do the same.
- `vishnu/bhagavata/1013_delusion_brahma_end.txt` · verse 50 · en: The text has svakārthānām, 'of the wishes (artha) of their own people'. artha does not mean world, and nothing in the verse speaks of worlds. tel (తమ తమ లోకములను) and hi (अपने-अपने लोकों के) carry the same word. — Fix: they seemed to create and to protect the wishes of their own devotees (tel and hi to match)
- `vishnu/bhagavata/1013_delusion_brahma_end.txt` · verse 57 · en: The compound is atan-nirasana-mukha-brahmaka-mitau: he is known through the brahmaka, the Vedic texts, which proceed by denying what he is not. There is no word for 'and the others', and brahmaka is not the god Brahmā, who in this verse is the one who cannot see. tel (బ్రహ్మ మొదలైనవారు) and hi (ब्रह्मा आदि) say the same.
- `vishnu/bhagavata/1016_lord_grace_kaliya.txt` · verse 34 · en: The Sanskrit says only that this embodied one has the state of a serpent (yad dandaśūkatvam amuṣya dehinaḥ), which is given as the reason. It does not say that the serpent nature is removed. The clause is added, and tel (అది ఇందుచే తొలగిపోయెను) and hi (वह इससे दूर हो गया) add it too.
- `vishnu/bhagavata/1016_lord_grace_kaliya.txt` · verse 38 · en: yad-icchataḥ refers back to the dust of the feet of verses 36 and 37: the serpent has obtained that which is hard for others to obtain, and by the wish for which fortune (vibhavaḥ) comes before an embodied being who wanders in saṁsāra. The meaning turns the clause into the thing obtained and glosses vibhavaḥ as 'your own presence', which the verse does not say. tel (నీ ప్రత్యక్ష దర్శనము) and hi (आपका प्रत्यक्ष दर्शन) do the same.
- `vishnu/bhagavata/1054_defeat_sisupala_allied_kings_rukmi.txt` · verse 34 · iast: The speaker line directly above this line in the iast reads śrīśukauvāca. The Recension note records that the deva श्रीशुकउवाच is left as printed, but in the iast the missing space turns ka + u into the diphthong au, so a reader of the iast says śukau-vāca. Verses 1 and 50 have śrī-śuka uvāca. — Fix: iast: śrīśuka uvāca (the deva may stay as the note rules)
- `vishnu/bhagavata/1054_defeat_sisupala_allied_kings_rukmi.txt` · verse 42 · en: The en, tel and hi make सर्वभूतेषु दुर्हृदाम् the owners of the view, so that Balarāma tells Rukmiṇī her thinking is that of people hostile to all beings. In a speech that calls her साध्वि and शुचिस्मिते this is unlikely. The genitive more naturally names those for whom she wishes good (her brother and his side), set against सुहृदाम्, with सदाभद्रं divided as सदा अभद्रम्. I remember the verse being explained in that way, but nothing in the file settles it.
- `vishnu/bhagavata/1059_deliverance_bhaumasura_lord_marriage_sixteen.txt` · verse 1 · en: येन is a relative pronoun, not a question word. It describes Bhauma: 'Bhauma, by whom those women had been held captive'. The en, tel (ఎవరు బంధించి ఉంచిరి?) and hi (किसने बंदी बनाकर रखा था?) make the King ask a second question, who held the women, which the verse does not ask. — Fix: The King said: Tell me how the blessed Lord killed Bhauma, by whom those women had been held captive. Tell me this feat of the bearer of the Śārṅga bow.
- `vishnu/bhagavata/1059_deliverance_bhaumasura_lord_marriage_sixteen.txt` · verse 8 · en: The second half follows directly on व्यनदत् (he roared), and स ... महान् is most naturally that great roar, which filled earth, sky and the quarters and covered the shell of the universe. The en, tel and hi instead say that Mura himself grew great and filled the universe, which does not fit the next verses, where he runs at the Lord and falls into the water. I also remember the commentary taking it as the sound.
- `vishnu/bhagavata/1059_deliverance_bhaumasura_lord_marriage_sixteen.txt` · verse 43 · en: अनपायी is nominative singular and describes the Lord: he stayed in their houses without ever leaving them. It cannot agree with the locative plural गृहेषु. The en, tel and hi make it 'houses which never decayed', and also add 'beyond thought' to the houses, though अतर्क्यकृत् is used once and of the Lord. The point of the verse, that he was always present in every house, is lost. — Fix: He, who does what cannot be thought, stayed in their houses without ever leaving them, houses which had no equal and nothing higher.
- `vishnu/bhagavata/1059_deliverance_bhaumasura_lord_marriage_sixteen.txt` · header · header: The Title says sixteen thousand one hundred. Verse 33 of this adhyāya gives the number as षट्सहस्राधिकायुतम्, ten thousand and six thousand more, and the en there says so. The text of this file does not bear out the extra hundred.
- `vishnu/narayaniyam/042_dasakam_42_shakatasura_vadha.txt` · verse 5 · en: कस्को and कौतस्कुत are masculine nominatives agreeing with एष विस्मयः: what is this wonder, and from where has it come, that the great cart is broken. The next line (न कारणं किञ्चिदिह) confirms that the people are asking for the cause. The English, Telugu (ఇతడు ఎవడు, ఎట్టివాడు) and Hindi (यह कौन है, कैसा है) turn it into three questions about a person, and "of what sort" has no word behind it.
- `vishnu/narayaniyam/081_dasakam_81_subhadra_harana_narakasura_vadha.txt` · verse 1 · en: The meaning cites the source volume's commentary. The same sentence is in tel (ఈ గ్రంథముయొక్క వివరణము చెప్పుచున్నది) and hi (इस ग्रन्थ की अपनी व्याख्या कहती है). Sourcing does not belong in a reader field. — Fix: State the fact without the attribution ("it was built by Viśvakarmā"), or drop the clause, in all three languages.
- `vishnu/narayaniyam/081_dasakam_81_subhadra_harana_narakasura_vadha.txt` · verse 9 · en: The meaning cites the source volume's Hindi commentary. The same sentence is in tel (ఈ గ్రంథముయొక్క వివరణము చెప్పుచున్నది) and hi (इस ग्रन्थ की व्याख्या कहती है). Sourcing does not belong in a reader field. — Fix: Say "The tree was taken at Satyabhāmā's asking." without the attribution, or drop the sentence, in all three languages.
- `vishnu/narayaniyam/081_dasakam_81_subhadra_harana_narakasura_vadha.txt` · header · header: The Blurb says the daśaka ends with the journey to heaven and the quarrel with Indra. That is verse 9. Verse 10 follows: the tree is planted at Satyabhāmā's house, the sixteen thousand are married, Nārada sees the Lord in every house, and ten sons are born to each. The Blurb leaves all of that out.


---

## 4. The lint's findings, ruled

The lint reported 109 high findings and 37 structural ones. Agents ruled on 167 rows: 57 false-positive, 48 iast-wrong, 23 deva-wrong, 16 both, 13 real-other, 10 needs-witness.

### The Devanāgarī is wrong — 23

- `Subrahmanya/06_kandar_shashthi_kavacam.txt` · verse 145 ¦ section: Nūl · deva-akshara
  - Text: `ऎलियुं करडियुं इनित्तॊडर्ंदोड`
  - The deva puts an anusvāra after a virāma (र्ं), which cannot be shaped or read. The iast has rnd. The deva also has त्त where the iast has one t.
  - Fix: इनित्तॊडर्न्दोड; the single or double t needs witness

- `Subrahmanya/06_kandar_shashthi_kavacam.txt` · verse 205 ¦ section: Nūl · deva-akshara
  - Text: `बालन् देवरायन् पगर्ंददै`
  - The deva puts an anusvāra after a virāma (र्ं), which cannot be shaped or read. The iast has pagarndadai.
  - Fix: पगर्न्ददै

- `Subrahmanya/06_kandar_shashthi_kavacam.txt` · verse 160 ¦ section: Nūl (inside the 44-unit row) · iast
  - Text: `मण्णाळरशरुं मगिऴंदुऱ वागवुं`
  - The deva writes ऴं, which reads ḻaṁ and adds a vowel. The iast has magiḻnduṟa with no vowel between ḻ and n. The same spelling is in verses 60, 200 and 215.
  - Fix: मगिऴ्न्दुऱ, and likewise in verses 60, 200 and 215

- `Subrahmanya/06_kandar_shashthi_kavacam.txt` · verse 170 ¦ section: Nūl (inside the 44-unit row) · iast
  - Text: `काऱ्त्तुद्देवर्गळ् कडुंजिरै विडुत्ताय्`
  - The deva begins काऱ्त्तु, with ऱ् before त्त. The iast has kāttu, and the English meaning is "you protected", which is kāttu.
  - Fix: कात्तुद्देवर्गळ्, to be confirmed against a Tamil print

- `devi/dasamahavidya/13_tripura_bhairavi_stotram.txt` · verse 7 · iast
  - Text: `आश्रित्यवाग्भव भवाम्श्चतुरः`
  - The deva writes म् with a virāma before श. The sandhi of -ān before c gives an anusvāra, as the iast has it (bhavāṁścaturaḥ).
  - Fix: भवांश्चतुरः

- `devi/durga/10_durga_kavacam_brahmandamohanam.txt` · verse 19 ¦ section: Phalaśruti · iast
  - Text: `जीवन्मुक्तो भवेत्सोऽपि सर्वसिद्धीश्वरीश्वरि`
  - The deva reads सर्वसिद्धीश्वरीश्वरि. The iast, the English note, the Telugu and the Hindi all read sarvasiddhīśvareśvari. The other differences in this row are word spacing only.
  - Fix: सर्वसिद्धीश्वरेश्वरि if the source print agrees; needs witness

- `devi/goda/02_tiruppavai.txt` · verse 5 ¦ section: Pāsuram (inside the 30-unit row) · iast
  - Text: `தூய பெருனீர் யமுனை த்துறைவனை,`
  - The Tamil writes ன inside a word where the same word elsewhere in the file has ந: பெருனீர் here and செங்கழுனீர் in verse 14, against நீர் in verses 1 and 3. In verse 3 the word peru is spelled பெறு in one line and பெரு three lines later. Verses 1, 9 and 10 have கொடுன் and பெருன் before த. These look like the marks of a machine-made Tamil page.
  - Fix: needs witness: a Tamil print of the Divya Prabandham

- `devi/goda/04_naacciyar_tirumozhi.txt` · whole file (143 units) · iast
  - Text: `ைத ஒரு த ங்களும் தைர வ ளக்க த்,`
  - The lint cannot read Tamil script, and the header records that the deva field holds Tamil. But the Tamil itself is broken in every one of the 143 units. The vowel signs ெ ே ை stand before their consonant 1,608 times, in 140 units. The sign ி is missing about 800 times and a gap is left in its place (த ங்களும் for திங்களும்). The header mentions only the order of ொ and ோ. The verse cannot be read or recited from this field.
  - Fix: Replace the Tamil from a clean Unicode source. The missing ி cannot be restored by rule. Needs witness.

- `devi/lakshmi/15_mahalakshmyashtakam_indrakrutam.txt` · verse 5 ¦ section: Stotram · iast
  - Text: `योगजे योगसम्भूते महालक्ष्मि नमोऽस्तु ते ॥ [योगज्ञे]`
  - The deva prints a variant in square brackets after the closing daṇḍa. The iast does not have it, and the header says the variant was kept out of the text. The Telugu and Hindi meanings also tell the reader that the source has a variant.
  - Fix: Remove [योगज्ञे] from the deva, or print it in the house form in both fields: योगजे(योगज्ञे), yogaje(yogajñe). Needs ruling.

- `devi/lalita/14_saundarya_lahari.txt` · verse 21 ¦ section: Ānandalaharī · iast
  - Text: `तटिल्लेखातन्वीं तपनशशिवैश्वानरमयीं`
  - The deva writes the word for lightning with ट. The word is तडित्, as the iast has it (taḍillekhā), and the English meaning is "a streak of lightning".
  - Fix: तडिल्लेखातन्वीं

- `devi/lalita/14_saundarya_lahari.txt` · verse 40 ¦ section: Ānandalaharī · iast
  - Text: `तटित्त्वन्तं शक्त्या तिमिरपरिपन्थिस्फुरणया`
  - The same fault as verse 21. The deva writes तटित् with ट; the iast has taḍittvantaṁ and the English meaning is lightning.
  - Fix: तडित्त्वन्तं

- `devi/lalita/14_saundarya_lahari.txt` · verse 51 ¦ section: Saundaryalaharī proper · iast
  - Text: `सखीषु स्मेरा ते मयि जननी दृष्टिः सकरुणा ॥`
  - The deva has जननी with long ī and the iast janani. The śikhariṇī line needs a light eleventh syllable, and the English meaning is the vocative "O Mother". Both need the short i.
  - Fix: मयि जननि दृष्टिः

- `devi/lalita/17_rajarajeshvari_kavacham.txt` · verse 49 · iast
  - Text: `स[का]माकर्षणरूपाऽव्यात् सदाऽऽकर्षणकर्मणि ।`
  - The deva keeps the source editor's correction mark inside the word: स[का]मा. It cannot be recited as printed. The iast and the English meaning read kāmākarṣaṇa.
  - Fix: कामाकर्षणरूपाऽव्यात्, with the source's स recorded in the Recension note

- `devi/lalita/17_rajarajeshvari_kavacham.txt` · verse 102 · iast
  - Text: `इदं कवचमज्ञात्वा यो जपेत् सुन्दरी पराम् ।`
  - The deva has सुन्दरी without an anusvāra. It is the object of japet and goes with पराम्, so the accusative सुन्दरीं is needed, as the iast has it.
  - Fix: सुन्दरीं पराम्

- `devi/lalita/17_rajarajeshvari_kavacham.txt` · verse 127 · iast
  - Text: `हयमेधफलं तस्य भवत्येव संशयः ।`
  - The deva has lost the word न. The quarter-verse has seven syllables instead of eight, and it now says there is doubt. The iast and all three meanings read "na saṁśayaḥ", there is no doubt.
  - Fix: भवत्येव न संशयः

- `devi/lalita/17_rajarajeshvari_kavacham.txt` · verse 142 · iast
  - Text: `शान्ति चैव प्रयच्छन्ति रक्षन्ति पुत्रवत् सदा ।`
  - The deva has शान्ति without an anusvāra. It is the object of prayacchanti, so the accusative शान्तिं is needed, as the iast has it.
  - Fix: शान्तिं चैव

- `devi/lalita/25_tripurasundari_vijaya_stavah.txt` · verse 9 ¦ section: Vijaya Stavaḥ · iast
  - Text: `हन्तुं दानवपुङ्गवम् रणभुवि प्रोच्चण्डभण्डाभिधं`
  - The deva writes म् with a virāma before र inside the line. Before a consonant the final m becomes an anusvāra, as the iast has it and as the same line writes हन्तुं.
  - Fix: दानवपुङ्गवं रणभुवि

- `devi/nadi/04_sri_godavari_ashtakam.txt` · verse 8 · iast
  - Text: `यतियमीट्सेविता विश्वविता ॥`
  - The deva reads विश्वविता and the iast viśvavittā. The sragdharā line needs a heavy syllable there, and the English meaning is "known throughout the universe", which is vittā.
  - Fix: विश्ववित्ता

- `guru/01_guru_paduka_stotram.txt` · verse 6 · iast
  - Text: `जाड्याब्धि-संशोषण-वाडवाभ्याम्`
  - The third pāda ends in म् before नमो, in the middle of the half-verse. Every other odd pāda in the hymn writes the anusvāra there (verse 7, भक्तिदाभ्यां), and the iast of this verse does too. Spelling only.
  - Fix: जाड्याब्धि-संशोषण-वाडवाभ्यां

- `guru/07_yatiraja_vimsati.txt` · verse 6 ¦ section: Yatirāja Viṁśati · iast
  - Text: `निष्ठां ममात्र वितरादय यतीन्द्रनाथ`
  - The deva prints वितरादय, which gives the pāda fifteen syllables; vasantatilakā has fourteen. The iast vitarādya (vitara adya, grant today) scans, and all three meanings have today.
  - Fix: निष्ठां ममात्र वितराद्य यतीन्द्रनाथ ।

- `rama/05_ramacandra_stuti.txt` · verse 6 · iast
  - Text: `अनूपरूपभूपतिं नतोऽहमूर्विजापतिं`
  - The deva has अहमूर्विजा with long ū; the iast has urvijā. All three meanings give the earth-born one, Sītā, and the word for earth is urvī with a short u. The syllable is heavy either way, so the metre does not decide.
  - Fix: अनूपरूपभूपतिं नतोऽहमुर्विजापतिं

- `veda/taittiriya/01_purusha_suktam.txt` · verse 9 ¦ section: Puruṣa Sūktam · iast
  - Text: `ब॒र्हिषि॒ प्रौक्षन्न्॑`
  - The deva doubles the final न् (प्रौक्षन्न्) before a pause; the iast has praukṣan. No sandhi doubles n there, and ten pūjā files of the corpus that carry this ṛc print प्रौक्षन्॑. The doubled letter is on the cached source page, so it was lifted faithfully.
  - Fix: प्रौक्षन्॑, as puja/smarta/22, 24, 27, 32, 36, 40, 43, 47, 48 and 54 print it. Needs ruling, since an accented line is lifted and not retyped.

- `veda/taittiriya/06_gayatri_mala_mantrah.txt` · verse 9 ¦ section: गायत्रीमाला · iast
  - Text: `तीक्ष्णद॒ग्म्ष्ट्राय॑ धीमहि`
  - The deva writes the nasal as ग्म् (ग्, then म्), which is not a possible spelling; the next line of the same unit writes it ग्ं (नारसिग्ंहः), and puja/smarta/40 prints this mantra with तीक्ष्ण-द॒ग्ंष्ट्राय॑. The fault is on the cached source page and is the same one the header of puja/smarta/48 corrected in आयूग्ं॑षि. The iast daṁṣṭrāya is sound.
  - Fix: तीक्ष्णद॒ग्ंष्ट्राय॑ धीमहि, with the accent left on its syllable. Needs ruling and a line in the Recension note.

### The IAST is wrong — 48

- `Subrahmanya/06_kandar_shashthi_kavacam.txt` · verse 5 ¦ section: Nūl · iast
  - Text: `pādamiraṇḍil paṉmaṇic cadaṅgai`
  - The iast writes ṉ in paṉmaṇic. The header says Tamil ன and ந are both written n throughout, and the deva has न्. The same unit writes vēlōn with plain n.
  - Fix: panmaṇic, or a ruling that the iast may keep ṉ

- `Subrahmanya/06_kandar_shashthi_kavacam.txt` · verse 10 ¦ section: Nūl · iast
  - Text: `kaiyil vēlāl eṉaikkākkaveṉṟu vandu`
  - The iast writes ṉ twice in one word. The header says n throughout, and the deva has न. The next lines write vēlāyudhanār and mayilōn with plain n.
  - Fix: enaikkākkavenṟu, or a ruling that the iast may keep ṉ

- `Subrahmanya/06_kandar_shashthi_kavacam.txt` · verse 30 ¦ section: Nūl · iast
  - Text: `nilai peṭreṉmun nittamuṁ oḷiruṁ`
  - uyyoḷi, kiḷaroḷiyaiyuṁ and oḷiruṁ are the lint reading ळ as ḻ and are correct. peṭreṉmun writes ṉ where the header says n throughout and the deva has न्.
  - Fix: peṭrenmun, or a ruling that the iast may keep ṉ

- `ayyappa/03_dharma_sastha_ashtakam_1.txt` · verse 4 · iast
  - Text: `hastāmbujairaviratam nijabhaktahaṁse-ṣvṛddhiṁ`
  - The deva has an anusvāra (हस्ताम्बुजैरविरतं) and the iast writes m before n. The corpus writes the anusvāra as ṁ.
  - Fix: hastāmbujairavirataṁ

- `ayyappa/11_dharma_sastha_stuti_dasakam.txt` · verse 3 · iast
  - Text: `mānamralokaharinandanamāśraye`
  - The deva ends हरिनन्दनमाश्रयामि and the iast ends -māśraye. The vasantatilakā line needs 14 syllables; the iast gives 13. Verse 2 ends on the same word, āśrayāmi, in both fields.
  - Fix: mānamraloka harinandanamāśrayāmi

- `devi/durga/39_vedokta_ratri_suktam.txt` · verse none ¦ section: Pādaṭippaṇī (footnote 2) · field-script
  - Text: `2—ṛgveda॰ maṁ॰ 10 sū॰ 127 mantra 1 se 8 tak ¦`
  - The iast carries the Devanāgarī abbreviation sign ॰ three times. The unit is a printed page footnote in Hindi, and its English meaning speaks of the page it was printed on.
  - Fix: ṛgveda. maṁ. 10 sū. 127 mantra 1 se 8 tak ¦

- `devi/durga/46_saptashati_samputa_mantra.txt` · verse none ¦ section: Upodghātam (heading line) · iast
  - Text: `saptaśatīke kuch siddha sampuṭa-mantra`
  - A Hindi heading. The iast writes कुछ as kuch here, but the next unit writes the same word as kucha and keeps the final a in every other Hindi word.
  - Fix: kucha

- `devi/durga/46_saptashati_samputa_mantra.txt` · verse 20 ¦ section: Sampuṭa-Mantras · iast
  - Text: `(20) saba prakāraké kalyāṇake liye`
  - A stray acute accent on the last letter of prakāraké. The deva has प्रकारके.
  - Fix: prakārake

- `devi/gayatri/08_gayatri_lahari.txt` · verse 20 · iast
  - Text: `na candro naivemā nabhasi vitatā tārakagaṇāḥ`
  - The deva reads नैवेमे (na eva ime) and the iast naivemā. The word goes with tārakagaṇāḥ, which is masculine plural, so ime is the form that agrees. The metre is the same either way.
  - Fix: naiveme

- `devi/goda/02_tiruppavai.txt` · verse 10 ¦ section: Pāsuram (inside the 30-unit row) · iast
  - Text: `tōRruṃ unakkē perun tuyil tān tantānō,`
  - The roman field writes Tamil ற்ற three ways in this one verse: RR in nōRRu, rr in mārramuṃ and Rr in tōRruṃ.
  - Fix: one spelling for ற்ற; needs ruling

- `devi/lakshmi/06_sri_suktam.txt` · whole file (17 units) · iast
  - Text: `sarvamaṅgaḻa māṅgaḻye śive sarvārtha sādhike ¦`
  - Nine of the 17 are one notation: the deva marks the nasalised semivowel (-लँ, -यँ, -वँ) and the iast, built from the source's roman page, does not. One (īśvarīg̍ṁ) is the lint itself. The rest are real. The iast writes ḻ where the deva has ल in five words, in verse 13 and three later units. It writes m for the nasal in varṣa̎mtu̠, roha̎mtu and śa̠tasa̎mvatsa̠ra. In verse 12 it writes āpa̍-ssṛ̠jantu̍ where the deva has a visarga.
  - Fix: l for ḻ in the five words; n in varṣantu and rohantu, ṁ in śatasaṁvatsara; the ss against the visarga needs ruling

- `devi/lakshmi/07_sriguna_ratnakosha.txt` · verse 8 ¦ section: Stotram · iast
  - Text: `anāghrātāvadhyaṁ bahuguṇaparīṇāhi manaso`
  - The deva reads अनाघ्रातावद्यं (avadya, a fault) and the iast -avadhyaṁ. The English meaning is "untouched by any fault".
  - Fix: anāghrātāvadyaṁ

- `devi/lakshmi/17_lakshmi_lahari.txt` · verse 18 · iast
  - Text: `asatkhyātivyākhyādhikacaturimākhyātamahiman`
  - The deva ends the compound in -महिमा, the nominative that agrees with saraṇiḥ. The iast ends it in -mahiman, which is the bare stem.
  - Fix: asatkhyātivyākhyādhikacaturimākhyātamahimā

- `devi/lakshmi/20_mahalakshmi_stotram_mahendra_krutam.txt` · verse 21 ¦ section: Stuti · iast
  - Text: `sarvādhikārameva vai prabhāvāṁ ca pratāpakam ¦`
  - The deva reads सर्वाधिकारमेवं (evaṁ) and the iast -meva. All three meanings translate evaṁ, "likewise".
  - Fix: sarvādhikāramevaṁ vai

- `devi/lalita/11_tripurasundari_pancaratna_stotram.txt` · verse 1 ¦ section: స్తోత్రం · iast
  - Text: `campeyapuṣpasuṣamojjvaladivyanāsām ¦`
  - The deva reads चाम्पेय with long ā, the word for the campaka flower. The iast has short a.
  - Fix: cāmpeyapuṣpasuṣamojjvaladivyanāsām

- `devi/lalita/17_rajarajeshvari_kavacham.txt` · verse 100 · iast
  - Text: `pramādādapi deveśi ! śrīguroryathā nādadet ¦`
  - The deva reads श्रीगुरोर्नाम and the iast śrīguroryathā. The English meaning is "the guru's name", which is nāma.
  - Fix: śrīgurornāma nādadet

- `devi/lalita/17_rajarajeshvari_kavacham.txt` · verse 103 · iast
  - Text: `sarvabhūtālaye supte niśāyāmardharātrake ¦¦`
  - The deva keeps the print's doubled consonant, अर्द्ध. The iast writes ardha. The word is the same; only the spelling differs between the fields.
  - Fix: niśāyāmarddharātrake, or अर्ध in the deva; needs ruling

- `devi/lalita/24_rajni_stotram.txt` · verse 5 ¦ section: Stotram · iast
  - Text: `āvirbhavatyaviratam cidacitsvabhāvaṁ`
  - The deva has an anusvāra (आविर्भवत्यविरतं) and the iast writes m before c. The corpus writes the anusvāra as ṁ.
  - Fix: āvirbhavatyavirataṁ

- `devi/main/24_jvalamukhi_stotram_1.txt` · verse 3 · iast
  - Text: `sabindvīnduṁ mando yadi japati bījaṁ tava priyaṁ ¦`
  - The deva ends the line प्रियम् with a full m before the daṇḍa. The iast writes priyaṁ.
  - Fix: tava priyam ¦

- `devi/main/30_mukambika_stotram.txt` · verse 4 ¦ section: Stotram · iast
  - Text: `sandhyārāgasamā'ananāṁ trinayanāṁ sanmānasaiḥ pūjitāṁ`
  - The deva has an avagraha for the long ā of ānanāṁ. The iast writes a short a after the apostrophe. That is not the vowel that was elided, and read as printed it adds a syllable to a line of nineteen.
  - Fix: sandhyārāgasamā'nanāṁ

- `devi/nadi/02_kaveri_stotram.txt` · verse 4 · iast
  - Text: `kadā'haṁ kāveri vimalasalile vītakaluṣo`
  - The deva reads कावेरी with long ī and the iast kāveri. The śikhariṇī line needs a heavy sixth syllable, and the meaning is "in the clear waters of the Kāverī", not an address to her.
  - Fix: kāverī vimalasalile

- `devi/syamala/01_syamala_dandakam.txt` · verse 6 ¦ section: Daṇḍakam · iast
  - Text: `śītāṁśurekhā mayūkhāvali baddha susnigdha`
  - The iast has a short i in mayūkhāvali and in keli (cāru gorocanā paṅka keli) where the deva has ī. The daṇḍaka runs in feet of long-short-long, and both places need the long syllable (khā-va-lī, lī-la-lā); the same unit spells dantāvalī long.
  - Fix: mayūkhāvalī baddha ... paṅka kelī lalāmābhirāme

- `devi/syamala/07_matangi_hrudayam.txt` · verse 13 ¦ section: Hṛdaya Stuti · iast
  - Text: `ahau bhāgyaṁ teṣāṁ tribhuvanamalaṁ vaśyamakhilam`
  - The iast reads ahau where the deva reads अहो. All three meanings give the exclamation (ah, how fortunate); ahau is not that word.
  - Fix: aho bhāgyaṁ teṣāṁ tribhuvanamalaṁ vaśyamakhilam ¦¦

- `ganesha/06_ekadanta_stotram.txt` · verse 18 · iast
  - Text: `yadājñayā'āpaḥ pravahanti nadyaḥ ¦`
  - The deva has the double avagraha (यदाज्ञयाऽऽपः), one long ā. The iast writes the vowel twice (ā'ā), which read as written adds a syllable to an eleven-syllable pāda. The corpus spells this ā'' in 795 places and ā'ā in 8. Spelling only, not a reading.
  - Fix: yadājñayā''paḥ pravahanti nadyaḥ ¦

- `ganesha/08_ganapati_atharvashirsha.txt` · verse 1 ¦ section: Śānti-pāṭha · iast
  - Text: `bhadraṁ paśyema akṣabhiryajatrāḥ ¦`
  - The iast undoes the sandhi (paśyema akṣabhir) where the accented deva prints पश्येमाक्षभिर् as one word; devi/durga/21 transliterates the same mantra paśyemākṣabhir-yajatrāḥ. The header records no such choice. The other difference the lint shows (tuṣṭuvāgṁsas-tanūbhiḥ) is only word spacing and is not a fault.
  - Fix: bhadraṁ paśyemākṣabhir-yajatrāḥ ¦

- `ganesha/08_ganapati_atharvashirsha.txt` · verse 16 ¦ section: Śānti-pāṭha (closing repetition) · iast
  - Text: `bhadraṁ paśyema akṣabhiryajatrāḥ ¦`
  - The closing repetition carries the same fault as verse 1: the iast resolves the sandhi (paśyema akṣabhir) against the deva's पश्येमाक्षभिर्. The tuṣṭuvāgṁsas-tanūbhiḥ difference is word spacing only.
  - Fix: bhadraṁ paśyemākṣabhir-yajatrāḥ ¦

- `ganesha/17_vakratunda_ganesha_kavacham.txt` · verse 2 · iast
  - Text: `heramba rakṣatu ghrāṇaṁ mukhaṁ pātu gajānanaḥ`
  - The iast has heramba where the deva has हेरम्बो. The word is the subject of rakṣatu, so the nominative with sandhi before r is herambo; every other name in the verse stands in the nominative.
  - Fix: herambo rakṣatu ghrāṇaṁ mukhaṁ pātu gajānanaḥ ¦

- `ganesha/30_ganapati_ashtottarashatanama_stotram.txt` · verse 8 ¦ section: Stotram · iast
  - Text: `kāminīkāmanākāmamālinīkelilalitaḥ ¦`
  - The iast ends the name in -lalitaḥ where the deva has -लालितः. The sixth syllable of this anuṣṭubh pāda must be long, so lālitaḥ is right; ganesha/29 verse 85 has keli-lālitaḥ in the parent sahasranāma, and the tel and hi fields have the long vowel. The en field repeats the short form in its bracket.
  - Fix: kāminīkāmanākāmamālinīkelilālitaḥ ¦

- `ganesha/30_ganapati_ashtottarashatanama_stotram.txt` · name 43 · iast
  - Text: `kāminīkāmanākāmamālinīkelilalitāya`
  - Name 43 repeats the fault of verse 8: the iast has -lalitāya against the deva's -लालिताय. The metre of the verse the name is drawn from requires the long vowel.
  - Fix: kāminīkāmanākāmamālinīkelilālitāya

- `guru/05_jagadguru_ratnamala.txt` · verse 15 ¦ section: mūla v.19 — the Brahmasūtra-bhāṣya · iast
  - Text: `śritagovindamunerāvāptadharmā`
  - The iast has munerāvāpta where the deva has मुनेरवाप्त. The sandhi of muneḥ and avāpta gives a short a, and the metre needs a short syllable there (ne-ra-vā is long-short-long in the even pāda).
  - Fix: śritagovindamuneravāptadharmā

- `guru/05_jagadguru_ratnamala.txt` · verse 21 ¦ section: mūla v.86 — refuge in Guru Śivendra (Paramaśivendra Sarasvatī) · iast
  - Text: `janānāṁ vidurudvaitamatiṁ dvitāṁ dhunānām`
  - The iast reads vidurudvaitamatiṁ where the deva reads विदुरद्वैतमतिं. The meanings say the people come to know the non-dual understanding (vidur advaita-matiṁ); udvaita is not a word.
  - Fix: viduradvaitamatiṁ

- `guru/07_yatiraja_vimsati.txt` · verse 15 ¦ section: Yatirāja Viṁśati · iast
  - Text: `kūrādhināthakathitākhilanaicyapātraṁ ¦`
  - At the end of the half-verse the deva has म् and the iast has ṁ. The neighbouring verses write m before the daṇḍa (verse 16, naicyam ¦). Spelling only.
  - Fix: kūrādhināthakathitākhilanaicyapātram ¦

- `hanuman/02_hanuman_chalisa.txt` · verse 5 ¦ section: चौपाई · iast
  - Text: `mahāvīra vikrama bajarangī ¦`
  - The iast writes a plain n before g. Everywhere else in this file the nasal before a velar is ṅ, including the rhyme word of the same couplet (saṅgī).
  - Fix: mahāvīra vikrama bajaraṅgī ¦

- `hanuman/09_hanumadashtakam.txt` · verse 4 · iast
  - Text: `kālamahārasanormanipīḍitamuddhara dīnamananyagatiṁ māṁ`
  - The iast reads rasanormani where the deva reads रसनोर्मिनि. The meanings give the waves (ūrmi) of the tongue of Time; ormani is not a form.
  - Fix: kālamahārasanorminipīḍitamuddhara dīnamananyagatiṁ māṁ

- `krishna/12_gopi_gitam.txt` · verse 8 ¦ section: Gōpī Gītam · iast
  - Text: `vidhikarīrimā vīra muhyatīradharasīdhunā'āpyāyayasva naḥ`
  - The deva has the double avagraha (सीधुनाऽऽप्याययस्व), one long ā. The iast writes ā'ā, which read as written gives the last pāda twelve syllables in place of eleven. The iast also drops the pāda-break hyphen the deva carries after मुह्यती. Spelling only.
  - Fix: vidhikarīrimā vīra muhyatī-radharasīdhunā''pyāyayasva naḥ ¦¦

- `krishna/32_gopala_sahasranama_stotram.txt` · verse 100 ¦ section: Stotram · iast
  - Text: `kṣīrābdhiśayano dhātā lakṣmīvā~llakṣmaṇāgrajaḥ`
  - The iast holds an ASCII tilde where the deva has the nasalised l (लक्ष्मीवाँल्ल). The tilde is not an IAST letter; the corpus writes this sandhi m̐l, as in bhagavām̐lloka.
  - Fix: kṣīrābdhiśayano dhātā lakṣmīvām̐llakṣmaṇāgrajaḥ¦

- `misc_vedic/02_yama_ashtakam.txt` · verse 3 ¦ section: Stotram · iast
  - Text: `yenāntaśca kṛto viśve sarveṣāṁ jīvinām param`
  - Inside the pāda the iast writes jīvinām with m before param, where the deva has the anusvāra and the word before it in the same line is written sarveṣāṁ. Spelling only.
  - Fix: yenāntaśca kṛto viśve sarveṣāṁ jīvināṁ param ¦

- `navagraha/12_dvadasharya_surya_stuti.txt` · verse 1 · iast
  - Text: `hṛdrogaṁ mama sūryo harimāṇaṁ cā'āśu nāśayatu`
  - The deva has the double avagraha (चाऽऽशु), one long ā. The iast writes ā'ā, which read as written adds two mātrās to the āryā line. Spelling only.
  - Fix: hṛdrogaṁ mama sūryo harimāṇaṁ cā''śu nāśayatu ¦¦

- `shani/03_shani_mrityunjaya_stotram.txt` · verse 17 ¦ section: న్యాస విధానం · iast
  - Text: `saurāye ca namastestu gaṇḍayorvinyasedṛtūn`
  - The iast has saurāye where the deva has सौरये. The meanings give the son of the Sun, Sauri, whose dative is sauraye; saurāye is not a form.
  - Fix: sauraye ca namastestu gaṇḍayorvinyasedṛtūn ¦¦

- `shani/03_shani_mrityunjaya_stotram.txt` · verse 55 ¦ section: న్యాస విధానం · iast
  - Text: `vīrye vibhāvayedviṣṭiṁ namo manyugratejase`
  - The iast has manyugra with short u where the deva has मन्यूग्र. The compound is manyu and ugra, and u with u gives long ū.
  - Fix: vīrye vibhāvayedviṣṭiṁ namo manyūgratejase ¦

- `shani/03_shani_mrityunjaya_stotram.txt` · verse 63 ¦ section: న్యాస విధానం · iast
  - Text: `yamāgnicandrādityakavidhātṝṁśca vibhāvayet`
  - The iast reads candrādityaka (Āditya) where the deva reads चन्द्रादितिक (Aditi). All three meanings name Aditi, and both readings scan, so the meanings side with the deva.
  - Fix: yamāgnicandrāditikavidhātṝṁśca vibhāvayet ¦

- `shiva/08_shiva_raksha_stotram.txt` · verse 7 · iast
  - Text: `nābhiṁ mṛtyuñjayaḥ pātu kaṭiṁ vyāghrājinām baraḥ`
  - A space stands inside the word: vyāghrājinām baraḥ for the deva's single compound व्याघ्राजिनाम्बरः (clothed in a tiger-skin). As written it reads as two words that mean nothing.
  - Fix: nābhiṁ mṛtyuñjayaḥ pātu kaṭiṁ vyāghrājināmbaraḥ ¦¦

- `shiva/10_natarajashtakam.txt` · verse 9 ¦ section: phalaśruti · iast
  - Text: `nāsti punarjaniretī ca dhāma sa śāmbhavamuttamamodakaram`
  - The iast has retī with long ī where the deva has रेति (punarjanir eti, he reaches). The metre runs long-short-short and needs the short syllable, and the meanings have reaches.
  - Fix: nāsti punarjanireti ca dhāma sa śāmbhavamuttamamodakaram ¦¦

- `shiva/13_shri_gangadhara_stotram.txt` · verse 5 · iast
  - Text: `dṛṣṭvā'ānamya viriñciramyanagare pūjāṁ tvadīyaṁ bhajan`
  - The deva has the double avagraha (दृष्ट्वाऽऽनम्य), one long ā. The iast writes ā'ā, which read as written gives the pāda twenty syllables in place of nineteen. Spelling only.
  - Fix: dṛṣṭvā''namya viriñciramyanagare pūjāṁ tvadīyaṁ bhajan

- `shiva/13_shri_gangadhara_stotram.txt` · verse 6 · iast
  - Text: `dharaṇīratham śrutihayam kṛtvā murāriṁ śaram`
  - The iast writes m before ś and before k inside the pāda, where the deva has the anusvāra and the rest of the line is written with ṁ (murāriṁ). Spelling only.
  - Fix: dharaṇīrathaṁ śrutihayaṁ kṛtvā murāriṁ śaram ¦

- `venkateswara/04_venkateswara_mangalasasanam.txt` · verse 9 · iast
  - Text: `kṛpayā'ādiśate śrīmadveṅkaṭeśāya maṅgalam`
  - The deva has the double avagraha (कृपयाऽऽदिशते), one long ā. The iast writes ā'ā, which read as written gives the anuṣṭubh pāda nine syllables. Spelling only.
  - Fix: kṛpayā''diśate śrīmadveṅkaṭeśāya maṅgalam ¦¦

- `vidhi/taittiriya/01_krishna_yajurveda_sandhyavandanam.txt` · unit 12 ¦ section: Punar-mārjana · iast
  - Text: `dadhikrāvṇo'kāriṣaṁ jiṣṇoraśvasya vājinaḥ`
  - The iast elides the a with an avagraha, but the deva prints the अ in full (द॒धि॒क्राव्णो॑अकारिषं) and the Vedic pāda needs it to make eight syllables. The other corpus copies of this mantra write dadhikrāvṇo akāri- or dadhikrāvṇoakāri-; this is the only one with the avagraha.
  - Fix: dadhikrāvṇo akāriṣaṁ jiṣṇoraśvasya vājinaḥ ¦

- `vishnu/25_vishnu_sahasranama_stotram.txt` · verse 156 ¦ section: Stotram · iast
  - Text: `śrīdharaḥ śrīkaraḥ śreyaḥ śrīmā~llokatrayāśrayaḥ`
  - The iast holds an ASCII tilde where the deva has the nasalised l (श्रीमाँल्लोक). The tilde is not an IAST letter; the corpus writes this sandhi m̐l.
  - Fix: śrīdharaḥ śrīkaraḥ śreyaḥ śrīmām̐llokatrayāśrayaḥ ¦¦

### Both are wrong — 16

- `Subrahmanya/06_kandar_shashthi_kavacam.txt` · whole file (44 units) · iast
  - Text: `maindan vēṇḍuṁ varamagiḻandudavuṁ`
  - 19 of the 44 units differ only by the lint reading ळ as ḻ, or by the iast writing ṉ. In the other 25 the two fields really disagree. The iast has s where the deva has श in about twelve words (seppaḻaguḍaiya, silamboli, seyyān). The deva drops a virāma in मगिऴंदु four times, where the iast has magiḻndu. Single words differ in verses 40, 60, 65, 80, 130, 145, 155, 170, 175, 190, 200, 210 and 225.
  - Fix: needs witness: a Tamil-script print to settle each word; separate rulings follow for the clearest

- `devi/lakshmi/18_lakshmi_gadyam.txt` · passage 10 ¦ section: Gadya (after Śloka 5) · field-script
  - Text: `(...long chain of further compound epithets describing her face, brow, eyes, cheeks, ears and ornaments...)`
  - The middle of this prose passage was left out, and an English note stands in its place in both the deva and the iast. The English meaning says the prose continues at very great length in the source. The header calls the file the full text.
  - Fix: needs witness: transcribe the omitted part from the source

- `devi/lalita/36_lalita_sahasranama_stotram.txt` · verse 373 (extra) · dup-unit
  - Text: `तारा नायक शेखरां स्मित-मुखी मापीन वक्षोरुहाम् ।`
  - Extra finding, not a lint row. In the closing copy of the dhyāna a space cuts the word wrongly, in deva and in iast alike: मापीन is not a word. Unit 85 has the same line as स्मित-मुखीमापीन-वक्षोरुहाम्.
  - Fix: स्मित-मुखीमापीन-वक्षोरुहाम् / smita-mukhīm-āpīna-vakṣoruhām, as in unit 85

- `devi/lalita/36_lalita_sahasranama_stotram.txt` · verse 374 (extra) · dup-unit
  - Text: `अणिमादिभि रावृतां मयूखैरहमित्येव विभावये भवानीम् ॥`
  - Extra finding, not a lint row. A space cuts the word wrongly, in deva and in iast alike: रावृतां is not a word. Unit 86 has अणिमादिभिरावृतां.
  - Fix: अणिमादिभिरावृतां / aṇimādibhir-āvṛtāṁ, as in unit 86

- `devi/lalita/36_lalita_sahasranama_stotram.txt` · verses 87 and 375 (extra) · dup-unit
  - Text: `सर्वालङ्कार युक्तां सतत मभयदां भक्त-नम्रां भवानीं`
  - Extra finding, not a lint row. A space cuts the word wrongly in both copies of this verse, in deva and in iast alike: मभयदां is not a word. The words are सततम् and अभयदाम्.
  - Fix: सततमभयदां / satatam-abhayadāṁ in units 87 and 375

- `devi/lalita/36_lalita_sahasranama_stotram.txt` · verse 376 (extra) · dup-unit
  - Text: `जपा-कुसुम भासुरां जप-विधौ स्मरे दम्बिकाम् ॥`
  - Extra finding, not a lint row. A space cuts the word wrongly, in deva and in iast alike: दम्बिकाम् is not a word. The two copies of this verse also read differently: unit 88 has स्मराम्यम्बिकाम् and this unit has स्मरेदम्बिकाम्.
  - Fix: Join as स्मरेदम्बिकाम् / smared-ambikām. The difference from unit 88 needs ruling.

- `devi/meenakshi/09_meenakshi_panchadashi_stotram.txt` · verse 8 · iast
  - Text: `कोऽहं ब्रूहि महेश्वरोहं इति वा त्वं वाहमेवाम्बिके`
  - The deva writes an anusvāra before a vowel (महेश्वरोहं इति) and the iast writes m. Both fields leave out the avagraha of maheśvaro'ham, though the same line writes कोऽहं with one.
  - Fix: महेश्वरोऽहमिति; maheśvaro'ham iti

- `devi/nadi/03_narmadashtakam.txt` · verse 8 ¦ section: Aṣṭakam · iast
  - Text: `अहो धृतं स्वनं श्रुतं महेशिकेशजाटटे`
  - The deva ends the line -जाटटे and the iast -jaṭate. The metre runs short-long throughout and needs the long ā, so the iast does not scan. Neither form is a word, and the English meaning passes over it. I remember the line as ending महेशकेशजातटे, on the bank of the river born of Maheśa's hair, but that is memory and not a witness.
  - Fix: needs witness

- `ganga/05_ganga_kavacam.txt` · verse 6 (extra) · numbering
  - Text: `मम सकल-पाप-क्षय-पूर्वकं मोक्ष-साधने जपे विनयोगः ॥`
  - Extra finding, not a lint row. The viniyoga formula ends विनयोगः, in deva and in iast alike. The word of the formula is विनियोगः, as some 130 files of the corpus have it, and the en: translates it as 'its application'. Only this file and ganga/11 have the short form.
  - Fix: विनियोगः / viniyogaḥ; needs ruling, because the file says it reproduces its single source without change

- `hanuman/02_hanuman_chalisa.txt` · verse 43 ¦ section: दोहा · iast
  - Text: `maṅgaḷa mūrati rūpa`
  - The mismatch the lint reports is not one: maṅgaḷa is this file's own transliteration of मंगळ, and the lint expects ḻ for ळ. The real fault is the letter itself. Hindi has no ळ; this is the only one in the file, the file's own hi field writes मंगलमय, and the Gītā Press copy (hanuman/32) prints मंगल.
  - Fix: मंगल मूरति रूप / maṅgala mūrati rūpa. Needs ruling, because the base page may itself print ळ.

- `rama/valmiki_yuddhakanda/074_sarga_074_hanuman_brings_herb_mountain.txt` · verse 3 · deva-akshara
  - Text: `यदार्यपुत्रौ ह्ावशौ विषण्णौ`
  - ह्ा is a virāma followed by a vowel sign, which is not a possible akṣara; the iast made from it reads hvaśau, which is not a word. The upajāti pāda needs two light syllables and then śau here, and the meanings have helpless (avaśau). One of the cached Gītā Press scans reads ह्यवशो at this place.
  - Fix: यदार्यपुत्रौ ह्यवशौ विषण्णौ, with the iast regenerated (hyavaśau). Check the page before changing.

- `vidhi/taittiriya/07_tarpana_vidhi.txt` · unit 11 ¦ section: The father's line · deva-akshara
  - Text: `असुं॒-ँय ई॒युर॑ वृ॒का`
  - The candrabindu stands after the hyphen and before य, so it has no letter to sit on and will show as a dotted circle. The iast copies it as m̐ before y (asuṁ-m̐ya). In unit 22 of this file the same notation puts the mark after its consonant (तेषां॒-वँसि॑ष्ठा). The orphan is on the cached source page and was lifted faithfully.
  - Fix: असुं॒-यँ by the file's own pattern. Needs ruling, since an accented line is lifted and not retyped.

- `vidhi/taittiriya/07_tarpana_vidhi.txt` · unit 22 ¦ section: Closing · deva-akshara
  - Text: `ए॒तस्मि॑न् ँलो॒केस्थ`
  - First of four places in this mantra where a candrabindu follows a space and so has no letter to sit on (न् ँलो॒के); it will show as a dotted circle, and the iast copies it as a word beginning with m̐ (etasmin m̐lokestha). The mark belongs to the nasalised l of the sandhi. The form is on the cached source page. This site also runs लो॒के and स्थ together.
  - Fix: Needs ruling on how the nasalised l is to be written (the lint itself accepts न्ँ and ल्ँ); apply it at all four places.

- `vidhi/taittiriya/07_tarpana_vidhi.txt` · unit 22 ¦ section: Closing · deva-akshara
  - Text: `ये᳚-ऽस्मिन् ँलो॒के मा-न्`
  - Second of the four places: the candrabindu follows a space (ऽस्मिन् ँलो॒के) and has no base letter. The iast has ye-'smin m̐loke.
  - Fix: Needs ruling, as at the first place.

- `vidhi/taittiriya/07_tarpana_vidhi.txt` · unit 22 ¦ section: Closing · deva-akshara
  - Text: `ए॒तस्मि॑न् ँलो॒के स्थ`
  - Third of the four places: the candrabindu follows a space (ए॒तस्मि॑न् ँलो॒के स्थ) and has no base letter. The iast has etasmin m̐loke stha.
  - Fix: Needs ruling, as at the first place.

- `vidhi/taittiriya/07_tarpana_vidhi.txt` · unit 22 ¦ section: Closing · deva-akshara
  - Text: `ये᳚-ऽस्मिन् ँलो॒के॑-ऽह`
  - Fourth of the four places: the candrabindu follows a space (ऽस्मिन् ँलो॒के॑-ऽह) and has no base letter. The iast has ye-'smin m̐loke-'ha.
  - Fix: Needs ruling, as at the first place.

### Structure — 13

- `Subrahmanya/02_subrahmanya_bhujanga_prayata_stotram_1.txt` · verse 23 (second, as printed) (extra) · numbering
  - Text: `नियम के अनुसार इसे सुधारे बिना यहाँ चिह्नित किया गया है`
  - Extra finding, not a lint row. The hi: and tel: meanings of the last verse tell the reciter that the third pāda is corrupt and was flagged by rule. That is editorial matter in a reader field. The en: passes over the pāda without a word.
  - Fix: needs ruling: move the remark to the Recension note, which already carries it

- `Subrahmanya/14_kumara_stuti_devakrtam.txt` · file (extra) · numbering
  - Text: `इति श्री-शिव-महा-पुराणे रुद्र-संहितायां कुमार-खण्डे द्वादशोऽध्याये`
  - Extra finding, not a lint row. This file and Subrahmanya/11_kartikeya_stotram.txt are the same five verses from the same base file, under two titles. Neither names the other, DEDUP_AUDIT.md does not list them, and their colophons disagree: twelfth adhyāya here, sixth in file 11.
  - Fix: needs ruling: cross-reference the two and log them in DEDUP_AUDIT.md, or retire one

- `devi/annapurna/08_annapurna_sahasranama_stotram.txt` · header · names
  - Text: `Name count: Entries 998–1001 are the same name, अन्नपूर्णेश्वर्यै, four times`
  - The Name count field gives a remark and no count. The lint read 998 out of the remark. The table itself holds 1001 entries, numbered without a break.
  - Fix: State the count first: 1001 entries, of which 998 to 1001 repeat entry 997.

- `devi/annapurna/08_annapurna_sahasranama_stotram.txt` · names 1-6 and 997-1001 (extra) · names
  - Text: `1 ¦ अन्नपूर्णायै ¦ annapūrṇāyai ¦ She who is full of food ¦ అంనపూర్ణా`
  - Extra finding, not a lint row. In the names table the Telugu writes anusvāra before న and మ where the Devanāgarī has a full conjunct: అంన for అన్న in eleven rows, and జగంమాతా, జంమదా, ఉంమాదినీ, నింననాభీ, భగక్లింనా and others, twenty rows in all. The corpus rule keeps a geminate and a non-homorganic cluster as conjuncts. The same fault stands in the names tables of 21 sahasranāma files, 296 rows by a machine count, among them hanuman/33 (జగంనాథః) and devi/lalita/36 (పుంనాగ).
  - Fix: Restore the conjunct: అన్నపూర్ణా, అన్నదాత్రీ, జగన్మాతా, జన్మదా, ఉన్మాదినీ, నిమ్ననాభీ, భగక్లిన్నా. The table's Telugu column needs regenerating under the rule, in all 21 files.

- `devi/lalita/04_kamakshi_stotram_2.txt` · header (extra) · dup-unit
  - Text: `is not treated as a separate unit, as it carries no independent content.`
  - Extra finding, not a lint row. The Verse count field gives a remark about the colophon and no count. The file holds eleven units: the opening verse and verses 1 to 10.
  - Fix: State the count: 10 numbered verses and one unnumbered opening verse.

- `devi/lalita/14_saundarya_lahari.txt` · header · header
  - Text: `Source/recension: primary text collated from two independently maintained electronic editions`
  - The field is present but its name is written without the spaces round the slash, so tools do not recognise it. The reader view withholds it, so nothing leaks.
  - Fix: Rename the field to 'Source / recension:'.

- `devi/main/15_kamakhya_stotram.txt` · header and second verse 3 (extra) · numbering
  - Text: `This verse carries the number 3 a second time in the Telugu-tradition sources`
  - Extra finding, not a lint row. The en:, tel: and hi: of the second verse 3 tell the reciter about the sources and their readings. The Verse count field gives no count and sends the reader to the recension note, which the reader never sees.
  - Fix: needs ruling: state the count as 19 verses numbered 1 to 18, and move the source remark to the Recension note, which already carries it

- `devi/varahi/03_vasyavarahi_stotram.txt` · header (extra) · dup-unit
  - Text: `23 blocks in total.`
  - Extra finding, not a lint row. The count field says 23 blocks. The file holds 22 units: seven before the stotra, eleven verses, three repeated after it and the closing verse.
  - Fix: 22 blocks in total, unless a block is missing; needs a look at the source

- `hanuman/33_hanumat_sahasranama_stotram.txt` · header · names
  - Text: `Name count: 63–69, would yield markedly fewer.`
  - The Name count field is the tail of a cut sentence and gives no count. The reader view shows it to the reciter as it stands. The table holds 1004 names, as the Sections list also says.
  - Fix: Name count: 1004

- `krishna/34_radhika_sahasranama_stotram.txt` · header · names
  - Text: `Name count: One entry is a two-word phrase kept: 1009 सुबलस्य स्वस्रे`
  - The Name count field gives a remark and no count. The lint read 1009 out of the remark. The table holds 1073 names, numbered without a break, as the Sections list also says.
  - Fix: State the count first: 1073 names; then the remark on entry 1009.

- `rama/sundarkand/00_kishkindhakanda_doha_29_30.txt` · header · header
  - Text: `Title: Kiṣkindhākāṇḍa, dohā 29 to soraṭhā 30(ख) — the run-up to the Sundarakāṇḍa`
  - The roman Title carries the Devanāgarī letter ख, which is the print's label for the second couplet under number 30. A reader who uses the roman Title cannot read it.
  - Fix: Write 30(kha) in the Title. The unit labels 30(क) and 30(ख) follow the print and can stay.

- `rama/sundarkand/00_kishkindhakanda_doha_29_30.txt` · header (extra) · header
  - Text: `The publisher's निवेदन on printed page 3 of the same volume says why in as many words`
  - Extra finding, not a lint row. The Blurb, which the reciter sees, speaks of the edition, the publisher's note and a printed page number. The standing rule is that the reader is never shown source information.
  - Fix: needs ruling: say in the Blurb only that a Sundarakāṇḍa pāṭh by custom begins at Kiṣkindhākāṇḍa dohā 29, and move the rest to Source / recension

- `vishnu/25_vishnu_sahasranama_stotram.txt` · verse 73 ¦ section: Ṣaḍaṅganyāsaḥ · field-script
  - Text: `--- verse 73 ¦ section: Ṣaḍaṅganyāsaḥ ---`
  - The deva and the iast of this unit are the English word (Alternatively and nothing else. It is the source page's own aside before the second nyāsa sequence, kept as a verse; its bracket closes at the end of verse 80. The reciter is shown English in the Sanskrit field, the en field speaks of the source, and the unit is counted among the 238.
  - Fix: Needs ruling: remove the unit and the closing bracket in verse 80 (the section label already says there is an alternative sequence), and lower the Verse count by one.

### Needs a witness — 10

- `Subrahmanya/06_kandar_shashthi_kavacam.txt` · verse 60 ¦ section: Nūl (inside the 44-unit row) · iast
  - Text: `मैंदन् वेंडुं वरमगिऴंददवुं`
  - The deva reads varamagiḻaṁdadavuṁ and the iast varamagiḻandudavuṁ: a different vowel in the fourth syllable from the end. In the line above, the deva has एरगच् and the iast ērakac.
  - Fix: needs witness

- `Subrahmanya/06_kandar_shashthi_kavacam.txt` · verse 80 ¦ section: Nūl (inside the 44-unit row) · iast
  - Text: `seriḻa mulaimār tiruvēl kākka`
  - The iast has ḻ and the deva has ळ, which the header gives as ḷ. The lint cannot see this because it reads ळ and ऴ alike. The same disagreement is in verse 40 (taḻigiya, तळिगिय) and verse 200 (taḻaittiḍa, तळैत्तिड). In the next line the iast has vaḷamperak with a k the deva lacks.
  - Fix: needs witness

- `Subrahmanya/06_kandar_shashthi_kavacam.txt` · verse 175 ¦ section: Nūl (inside the 44-unit row) · iast
  - Text: `sendil māmalaiyuṟuṁ ceṅkalvarāyā`
  - The deva reads सॆंदिन् and चॆंगल्वराया. The iast reads sendil and ceṅkalvarāyā. The two fields give a different final consonant and a different stop.
  - Fix: needs witness

- `Subrahmanya/06_kandar_shashthi_kavacam.txt` · verse 225 ¦ section: Nūl (inside the 44-unit row) · iast
  - Text: `gurupara paḻanik kuṉṟil irukkuṁ`
  - The deva reads गुरुपरन् and the iast gurupara, without the final n.
  - Fix: needs witness; guruparan if the deva stands

- `dattatreya/dvisahasri_gurucaritra/13_adhyaya_13_bhimamarajasangamanivasah.txt` · verses 32-43 · numbering
  - Text: `the numbering jumps from 32 to 43, so the last number is 49 although there are 39 verses`
  - The jump is recorded, but it is not only a numbering slip. Verse 32 says Trivikrama went to see the form and verse 43 says the vision is over, so the ten verses of the vision itself are absent. The Recension note says the other edition's OCR does carry text for 33 to 42.
  - Fix: needs witness: read verses 33-42 from the page of the second edition, then needs ruling on adding them

- `devi/annapurna/07_amba_annapurna_stuti_panchakam.txt` · verse 2 · iast
  - Text: `हे दुर्गहन्त्री जनदुःखनाशिनि`
  - The deva has long ī (दुर्गहन्त्री) and the iast short i (durgahantri). The vocative wants short i, like the next word नाशिनि. The metre wants a heavy fifth syllable, but the second pāda of this verse breaks that rule too, so the metre does not settle it.
  - Fix: needs witness

- `devi/lakshmi/20_mahalakshmi_stotram_mahendra_krutam.txt` · verse 21 ¦ section: Stuti (same unit, not a lint row) · iast
  - Text: `jayaṁ parākramaṁ yuddhe paramaiśvaryamaiva ca ¦¦`
  - Both fields read paramaiśvaryamaiva. aiva is not a word; eva is expected, and the meanings say "as well". In the first line both fields read prabhāvāṁ where prabhāvaṁ is expected.
  - Fix: needs witness; परमैश्वर्यमेव च if the source agrees

- `ganga/05_ganga_kavacam.txt` · verses 4-6 and 50-52 · numbering
  - Text: `ध्यानम् — Meditation-verse on Gaṅgā's form (vv. 6–11)`
  - The numbers 5 and 51 are absent and no editorial field says why. The count of 57 equals the units present and the sense runs on across both places, so the source's own numbering may skip them. The file alone cannot show that no verse was dropped.
  - Fix: needs witness: check the source's numbering at 5 and 51, then record the result in the Recension note

- `hanuman/09_hanumadashtakam.txt` · verse 8 · iast
  - Text: `indriyanāmakacauragaṇairhṛtatattvavivekamahādhanarāśiṁ`
  - The deva has चोर and the iast has caura. Both words mean thief and both scan the same, so nothing in the file decides which the source prints.
  - Fix: needs witness

- `hanuman/20_panchamukha_hanumat_pancharatnam.txt` · verse 2 ¦ section: Stotram · iast
  - Text: `āprātarātriśakunāthaniketanāli-sañcārakṛtya paṭupādayugasya nityam`
  - The deva has निकेतनाली with long ī and the iast has niketanāli. Both forms of the word exist. The header quotes the short form (niketanāli-), while the metre prefers a heavy last syllable in the pāda. The file does not settle it.
  - Fix: needs witness


---

## 5. Collation against stotranidhi

611 corpus files name a stotranidhi page in their header. 605 pages were fetched; 6 could not be (`Subrahmanya/46_subrahmanya_stotram.txt`, `devi/gayatri/10_gayatri_chalisa.txt`, `devi/nadi/01_yamunashtakam.txt`, `rama/19_tulasidasa_krta_rama_stuti.txt`, `shiva/01_lingashtakam.txt`, `vidhi/samanya/04_karthika_snana_vidhi.txt`). 12 files cite a page that carries a different part of the rite, and were not compared.

The comparison strips spaces, hyphens, accents and punctuation and levels the nasals, so it sees letters only. In the 593 files compared: 12245 units identical, 384 differing in at least one place, 39 not on the page at all.

Agents ruled on 390 of the 714 differing places (all of them, except in six files that differ so widely they plainly follow another recension, where ten each were sampled): 186 page-slip, 151 variant, 37 orthography, 14 corpus-slip, 2 cannot-tell.

### Slips in the corpus — 14

- `devi/dasamahavidya/14_tripura_bhairavi_kavacam.txt` · verse 30
  - Corpus `ुपातुचाशांतिदा` ⇄ page `ुपातुचापरशांतिदा`
  - The second quarter पातु चाशान्तिदा has six syllables where the anuṣṭubh needs eight, and as written it means giver of unrest while the file's meaning says giver of peace; the page's चापरशान्तिदा restores the two syllables (the iast line needs the same repair).
  - Fix: चापरशान्तिदा (certain)

- `devi/durga_saptashati/01_madhukaitabha_vadha.txt` · verse 78 ¦ section: Yoganidrā and Brahmā's hymn
  - Corpus `ादेवीमहासुरीप्रकृ` ⇄ page `ादेवीमहेश्वरीप्रकृ`
  - The pāda महा-मोहा च भवती महादेवी stands twice in the file, closing v. 77 with महेश्वरी and opening v. 78 with महासुरी, so v. 78 has lost its second half-verse (from memory कालरात्रिर्महारात्रिर्मोहरात्रिश्च दारुणा, which is nowhere in the file); महासुरी against महेश्वरी is itself a real variant, and both the missing line and that choice must be read from the Gītā Press print, with iast and the three translations of vv. 77-78 redone to match.
  - Fix: ७७: महाविद्या महामाया महा-मेधा महा-स्मृतिः । महा-मोहा च भवती महादेवी महासुरी ॥ ७८: प्रकृतिस्त्वं च सर्वस्य गुण-त्रय-विभाविनी । कालरात्रिर्महारात्रिर्मोहरात्रिश्च दारुणा ॥ (likely)

- `devi/durga_saptashati/05_devi_duta_samvada.txt` · verse 109 ¦ section: Sugrīva sent as envoy
  - Corpus `रत्नंचहत्वादेवेंद्` ⇄ page `रत्नंचहृतंदेवेंद्`
  - हत्वा says the elephant was slain, but this verse lists it among what Śumbha owns and verse 92 of the same file says ऐरावतः समानीतो … पुरन्दरात् (brought from Indra); the page's हृतं (taken) fits, and since the print pass changed the base to a -त्वा form the print very probably has हृत्वा with the ृ dropped here (that is also what I recall of Gītā Press, unverified), so check the page image, and the en/tel/hi "by slaying" would need to follow.
  - Fix: हृत्वा (likely)

- `devi/gayatri/07_gayatri_stotram_2.txt` · verse 2 ¦ section: స్తోత్రం
  - Corpus `ध्येतेनामोस्तुत` ⇄ page `ध्येतेनमोस्तुत`
  - नामोऽस्तु is not a word here and puts a long syllable in the fifth place of the quarter; the file's meaning says salutations and its own closing verse reads सन्ध्ये नमोऽस्तु ते, as the page does (the iast nāmo'stu needs the same repair).
  - Fix: नमोऽस्तु (certain)

- `devi/nadi/03_narmadashtakam.txt` · verse 8 ¦ section: Aṣṭakam
  - Corpus `शिकेशजाटटेकिरात` ⇄ page `शिकेशजातटेकिरात`
  - The deva reads जाटटे, which is not a word, and the file's own iast reads jaṭate, which disagrees with the deva and breaks the metre; the page's जातटे (जा + तटे, on the bank) is a word and scans, and the header says the file follows the page with no variants (the iast line needs maheśikeśajātaṭe).
  - Fix: महेशिकेशजातटे (likely)

- `guru/07_yatiraja_vimsati.txt` · verse 6 ¦ section: Yatirāja Viṁśati
  - Corpus `रवितरादययतींद्` ⇄ page `रवितराद्ययतींद्`
  - The deva has वितरादय with the conjunct lost, which adds a syllable to the vasantatilakā line and disagrees with the file's own iast vitarādya and its meaning "grant me today".
  - Fix: वितराद्य (certain)

- `hanuman/03_panchamukha_hanumat_kavacham.txt` · verse 10 ¦ section: पञ्जरम्
  - Corpus `मोभगवतेपंचवदना` ⇄ page `मोभगवतेतिपंचवदना`
  - The line has fifteen syllables where every neighbouring line has sixteen, and the file's own verse 9 prints the same line as ओं नमो भगवतेति पञ्च-वदनाय ततः; the page's भगवतेति supplies the missing syllable (the iast line needs bhagavateti).
  - Fix: भगवतेति (likely)

- `hanuman/20_panchamukha_hanumat_pancharatnam.txt` · verse 2 ¦ section: Stotram
  - Corpus `िकेतनालीसंचारकृ` ⇄ page `िकेतनालिसंचारकृ`
  - The deva has निकेतनाली with a long ī, but the file's own iast and its header note both give niketanāli, as the page does, and the Recension note says the verse was left exactly as received; आलि and आली are both valid forms and both scan at the end of the quarter, so this is the deva out of step with its source.
  - Fix: निकेतनालि (likely)

- `krishna/11_radha_stotram_uddhava_krtam.txt` · verse 25 ¦ section: Rādhā Stōtram
  - Corpus `स्सूर्ययोर्यथा` ⇄ page `स्सूर्यकयोर्यथ`
  - The last quarter has seven syllables where every neighbouring quarter has eight, and the page's सूर्यकयोः restores the eighth; the file has no Recension note, and its iast would change with the Devanāgarī.
  - Fix: सूर्यकयोर्यथा (likely)

- `rama/05_ramacandra_stuti.txt` · verse 6
  - Corpus `िंनतोहमूर्विजाप` ⇄ page `िंनतोहमुर्विजाप`
  - The deva has a long ū in नतोऽहमूर्विजापतिं, but the word is उर्विजा, the earth-born (Sītā), as the file's meaning says, and the file's own iast reads nato'hamurvijāpatiṁ with the short u, as the page does.
  - Fix: नतोऽहमुर्विजापतिं (certain)

- `shiva/17_vaidyanathashtakam.txt` · verse 1
  - Corpus `वेदषडानानादित्य` ⇄ page `वेदषडाननादित्य`
  - षडानाना is not a word and its long third syllable breaks the upendravajrā line; the file's own meaning translates षडानन (the six-faced one) plus आदित्य, which is the page's षडाननादित्य, and the iast carries the same slip (ṣaḍānānāditya for ṣaḍānanāditya).
  - Fix: षडाननादित्य (certain)

- `vidhi/rigveda/01_rigveda_sandhyavandanam.txt` · unit 11 ¦ section: Punar-mārjana
  - Corpus `्रीछंदःपुनर्मार्जने` ⇄ page `्रीछंदःमार्जने`
  - The word पुनर्मार्जने is right and the page has it too, but at this very place the cached page prints three more statements of metre, पञ्चमी वर्धमाना । सप्तमी प्रतिष्ठा । अन्त्ये द्वे अनुष्टुभौ, which the corpus leaves out without a note, although the last two ṛcs printed in unit 13 are plainly anuṣṭubh and not gāyatrī; the row as the machine gave it is a misalignment with the unit 7 viniyoga, and iast and the three meanings would need the same addition.
  - Fix: गायत्री छन्दः । पञ्चमी वर्धमाना । सप्तमी प्रतिष्ठा । अन्त्ये द्वे अनुष्टुभौ । पुनर्मार्जने विनियोगः ॥ (likely)

- `vidhi/rigveda/01_rigveda_sandhyavandanam.txt` · unit 33 ¦ section: Salutations and surrender
  - Corpus `र्यैनमःगायत्र्यैनमःयांस` ⇄ page `्नमोनमःमन्युरकारिषीन्नमोनमःयांस`
  - The corpus stops this line after गायत्र्यै नमः, and the cached page goes on with ten more salutations before यां सदा (to Sarasvatī, all the deities, the gods, the sages, the munis, the teachers, the mothers, the fathers, and the two कामोऽकारिषीत् and मन्युरकारिषीत् formulas); the header says this part of the rite stands on the page alone and no note records leaving them out, so iast and the three meanings lack them as well.
  - Fix: ओं सन्ध्या॑यै नमः । सावि॑त्र्यै नमः । गाय॑त्र्यै नमः । सर॑स्वत्यै नमः । सर्वा᳚भ्यो दे॒वता᳚भ्यो॒ नमः । दे॒वेभ्यो॒ नमः । ऋषि॑भ्यो॒ नमः । मुनि॑भ्यो॒ नमः । गुरु॑भ्यो॒ नमः । मातृ॑भ्यो॒ नमः । पितृ॑भ्यो॒ नमः । कामोऽकारिषी᳚न्नमो॒ नमः । मन्युरकारिषी᳚न्नमो॒ नमः । (likely)

- `vidhi/rigveda/01_rigveda_sandhyavandanam.txt` · unit 35 ¦ section: Salutations and surrender
  - Corpus `दस्तुतेआब्रह्म` ⇄ page `दस्तुतेअनेनप्रातःमाध्याह्निकसायंसंध्यावंदनेनभगवान्सर्वात्मकश्श्रीलक्ष्मीनारायणःप्रीयतांसुप्रीतोवरदोभवतुआब्रह्म`
  - The page prints the sentence of offering, अनेन प्रातः/माध्याह्निक/सायं सन्ध्यावन्दनेन … प्रीयताम् । सुप्रीतो वरदो भवतु, after this line and before आब्रह्मलोकात्, and the corpus leaves it out of all five fields without a note, although the header says this closing part stands on the page alone.
  - Fix: यत्कृतं तु मयादेव परिपूर्णं तदस्तु ते ॥ अनेन प्रातः/माध्याह्निक/सायं सन्ध्यावन्दनेन भगवान् सर्वात्मकः श्री लक्ष्मीनारायणः प्रीयताम् । सुप्रीतो वरदो भवतु । (likely)


### No ground to choose — 2

- `brahma/12_brahma_stuti_matsyapuranam.txt` · verse 3: corpus `्तवाभूद्देवंविद्` ⇄ page `्तवाभूदेवंविद्`. The corpus reads अभूद् देवं (and its iast and meaning follow that) where the page reads अभूदेवं, that is अभूद् एवं; both are grammatical and scan alike, but the header names this page as the only source and says it matches exactly, so the doubled द is an unrecorded departure that needs the page or a Matsya Purāṇa print to settle.
- `vidhi/taittiriya/02_brahma_yajna_vidhi.txt` · unit 13 ¦ section: Recitation of the four Vedas: corpus `ओंनमोब्रह` ⇄ page `ओंओंनमोब्रह`. The page shows one more oṁ before namo brahmaṇe than the corpus; the file says this mantra was confirmed word for word against two accented Āraṇyaka editions and records no dropped oṁ, so the extra one may be the closing oṁ of the line before, but the file alone cannot settle it.

### Slips on the stotranidhi page — 186

The corpus is right in these places. Listed in `audit_s106/collected.json`.

### Files that differ widely

- `devi/main/04_devi_khadgamala_stotram.txt`: 120 places
- `vidhi/kanva/01_shukla_yajurveda_sandhyavandanam.txt`: 85 places
- `vidhi/taittiriya/02_brahma_yajna_vidhi.txt`: 55 places
- `puja/smarta/18_mahalakshmi_visesha_shodashopachara_puja.txt`: 53 places
- `puja/vrata/04_vaibhava_lakshmi_vrata_kalpam.txt`: 40 places
- `vidhi/taittiriya/01_krishna_yajurveda_sandhyavandanam.txt`: 31 places
- `vidhi/rigveda/01_rigveda_sandhyavandanam.txt`: 19 places
- `puja/vrata/05_ananta_padmanabha_vrata_kalpam.txt`: 17 places

### Files citing a page that does not carry their text

- `devi/main/46_mangalagauri_ashtottarashatanamavali.txt` → https://stotranidhi.com/hi/sri-mangala-gauri-ashtottara-shatanamavali-in-sanskrit/
- `puja/smarta/01_nitya_puja_vidhanam.txt` → https://stotranidhi.com/hi/puja-vidhanam-poorvangam-in-sanskrit/
- `puja/smarta/04_ganapati_nitya_puja.txt` → https://stotranidhi.com/sri-mahaganapathi-shodashopachara-puja-in-telugu/
- `puja/smarta/05_shiva_nitya_puja.txt` → https://stotranidhi.com/sri-shiva-shodasopachara-puja-vidhanam-in-telugu/
- `puja/smarta/06_vishnu_nitya_puja.txt` → https://stotranidhi.com/sri-narayana-shodasopachara-pooja-in-telugu/
- `puja/smarta/07_lakshmi_nitya_puja.txt` → https://stotranidhi.com/hi/sri-maha-lakshmi-visesha-shodasopachara-puja-in-sanskrit/
- `puja/smarta/08_durga_nitya_puja.txt` → https://stotranidhi.com/sri-durga-devi-puja-vidhanam-in-telugu/
- `puja/smarta/09_saraswati_nitya_puja.txt` → https://stotranidhi.com/hi/sri-saraswathi-shodasopachara-puja-in-sanskrit/
- `puja/smarta/10_subrahmanya_nitya_puja.txt` → https://stotranidhi.com/hi/sri-subrahmanya-pooja-vidhanam-in-sanskrit/
- `puja/smarta/11_surya_nitya_puja.txt` → https://stotranidhi.com/hi/sri-surya-shodasopachara-puja-in-sanskrit/
- `puja/smarta/12_hanuman_nitya_puja.txt` → https://stotranidhi.com/hi/sri-anjaneya-shodasopachara-puja-in-sanskrit/
- `puja/smarta/26_sravana_mangalagauri_vrata_kalpam.txt` → https://stotranidhi.com/hi/sri-durga-devi-shodashopachara-puja-in-sanskrit/

---

## 6. Mechanical findings

### Telugu words with Devanāgarī letters inside them — 11

A letter of the wrong script inside a Telugu word, in the Telugu meaning. Certain; one-letter fixes.

- `devi/durga/38_saptashati_pathavidhi.txt` · verse none | section: Pādaṭippaṇyaḥ: `కలశउ",`
- `devi/lakshmi/35_lakshmi_sahasranama_stotram_skandapurana.txt` · verse 99 | section: Stotram: `'విराట्'`
- `devi/main/04_devi_khadgamala_stotram.txt` · verse none | section: Viniyoga: `"ककార`
- `ganesha/31_gakaradi_ganapati_sahasranama_stotram.txt` · verse 28 | section: Stotram: `గుణాగుణవివేककృత్తు.`
- `rama/sundarkand/04_dohas_16_20.txt` · verse 1 | section: Hanumān reassures Sītā: `"దోహాई"`
- `vidhi/taittiriya/01_krishna_yajurveda_sandhyavandanam.txt` · unit 31 | section: Mantra japa: `విततము,`
- `vishnu/bhagavata/0302_uddhava_describes_childhood_lilas_lord.txt` · verse 32: `వित్తమునకు`
- `vishnu/bhagavata/0406_brahma_other_gods_go_kailasa.txt` · verse 41: `నీललోహితుని`
- `vishnu/bhagavata/1003_appearance_lord_sri_krsna.txt` · verse 50: `మघవంతుడు`
- `vishnu/bhagavata/1101_sages_curse_yadu_clan.txt` · verse 15: `అమోघదర్శనులైన`
- `vishnu/bhagavata/1101_sages_curse_yadu_clan.txt` · verse 20: `అమోघమైన`

### Other

- Every unit that should carry `iast`, `en`, `tel` and `hi` carries all four. No meaning is missing anywhere in the corpus.
- No Telugu inside any Hindi field.
- One hyphen sits before a combining sign: `vidhi/taittiriya/07_tarpana_vidhi.txt`, unit 11, `असुं॒-ँय`.
- `bin/audit.py --checks`: 140 files whose count header disagrees with the units present, and 10 ASCII colons standing for a visarga (Satyanārāyaṇa vrata kalpa, both copies, and `vidhi/samanya/04_karthika_snana_vidhi.txt`).
- `bin/reader_view.py --audit`: one reader field still carries a sourcing word, `dattatreya/dvisahasri_gurucaritra/25_bodharahasyam.txt`, Sections.
- Lint totals today: 109 high, 271 mid apart from the 509 trailing notes the parser already handles, and the low classes unchanged in kind since 17 October.

---

## 7. Re-running

The raw results are in `stotras/audit_s106/`: `collected.json` (every finding, ruling and verdict), `stn_diffs.json` (all 714 differences from stotranidhi), `stn_files.json` (the per-file tally), `lint.tsv` (the lint in full) and the scripts that made them. `slice.py` rebuilds the sample, `stn_fetch.py` and `stn_collate.py` redo the collation, `mech.py` the mechanical checks. The fetched pages were not kept.

