/* ============================================================
   STUTI — పారాయణం, the sustained readings

   A stotra is read; a pārāyaṇa is undertaken. What is written here
   is therefore not a text but a schedule: how a long work is cut
   into days, how many days the tradition allows, and what holds
   between the first day and the last. That is the part a reciter
   actually needs and the part no index gives them — the text itself
   is already in the library, and the deity's page is where it is
   read from.

   The divisions below are the common ones. A guru's own division
   outranks them, and a household that has read the Sundarakāṇḍa in
   five days for three generations should go on doing so.
   ============================================================ */
export const STUTI_PARAYANA = (function () {
  const list = [
    {
      id: "sundarakanda", deity: "hanuman", noPhala: true,
      name: { roman: "Vālmīki Sundarakāṇḍa", deva: "वाल्मीकि सुन्दरकाण्ड", tel: "వాల్మీకి సుందరకాండ" },
      source: { roman: "Vālmīki Rāmāyaṇa · Book V", deva: "वाल्मीकि रामायण · पञ्चम काण्ड", tel: "వాల్మీకి రామాయణం · పంచమ కాండ" },
      span: { roman: "68 sargas", deva: "६८ सर्ग", tel: "68 సర్గలు" },
      tagline: { roman: "The one kāṇḍa in which nothing goes wrong — read when something has.", deva: "यही एक काण्ड है जिसमें कुछ भी बुरा नहीं होता। इसीलिए मुसीबत के समय इसी को पढ़ा जाता है।", tel: "ఇందులో ఏదీ చెడుగా జరగదు. ఏడు కాండలలో అలాంటిది ఇదొక్కటే. అందుకే కష్టం వచ్చినప్పుడు దీన్నే చదువుతారు." },
      gist: [
        { roman: "Of the seven kāṇḍas this is the one read alone, and the reason given is simple: every undertaking in it succeeds. The sea is crossed, the city entered, Sītā found, the grove burnt, and the messenger returns. A house in difficulty reads it for that shape.", deva: "सात काण्डों में से यही अकेले पढ़ा जाता है, और इसका कारण सीधा है। इसमें हर काम पूरा होता है। समुद्र पार होता है, लङ्का में प्रवेश होता है, सीताजी मिलती हैं, वन जलता है, और दूत लौट आते हैं।", tel: "ఏడు కాండలలో ఒంటరిగా చదివేది ఇదే. కారణం సులభం. ఇందులో ప్రతి పనీ నెరవేరుతుంది. హనుమంతుడు సముద్రం దాటుతాడు, లంకలో ప్రవేశిస్తాడు, సీతమ్మను చూస్తాడు, వనం దహిస్తాడు, తిరిగి వచ్చి వార్త చెబుతాడు." },
        { roman: "It is Hanumān's kāṇḍa, and it is named sundara — beautiful — for him. Read it aloud where the household can hear; the sargas were composed to be heard, not scanned.", deva: "यह हनुमान्जी का काण्ड है, और उन्हीं के कारण यह 'सुन्दर' कहलाता है। इसे ज़ोर से पढ़ें, ताकि घर के लोग सुन सकें। सर्ग सुनने के लिए ही रचे गये हैं।", tel: "ఇది హనుమంతుని కాండ. ఆయన వల్లే దీనికి 'సుందర' అని పేరు వచ్చింది. ఇల్లంతా వినేలా పైకి చదవాలి. సర్గలు వినడానికే రాసినవి." },
      ],
      schedules: [
        { span: { roman: "Nine days", deva: "नौ दिन", tel: "తొమ్మిది రోజులు" }, how: { roman: "The common navāha: sargas 1–5, 6–12, 13–21, 22–28, 29–36, 37–43, 44–51, 52–60, 61–68.", deva: "नवाह: सर्ग १–५, ६–१२, १३–२१, २२–२८, २९–३६, ३७–४३, ४४–५१, ५२–६०, ६१–६८।", tel: "తొమ్మిది రోజుల్లో చదివితే, రోజుకు ఇలా పంచుకుంటారు: సర్గలు 1–5, 6–12, 13–21, 22–28, 29–36, 37–43, 44–51, 52–60, 61–68." } },
        { span: { roman: "Five days", deva: "पाँच दिन", tel: "అయిదు రోజులు" }, how: { roman: "Kept from a Tuesday to a Saturday, roughly fourteen sargas a day.", deva: "मङ्गलवार से शनिवार तक, रोज़ लगभग चौदह सर्ग पढ़ें।", tel: "మంగళవారం మొదలుపెట్టి శనివారానికి పూర్తి చేస్తారు. రోజుకు సుమారు పద్నాలుగు సర్గలు చదువుతారు." } },
        { span: { roman: "Sixty-eight days", deva: "अड़सठ दिन", tel: "అరవై ఎనిమిది రోజులు" }, how: { roman: "One sarga a day — the slow reading, taken up when the parayana is for a standing difficulty rather than an occasion.", deva: "रोज़ एक सर्ग पढ़ें। लम्बे समय से चल रहे कष्ट के लिए यह धीमा पाठ है।", tel: "రోజుకు ఒక్క సర్గ చదువుతారు. ఏదైనా కష్టం చాలా కాలంగా వదలకపోతే, ఇలా నెమ్మదిగా చేస్తారు." } },
      ],
      when: { roman: "Begun on a Tuesday or Saturday; Hanumān Jayantī and the month of Mārgaśīrṣa are favoured.", deva: "मङ्गलवार या शनिवार को शुरू करें। हनुमान् जयन्ती और मार्गशीर्ष का महीना सबसे अच्छे हैं।", tel: "మంగళవారం గానీ శనివారం గానీ మొదలుపెడతారు. హనుమజ్జయంతి, మార్గశిర మాసం ఇంకా మంచివి." },
    },
    {
      id: "manasa-sundarkand", deity: "hanuman",
      name: { roman: "Mānasa Sundarkāṇḍ", deva: "मानस सुन्दरकाण्ड", tel: "మానస సుందరకాండ" },
      source: { roman: "Tulasīdāsa · Rāmacaritamānasa · Book V", deva: "तुलसीदास · रामचरितमानस · पञ्चम सोपान", tel: "తులసీదాసు · రామచరితమానస · పంచమ సోపానం" },
      span: { roman: "60 dohās · 58 caupāī sets", deva: "६० दोहे · ५८ चौपाई", tel: "60 దోహాలు · 58 చౌపాయిలు" },
      tagline: { roman: "The same journey as Vālmīki's, sung in Awadhi — short enough to be read whole in a morning.", deva: "वही यात्रा, अवधी में गायी गयी। पूरा पाठ एक ही सुबह में हो सकता है।", tel: "వాల్మీకి చెప్పిన ప్రయాణమే ఇది, అవధి భాషలో పాటలా ఉంటుంది. ఒక ఉదయంలోనే మొత్తం చదవగలిగేంత చిన్నది." },
      gist: [
        { roman: "Householders who keep a Sundarkāṇḍ pāṭh in north India mean this one. It is a fifth the length of Vālmīki's kāṇḍa, it is metrical, and it is meant to be sung — so a house reads it together where the Sanskrit would be read by one person.", deva: "उत्तर भारत में जो सुन्दरकाण्ड पाठ होता है, वह यही है। यह वाल्मीकि के काण्ड का लगभग पाँचवाँ भाग है, छन्द में है और गाया जा सकता है। संस्कृत पाठ एक व्यक्ति पढ़ता है, पर इसे सारा घर मिलकर गाता है।", tel: "ఉత్తర భారతంలో సుందరకాండ పాఠం అంటే ఇదే. వాల్మీకి కాండలో ఇది అయిదో వంతు ఉంటుంది. ఛందోబద్ధంగా, పాడడానికి అనువుగా ఉంటుంది. సంస్కృత కాండను ఒక్కరు చదువుతారు. దీన్ని మాత్రం ఇల్లంతా కలిసి పాడుతుంది." },
        { roman: "The reading opens with the Jānakīnātha āratī and the pārāyaṇa-vidhi, then the kāṇḍa. It closes with the Hanumān Cālīsā, the Saṅkaṭamocana Aṣṭak, the Hanumān and Rāmāyaṇa āratīs, and the Śrī Rāma Stuti. That closing is how the pāṭh is known to be finished.", deva: "शुरुआत श्रीजानकीनाथजी की आरती और पारायण-विधि से होती है, फिर काण्ड पढ़ा जाता है। अन्त में हनुमान् चालीसा, संकटमोचन हनुमानाष्टक, श्रीहनुमान्जी और श्रीरामायणजी की आरती, और श्रीराम स्तुति होती है। इसी समापन से पाठ पूरा माना जाता है।", tel: "జానకీనాథ ఆరతి, పారాయణ విధితో మొదలుపెడతారు. తరువాత కాండ చదువుతారు. చివరగా హనుమాన్ చాలీసా, సంకటమోచన హనుమానష్టకం, హనుమాన్ ఆరతి, రామాయణ ఆరతి, శ్రీరామ స్తుతి చదువుతారు. ఈ ముగింపు అయ్యాకే పాఠం పూర్తయినట్టు." },
      ],
      schedules: [
        { span: { roman: "One sitting", deva: "एक बैठक", tel: "ఒక కూర్చునేసారి" }, how: { roman: "The whole kāṇḍa in about two hours, commonly on a Tuesday or Saturday morning.", deva: "पूरा काण्ड लगभग दो घण्टे में हो जाता है। अक्सर यह मङ्गलवार या शनिवार की सुबह किया जाता है।", tel: "కాండ మొత్తం సుమారు రెండు గంటల్లో అయిపోతుంది. సాధారణంగా మంగళవారం గానీ శనివారం గానీ ఉదయం చదువుతారు." } },
        { span: { roman: "Nine days", deva: "नौ दिन", tel: "తొమ్మిది రోజులు" }, how: { roman: "A navāha of roughly seven dohās a day, for a saṅkalpa taken on a difficulty.", deva: "नवाह में रोज़ लगभग सात दोहे पढ़े जाते हैं। यह कष्ट दूर करने के संकल्प के लिए होता है।", tel: "ఏదైనా కష్టం తీరాలని సంకల్పం చెప్పుకుని, తొమ్మిది రోజులు రోజుకు సుమారు ఏడు దోహాలు చదువుతారు." } },
        { span: { roman: "Forty days", deva: "चालीस दिन", tel: "నలభై రోజులు" }, how: { roman: "Once a day for a maṇḍala, closed with a Cālīsā pāṭh of a hundred and eight on the last day.", deva: "पूरे मण्डल में रोज़ एक पाठ करें। आख़िरी दिन एक सौ आठ बार चालीसा पढ़कर समापन करें।", tel: "మండలం అంతా రోజుకు ఒకసారి చదువుతారు. చివరి రోజు హనుమాన్ చాలీసా నూట ఎనిమిదిసార్లు చదివి ముగిస్తారు." } },
      ],
      when: { roman: "Tuesdays and Saturdays; Hanumān Jayantī, Rāma Navamī and the Śrāvaṇa Saturdays are favoured.", deva: "मङ्गलवार और शनिवार। हनुमान् जयन्ती, राम नवमी और श्रावण के शनिवार सबसे अच्छे हैं।", tel: "మంగళవారాలు, శనివారాలు చదువుతారు. హనుమజ్జయంతి, శ్రీరామనవమి, శ్రావణ శనివారాలు ఇంకా మంచివి." },
    },
    {
      id: "devi-mahatmyam", deity: "devi",
      name: { roman: "Devī Māhātmyam", deva: "देवी माहात्म्य", tel: "దేవీ మాహాత్మ్యం" },
      source: { roman: "Mārkaṇḍeya Purāṇa · Durgā Saptaśatī", deva: "मार्कण्डेय पुराण · दुर्गा सप्तशती", tel: "మార్కండేయ పురాణం · దుర్గా సప్తశతి" },
      /* the whole text needs initiation; 1, 4, 5, 11 are open to all (user rule, 31 Dec 2026) */
      diksha: { roman: "The whole Saptaśatī is recited by those who have taken initiation or who come from a tradition of Vedic study. Others recite adhyāyas 1, 4, 5 and 11 only.", deva: "सम्पूर्ण सप्तशती का पाठ वे करते हैं जिन्होंने दीक्षा ली है या जो वेदाध्ययन की परम्परा से हैं। अन्य लोग केवल अध्याय 1, 4, 5 और 11 का पाठ करें।", tel: "సంపూర్ణ సప్తశతి పారాయణ దీక్ష తీసుకున్నవారు, వేదాధ్యయన సంప్రదాయం ఉన్నవారు చేస్తారు. మిగిలినవారు 1, 4, 5, 11 అధ్యాయాలు మాత్రమే పారాయణ చేయాలి." },
      span: { roman: "13 adhyāyas · 700 ślokas", deva: "१३ अध्याय · ७०० श्लोक", tel: "13 అధ్యాయాలు · 700 శ్లోకాలు" },
      tagline: { roman: "Seven hundred ślokas in three carita — the Goddess in her three acts.", deva: "तीन चरितों में सात सौ श्लोक हैं, जिनमें देवी के तीन कर्म हैं।", tel: "మూడు చరితాలలో ఏడు వందల శ్లోకాలు ఉన్నాయి. ఇవి దేవి చేసిన మూడు కార్యాలు." },
      gist: [
        { roman: "The text divides itself: prathama carita is one adhyāya, madhyama is three, uttama is nine. Almost every schedule follows that seam rather than counting ślokas, because each carita has its own ṛṣi, its own chandas and its own aṅga-nyāsa.", deva: "पाठ अपने आप में बँटा हुआ है। प्रथम चरित में एक अध्याय है, मध्यम में तीन, और उत्तम में नौ। हर चरित के अपने ऋषि, छन्द और न्यास हैं।", tel: "పాఠమే తనను తాను విభజించుకుంటుంది. ప్రథమ చరితంలో ఒక అధ్యాయం, మధ్యమ చరితంలో మూడు, ఉత్తమ చరితంలో తొమ్మిది అధ్యాయాలు ఉంటాయి. ప్రతి చరితానికీ దాని ఋషి, ఛందస్సు, న్యాసం ఉన్నాయి." },
        { roman: "Never read bare. The kavaca, argalā and kīlaka precede it and the Devī Sūktam follows; a reading that drops them is a reading of the story, not the pārāyaṇa.", deva: "पहले कवच, अर्गला और कीलक पढ़े जाते हैं, और अन्त में देवी सूक्त। इनके बिना वह केवल कथा-पाठ है, पारायण नहीं।", tel: "ముందు కవచం, అర్గళ, కీలకం చదువుతారు. చివర దేవీ సూక్తం చదువుతారు. ఇవి లేకుండా చదివితే అది కథ చదవడమే అవుతుంది, పారాయణం కాదు." },
      ],
      schedules: [
        { span: { roman: "Nine days", deva: "नौ दिन", tel: "తొమ్మిది రోజులు" }, how: { roman: "Navarātri: 1 · 2–3 · 4 · 5–6 · 7 · 8 · 9–10 · 11 · 12–13.", deva: "नवरात्रि: १ · २–३ · ४ · ५–६ · ७ · ८ · ९–१० · ११ · १२–१३।", tel: "నవరాత్రుల్లో రోజుకు ఇలా పంచుకుంటారు: 1, 2–3, 4, 5–6, 7, 8, 9–10, 11, 12–13 అధ్యాయాలు." } },
        { span: { roman: "Three days", deva: "तीन दिन", tel: "మూడు రోజులు" }, how: { roman: "One carita a day — prathama, madhyama, uttama.", deva: "रोज़ एक चरित पढ़ें: पहले दिन प्रथम, फिर मध्यम, फिर उत्तम।", tel: "మూడు రోజుల్లో, రోజుకు ఒక చరితం చదువుతారు: ప్రథమ, మధ్యమ, ఉత్తమ." } },
        { span: { roman: "One day", deva: "एक दिन", tel: "ఒక రోజు" }, how: { roman: "The whole seven hundred in a single sitting, usually on Aṣṭamī or Navamī.", deva: "पूरी सप्तशती एक ही बैठक में पढ़ें। अक्सर यह अष्टमी या नवमी को किया जाता है।", tel: "ఒకేసారి కూర్చుని సప్తశతి మొత్తం చదువుతారు. సాధారణంగా అష్టమి నాడు గానీ నవమి నాడు గానీ చేస్తారు." } },
      ],
      when: { roman: "Śarad and Vāsantika Navarātri above all; also Aṣṭamī of any month.", deva: "शरद और वसन्त की नवरात्रि, और किसी भी महीने की अष्टमी भी।", tel: "శరన్నవరాత్రులు, వసంత నవరాత్రులు ముఖ్యమైనవి. ఏ నెల అష్టమి నాడైనా చేయవచ్చు." },
    },
    {
      id: "bhagavad-gita", deity: "vishnu",
      name: { roman: "Bhagavad Gītā", deva: "भगवद्गीता", tel: "భగవద్గీతా" },
      source: { roman: "Mahābhārata · Bhīṣma Parva", deva: "महाभारत · भीष्म पर्व", tel: "మహాభారతం · భీష్మ పర్వం" },
      span: { roman: "18 adhyāyas · 700 ślokas", deva: "१८ अध्याय · ७०० श्लोक", tel: "18 అధ్యాయాలు · 700 శ్లోకాలు" },
      tagline: { roman: "A chapter a day for eighteen days, and the whole again on Gītā Jayantī.", deva: "अठारह दिन तक रोज़ एक अध्याय पढ़ें। गीता जयन्ती पर पूरा पाठ होता है।", tel: "పద్దెనిమిది రోజులు రోజుకు ఒక అధ్యాయం చదువుతారు. గీతా జయంతి నాడు మొత్తం ఒకేసారి చదువుతారు." },
      gist: [
        { roman: "The cleanest pārāyaṇa in the tradition, because the text was already cut for it — eighteen chapters, eighteen days, and the dhyāna ślokas at the head of each sitting. It is read for study as often as for merit, and the two are not held apart.", deva: "परम्परा में यह सबसे सुव्यवस्थित पारायण है। अठारह अध्याय, अठारह दिन, और हर बैठक की शुरुआत में ध्यान-श्लोक। यहाँ पढ़ाई और पुण्य अलग-अलग नहीं हैं।", tel: "సంప్రదాయంలో అన్నిటికంటే సులభమైన పారాయణం ఇదే. పద్దెనిమిది అధ్యాయాలను పద్దెనిమిది రోజుల్లో చదువుతారు. ప్రతిసారీ కూర్చునే ముందు ధ్యాన శ్లోకాలు చెప్పుకుంటారు. ఇక్కడ అధ్యయనం వేరు, పుణ్యం వేరు కాదు." },
      ],
      schedules: [
        { span: { roman: "Eighteen days", deva: "अठारह दिन", tel: "పద్దెనిమిది రోజులు" }, how: { roman: "One adhyāya a day, in order, without skipping a day.", deva: "रोज़ एक अध्याय, क्रम से, बिना कोई दिन छोड़े।", tel: "రోజుకు ఒక అధ్యాయం, వరుసగా చదువుతారు. ఒక్క రోజు కూడా మానకూడదు." } },
        { span: { roman: "Seven days", deva: "सात दिन", tel: "ఏడు రోజులు" }, how: { roman: "ఏడు రోజుల్లో ఇలా పంచుకుంటారు: 1–3, 4–6, 7–9, 10–11, 12–14, 15–16, 17–18 అధ్యాయాలు.", deva: "१–३ · ४–६ · ७–९ · १०–११ · १२–१४ · १५–१६ · १७–१८।", tel: "ఏడు రోజుల్లో ఇలా పంచుకుంటారు: 1–3, 4–6, 7–9, 10–11, 12–14, 15–16, 17–18 అధ్యాయాలు." } },
        { span: { roman: "One day", deva: "एक दिन", tel: "ఒక రోజు" }, how: { roman: "Gītā Jayantī — Mārgaśīrṣa Śukla Ekādaśī — the whole read from dawn.", deva: "गीता जयन्ती, यानी मार्गशीर्ष शुक्ल एकादशी को, सुबह से पूरा पाठ करें।", tel: "గీతా జయంతి నాడు, అంటే మార్గశిర శుద్ధ ఏకాదశి నాడు, ఉదయం మొదలుపెట్టి గీత మొత్తం చదువుతారు." } },
      ],
      when: { roman: "Any time; begun on Ekādaśī or Gītā Jayantī by custom.", deva: "कभी भी कर सकते हैं। रिवाज़ के अनुसार एकादशी या गीता जयन्ती से शुरू करते हैं।", tel: "ఎప్పుడైనా మొదలుపెట్టవచ్చు. ఆచారంగా ఏకాదశి నాడు గానీ గీతా జయంతి నాడు గానీ మొదలుపెడతారు." },
    },
    {
      id: "bhagavata-saptaha", deity: "vishnu",
      name: { roman: "Bhāgavata Saptāha", deva: "भागवत सप्ताह", tel: "భాగవత సప్తాహం" },
      source: { roman: "Śrīmad Bhāgavata Purāṇa · 12 skandhas", deva: "श्रीमद्भागवत पुराण · १२ स्कन्ध", tel: "శ్రీమద్భాగవత పురాణం · 12 స్కంధాలు" },
      span: { roman: "Seven days", deva: "सात दिन", tel: "ఏడు రోజులు" },
      tagline: { roman: "Twelve skandhas in seven days, read to a listening house — the reading is the rite.", deva: "सात दिनों में बारह स्कन्ध, सुनने वालों के सामने पढ़े जाते हैं। यहाँ पाठ ही यज्ञ है।", tel: "ఏడు రోజుల్లో పన్నెండు స్కంధాలూ చదువుతారు. వినేవాళ్ళ ముందు కూర్చుని చదువుతారు. ఈ పఠనమే ఒక యజ్ఞం." },
      gist: [
        { roman: "Unlike the others this is not a private reading. A vaktā reads and a house listens, for seven days, at a fixed hour; the seventh day ends with the Śuka–Parīkṣit parting and a hāratī. Where a family cannot hold seven days, a māsa pārāyaṇa over a month is the accepted substitute.", deva: "यह अकेले में किया जाने वाला पाठ नहीं है। वक्ता पढ़ते हैं और श्रोता सुनते हैं, सात दिन तक तय समय पर। सातवें दिन शुक-परीक्षित की विदाई और आरती होती है। अगर सात दिन न हो सकें, तो मास-पारायण भी माना जाता है।", tel: "ఇది ఒక్కరే చదువుకునే పారాయణం కాదు. వక్త చదువుతారు, ఇల్లంతా వింటుంది. ఏడు రోజులూ నిర్ణీత వేళలోనే చదువుతారు. ఏడో రోజు శుక పరీక్షిత్తుల వీడ్కోలు, హారతి ఉంటాయి. ఏడు రోజులు కుదరకపోతే నెల రోజుల పారాయణం చేసినా సరిపోతుంది." },
      ],
      schedules: [
        { span: { roman: "Seven days", deva: "सात दिन", tel: "ఏడు రోజులు" }, how: { roman: "Skandhas 1–2 · 3 · 4–5 · 6–7 · 8–9 · 10 (pūrva) · 10 (uttara)–12.", deva: "स्कन्ध १–२ · ३ · ४–५ · ६–७ · ८–९ · १० (पूर्व) · १० (उत्तर)–१२।", tel: "ఏడు రోజుల్లో ఇలా పంచుకుంటారు: స్కంధాలు 1–2, 3, 4–5, 6–7, 8–9, 10 (పూర్వ భాగం), 10 (ఉత్తర భాగం) నుంచి 12 వరకు." } },
        { span: { roman: "One month", deva: "एक मास", tel: "ఒక నెల" }, how: { roman: "Māsa pārāyaṇa — about eleven adhyāyas a day through Kārtika or Śrāvaṇa, so that all 335 are read within the month.", deva: "मास-पारायण में कार्तिक या श्रावण भर रोज़ लगभग ग्यारह अध्याय पढ़े जाते हैं, ताकि महीने भर में सभी ३३५ अध्याय पूरे हो जायें।", tel: "ఇది మాస పారాయణం. కార్తిక మాసం గానీ శ్రావణ మాసం గానీ రోజుకు సుమారు పదకొండు అధ్యాయాలు చదువుతారు. అలా నెల రోజుల్లో మొత్తం 335 అధ్యాయాలూ పూర్తవుతాయి." } },
      ],
      when: { roman: "Kārtika and Śrāvaṇa above all; also in the days after a death in the house.", deva: "कार्तिक और श्रावण में। घर में किसी की मृत्यु के बाद भी यह पढ़ा जाता है।", tel: "కార్తిక మాసం, శ్రావణ మాసం ముఖ్యమైనవి. ఇంట్లో ఎవరైనా పోయిన తర్వాత కూడా చేయిస్తారు." },
    },
    {
      id: "vishnu-sahasranama-parayana", deity: "vishnu",
      name: { roman: "Viṣṇu Sahasranāma", deva: "विष्णुसहस्रनाम", tel: "విష్ణు సహస్రనామ" },
      source: { roman: "Mahābhārata · Anuśāsana Parva", deva: "महाभारत · अनुशासन पर्व", tel: "మహాభారతం · అనుశాసన పర్వం" },
      span: { roman: "108 ślokas · daily", deva: "१०८ श्लोक · नित्य", tel: "108 శ్లోకాలు · నిత్యం" },
      tagline: { roman: "The one pārāyaṇa meant to be daily rather than finished.", deva: "यही एक पारायण है जो ख़त्म नहीं होता, बल्कि रोज़ किया जाता है।", tel: "ఒకసారి ముగించడానికి కాదు, ప్రతిరోజూ చేయడానికి ఉద్దేశించిన పారాయణం ఇదొక్కటే." },
      gist: [
        { roman: "Half an hour a day, the same hour, for as long as the vow runs — that is the whole of it. Most houses keep it for a maṇḍala of forty-eight days, or on every Ekādaśī and Saturday, and a good number simply never stop.", deva: "रोज़ आधा घण्टा, उसी समय पर, जब तक संकल्प चले। अक्सर अड़तालीस दिन का मण्डल होता है, या हर एकादशी और शनिवार को पाठ होता है। बहुत से लोग तो इसे कभी नहीं छोड़ते।", tel: "రోజుకు అరగంట, అదే వేళకు చదువుతారు. సంకల్పం ఉన్నంత కాలం కొనసాగిస్తారు. చాలా ఇళ్లలో నలభై ఎనిమిది రోజుల మండలంగా చేస్తారు. కొందరు ప్రతి ఏకాదశి, శనివారం చదువుతారు. కొందరు అసలు ఆపరు." },
      ],
      schedules: [
        { span: { roman: "A maṇḍala — 48 days", deva: "मण्डल — ४८ दिन", tel: "48 రోజుల మండలం" }, how: { roman: "Once a day without a break; a missed day restarts the count in strict houses.", deva: "रोज़ एक बार, बिना कोई दिन छोड़े। कड़ी परम्परा में अगर कोई दिन छूट जाये, तो गिनती फिर से शुरू होती है।", tel: "రోజుకు ఒకసారి, మానకుండా చదువుతారు. నియమంగా చేసే ఇళ్లలో ఒక రోజు తప్పితే లెక్క మళ్లీ మొదటి నుంచి మొదలుపెడతారు." } },
        { span: { roman: "Ekādaśī and Saturday", deva: "एकादशी और शनिवार", tel: "ఏకాదశి, శనివారం" }, how: { roman: "The lighter keeping — once each fortnight, on Ekādaśī, and once each week, on Saturday.", deva: "आसान तरीका यह है कि हर पक्ष में एक बार एकादशी को, और हर हफ़्ते में एक बार शनिवार को पढ़ें।", tel: "తేలికగా చేయాలంటే, ప్రతి ఏకాదశి నాడు, ప్రతి శనివారం నాడు ఒకసారి చదువుతారు." } },
      ],
      when: { roman: "Begun on Ekādaśī, Vaikuṇṭha Ekādaśī above all.", deva: "एकादशी से शुरू करें, ख़ासकर वैकुण्ठ एकादशी से।", tel: "ఏకాదశి నాడు మొదలుపెడతారు. వైకుంఠ ఏకాదశి అయితే ఇంకా మంచిది." },
    },
    {
      id: "hanuman-chalisa-mandala", deity: "hanuman",
      name: { roman: "Hanumān Cālīsā", deva: "हनुमान् चालीसा", tel: "హనుమాన్ చాలీసా" },
      source: { roman: "Tulasīdāsa · Awadhi", deva: "तुलसीदास · अवधी", tel: "తులసీదాసు · అవధి" },
      span: { roman: "40 verses · 40 days", deva: "४० चौपाई · ४० दिन", tel: "40 చౌపాయిలు · 40 రోజులు" },
      tagline: { roman: "Forty verses, eleven times a day, forty days — the count is the practice.", deva: "चालीस चौपाई, दिन में ग्यारह बार, चालीस दिन तक। यहाँ गिनती ही साधना है।", tel: "నలభై చౌపాయిలను రోజుకు పదకొండుసార్లు చొప్పున నలభై రోజులు చదువుతారు. ఈ లెక్కే ఇక్కడ సాధన." },
      gist: [
        { roman: "The shortest text here and the heaviest discipline. Eleven readings a day is the common anuṣṭhāna; some keep eight, some a hundred and eight on the last day. What is not negotiable is the unbroken forty — a missed day is begun again.", deva: "यहाँ पाठ सबसे छोटा है, पर नियम सबसे कड़ा। आम तौर पर रोज़ ग्यारह पाठ होते हैं। कुछ लोग आठ करते हैं, और कुछ आख़िरी दिन एक सौ आठ। लगातार चालीस दिन ज़रूरी हैं। अगर कोई दिन छूट जाये, तो फिर से शुरू करना होता है।", tel: "ఇక్కడ పాఠం అతి చిన్నది, నియమం అతి కఠినమైనది. రోజుకు పదకొండు పారాయణాలు చేయడం సాధారణం. కొందరు ఎనిమిది చేస్తారు, కొందరు చివరి రోజు నూట ఎనిమిది చేస్తారు. నలభై రోజులూ తెగకుండా చేయడం తప్పనిసరి. ఒక రోజు తప్పితే మళ్ళీ మొదటి నుంచి మొదలుపెట్టాలి." },
      ],
      schedules: [
        { span: { roman: "Forty days", deva: "चालीस दिन", tel: "నలభై రోజులు" }, how: { roman: "Eleven readings daily at a fixed hour, on the same seat, facing the same direction.", deva: "तय समय पर, उसी आसन पर, उसी दिशा में बैठकर रोज़ ग्यारह पाठ करें।", tel: "రోజూ ఒకే సమయంలో, ఒకే ఆసనం మీద, ఒకే దిక్కుకు కూర్చుని పదకొండుసార్లు చదువుతారు." } },
        { span: { roman: "Tuesdays and Saturdays", deva: "मङ्गल और शनिवार", tel: "మంగళ, శనివారాలు" }, how: { roman: "Seven readings on the day; the ordinary household keeping.", deva: "उस दिन सात पाठ करें। घरों में आम तौर पर यही रीति है।", tel: "ఆ ఒక్క రోజు ఏడుసార్లు చదువుతారు. చాలా ఇళ్లలో ఇలాగే చేస్తారు." } },
      ],
      when: { roman: "Begun on a Tuesday; Hanumān Jayantī and the Śrāvaṇa Saturdays are favoured.", deva: "मङ्गलवार से शुरू करें। हनुमान् जयन्ती और श्रावण के शनिवार सबसे अच्छे हैं।", tel: "మంగళవారం మొదలుపెడతారు. హనుమజ్జయంతి, శ్రావణ శనివారాలు ఇంకా మంచివి." },
    },
    {
      id: "rudram-ekadasini", deity: "shiva", noPhala: true,
      name: { roman: "Rudra Ekādaśinī", deva: "रुद्र एकादशिनी", tel: "రుద్ర ఏకాదశిని" },
      source: { roman: "Kṛṣṇa Yajurveda · Śrī Rudram", deva: "कृष्ण यजुर्वेद · श्री रुद्रम्", tel: "కృష్ణ యజుర్వేదం · శ్రీ రుద్రం" },
      span: { roman: "11 × Namakam · 1 Camakam", deva: "११ नमकम् · १ चमकम्", tel: "11 నమకం · 1 చమకం" },
      tagline: { roman: "Eleven namakams to one camakam — and eleven of those make a Rudra.", deva: "ग्यारह नमक एक चमक के साथ पढ़े जाते हैं, और ऐसे ग्यारह मिलकर एक रुद्र बनते हैं।", tel: "పదకొండు నమకాలకు ఒక చమకం చెబుతారు. అలాంటివి పదకొండు కలిస్తే ఒక రుద్రం అవుతుంది." },
      gist: [
        { roman: "This one counts rather than schedules. Eleven recitations of the Namakam closed by one Camakam is an ekādaśinī; eleven ekādaśinīs make a Rudra, eleven Rudras a Mahārudra, and eleven of those an Atirudra — which is a temple undertaking, not a household one.", deva: "यहाँ दिनों का क्रम नहीं, गिनती है। ग्यारह नमक और एक चमक से एक एकादशिनी बनती है। ग्यारह एकादशिनी से एक रुद्र, ग्यारह रुद्र से एक महारुद्र, और ग्यारह महारुद्र से एक अतिरुद्र बनता है। अतिरुद्र मन्दिर के स्तर का अनुष्ठान है।", tel: "ఇక్కడ ఉన్నది లెక్క, కాలక్రమం కాదు. పదకొండు నమకాలకు ఒక చమకం కలిపితే ఒక ఏకాదశిని అవుతుంది. పదకొండు ఏకాదశినులు ఒక రుద్రం అవుతాయి. పదకొండు రుద్రాలు ఒక మహారుద్రం అవుతాయి. పదకొండు మహారుద్రాలు ఒక అతిరుద్రం అవుతాయి. అది గుడిలో చేసే స్థాయి అనుష్ఠానం." },
        { roman: "Learn it from a teacher before undertaking it. The Rudram is Vedic — the svaras are the text, and a reading without them is not this pārāyaṇa.", deva: "इसे गुरु से सीखकर ही करें। रुद्रम् वैदिक है, और इसमें स्वर ही पाठ है। बिना स्वर के पढ़ना यह पारायण नहीं है।", tel: "గురుముఖంగా నేర్చుకున్న తరువాతే చేయాలి. రుద్రం వైదిక పాఠం. ఇందులో స్వరాలే ప్రధానం. స్వరాలు లేకుండా చదివితే అది ఈ పారాయణం కాదు." },
      ],
      schedules: [
        { span: { roman: "One sitting", deva: "एक बैठक", tel: "ఒక కూర్చునేసారి" }, how: { roman: "An ekādaśinī with abhiṣeka — about two hours, commonly on a Monday or Pradoṣa.", deva: "अभिषेक के साथ एक एकादशिनी में लगभग दो घण्टे लगते हैं। अक्सर यह सोमवार या प्रदोष को किया जाता है।", tel: "అభిషేకం చేస్తూ ఒక ఏకాదశిని చదువుతారు. సుమారు రెండు గంటలు పడుతుంది. సాధారణంగా సోమవారం గానీ ప్రదోషం నాడు గానీ చేస్తారు. ప్రదోషం అంటే త్రయోదశి నాటి సాయంసంధ్య." } },
        { span: { roman: "Eleven days", deva: "ग्यारह दिन", tel: "పదకొండు రోజులు" }, how: { roman: "One ekādaśinī a day through Kārtika or the Śrāvaṇa Mondays, completing a Rudra.", deva: "कार्तिक या श्रावण के सोमवारों में रोज़ एक एकादशिनी करें। इस तरह एक रुद्र पूरा होता है।", tel: "కార్తిక మాసంలో గానీ శ్రావణ సోమవారాల్లో గానీ రోజుకు ఒక ఏకాదశిని చదువుతారు. పదకొండు రోజులకు ఒక రుద్రం పూర్తవుతుంది." } },
      ],
      when: { roman: "Kārtika and Śrāvaṇa Mondays, Pradoṣa, and Mahā Śivarātri.", deva: "कार्तिक और श्रावण के सोमवार, प्रदोष, और महाशिवरात्रि।", tel: "కార్తిక సోమవారాలు, శ్రావణ సోమవారాలు, ప్రదోషం, మహాశివరాత్రి మంచి రోజులు." },
    },
    {
      id: "lalita-parayana", deity: "devi",
      name: { roman: "Lalitā Sahasranāma", deva: "ललितासहस्रनाम", tel: "లలితా సహస్రనామ" },
      source: { roman: "Brahmāṇḍa Purāṇa", deva: "ब्रह्माण्ड पुराण", tel: "బ్రహ్మాండ పురాణం" },
      span: { roman: "1000 names · weekly", deva: "१००० नाम · साप्ताहिक", tel: "1000 నామాలు · వారానికి" },
      tagline: { roman: "Fridays, and the Full Moon — the thousand names read at one sitting.", deva: "शुक्रवार और पूर्णिमा को पूरा सहस्रनाम एक ही बैठक में पढ़ा जाता है।", tel: "శుక్రవారాల్లో, పౌర్ణమి నాడు ఒకేసారి కూర్చుని వెయ్యి నామాలూ చదువుతారు." },
      gist: [
        { roman: "Read whole or not at all — the thousand names are one garland and the tradition does not divide them across days. What varies is how often: every Friday, every Full Moon, or daily for a maṇḍala of forty-eight.", deva: "इसे पूरा ही पढ़ें। सहस्रनाम एक ही माला है, इसे दिनों में नहीं बाँटा जाता। फ़र्क़ सिर्फ़ इसमें है कि कितनी बार पढ़ें: हर शुक्रवार, पूर्णिमा को, या अड़तालीस दिन रोज़।", tel: "మొత్తం చదవాలి, లేకపోతే అసలు మొదలుపెట్టకూడదు. వెయ్యి నామాలూ ఒకే మాల, వాటిని రోజులుగా విభజించరు. ఎంత తరచుగా చదువుతారు అన్నదే మారుతుంది. కొందరు ప్రతి శుక్రవారం చదువుతారు, కొందరు పౌర్ణమి నాడు చదువుతారు, కొందరు నలభై ఎనిమిది రోజులు రోజూ చదువుతారు." },
      ],
      schedules: [
        { span: { roman: "Every Friday", deva: "प्रत्येक शुक्रवार", tel: "ప్రతి శుక్రవారం" }, how: { roman: "The common keeping — with kuṅkuma arcana where the household has the leisure.", deva: "आम रीति यह है कि जब समय मिले, कुङ्कुम अर्चना के साथ पढ़ें।", tel: "చాలా మంది ఇలాగే చేస్తారు. వీలుంటే కుంకుమతో అర్చన కూడా చేస్తారు." } },
        { span: { roman: "A maṇḍala — 48 days", deva: "मण्डल — ४८ दिन", tel: "48 రోజుల మండలం" }, how: { roman: "Daily at the same hour, closed with an arcana on the forty-eighth.", deva: "रोज़ तय समय पर पढ़ें। अड़तालीसवें दिन अर्चना करके समापन करें।", tel: "రోజూ ఒకే సమయంలో చదువుతారు. నలభై ఎనిమిదో రోజు అర్చన చేసి ముగిస్తారు." } },
      ],
      when: { roman: "Fridays, Pūrṇimā, Navarātri, and the Śrāvaṇa month.", deva: "शुक्रवार, पूर्णिमा, नवरात्रि, और श्रावण का महीना।", tel: "శుక్రవారాలు, పౌర్ణమి, నవరాత్రులు, శ్రావణ మాసం మంచి రోజులు." },
    },
    {
      id: "mukapancasati-parayana", deity: "devi", soon: true,
      name: { roman: "Mūka Pañcaśatī", deva: "मूकपञ्चशती", tel: "మూక పంచశతి" },
      source: { roman: "Mūka Kavi", deva: "मूक कवि", tel: "మూక కవి" },
      span: { roman: "500 ślokas · five śatakas", deva: "५०० श्लोक · पाँच शतक", tel: "500 శ్లోకాలు · ఐదు శతకాలు" },
      tagline: { roman: "Five hundred verses to Kāmākṣī of Kāñcī.", deva: "काञ्ची की कामाक्षी की पाँच सौ श्लोकों में स्तुति।", tel: "కంచి కామాక్షి అమ్మవారిపై చెప్పిన ఐదు వందల శ్లోకాలు ఇవి." },
      gist: [],
    },
    {
      id: "saundaryalahari-parayana", deity: "devi",
      name: { roman: "Saundaryalaharī", deva: "सौन्दर्यलहरी", tel: "సౌందర్యలహరి" },
      source: { roman: "Ādi Śaṅkarācārya", deva: "आदि शङ्कराचार्य", tel: "ఆది శంకరాచార్యులు" },
      span: { roman: "100 ślokas", deva: "१०० श्लोक", tel: "100 శ్లోకాలు" },
      tagline: { roman: "A hundred verses to the Goddess, read whole.", deva: "देवी की सौ श्लोकों में स्तुति, पूरी पढ़ी जाती है।", tel: "అమ్మవారిపై చెప్పిన వంద శ్లోకాలు ఇవి. వందా ఒకేసారి చదువుతారు." },
      gist: [
        { roman: "The first forty-one verses are the Ānandalaharī. The rest describe the Goddess from head to foot. Read the hundred at one sitting, or at the pace your family or your guru has set.", deva: "पहले इकतालीस श्लोक आनन्दलहरी हैं। बाकी श्लोक देवी का सिर से चरण तक वर्णन करते हैं। सौ श्लोक एक बैठक में पढ़ें, या अपने परिवार या गुरु की रीति से।", tel: "మొదటి నలభై ఒక్క శ్లోకాలు ఆనందలహరి. మిగిలినవి అమ్మవారిని శిరస్సు నుంచి పాదాల వరకు వర్ణిస్తాయి. వంద శ్లోకాలూ ఒకేసారి చదవండి, లేదా మీ ఇంటి పద్ధతి ప్రకారం గానీ, గురువు చెప్పినట్టు గానీ చదవండి." },
      ],
      when: { roman: "Fridays, Pūrṇimā and Navarātri.", deva: "शुक्रवार, पूर्णिमा और नवरात्रि।", tel: "శుక్రవారాలు, పౌర్ణమి, నవరాత్రులు మంచి రోజులు." },
    },
    {
      id: "valmiki-ramayana-parayana", deity: "vishnu",
      name: { roman: "Vālmīki Rāmāyaṇa", deva: "वाल्मीकि रामायण", tel: "వాల్మీకి రామాయణ" },
      source: { roman: "Vālmīki · the whole Rāmāyaṇa", deva: "वाल्मीकि · सम्पूर्ण रामायण", tel: "వాల్మీకి · సంపూర్ణ రామాయణం" },
      span: { roman: "7 kāṇḍas · 645 sargas", deva: "७ काण्ड · ६४५ सर्ग", tel: "7 కాండలు · 645 సర్గలు" },
      tagline: { roman: "The whole of Vālmīki's poem, read from the first sarga to the last.", deva: "वाल्मीकि का पूरा काव्य, पहले सर्ग से आख़िरी सर्ग तक।", tel: "వాల్మీకి కావ్యం మొత్తం ఇక్కడ ఉంది. మొదటి సర్గ నుంచి చివరి సర్గ వరకు చదువుతారు." },
      gist: [
        { roman: "The text is given below, kāṇḍa by kāṇḍa, in the order it is read. The book prints no division into days. Read at the pace your family or your guru has set.", deva: "पाठ नीचे काण्डों के क्रम से दिया गया है। ग्रन्थ में दिनों का बँटवारा नहीं छपा है, इसलिए अपने परिवार या गुरु की रीति से पढ़ें।", tel: "పాఠం కింద కాండల వారీగా, చదివే క్రమంలోనే ఉంది. పుస్తకంలో రోజుల విభజన లేదు. మీ ఇంటి పద్ధతి ప్రకారం గానీ, గురువు చెప్పినట్టు గానీ చదవండి." },
      ],
    },
    {
      id: "narayaniyam-parayana", deity: "vishnu",
      name: { roman: "Nārāyaṇīyam", deva: "नारायणीयम्", tel: "నారాయణీయం" },
      source: { roman: "Nārāyaṇa Bhaṭṭatiri · the Bhāgavata in a hundred daśakas", deva: "नारायण भट्टतिरि · सौ दशकों में भागवत", tel: "నారాయణ భట్టతిరి · వంద దశకాల్లో భాగవతం" },
      span: { roman: "100 daśakas · 1036 ślokas", deva: "१०० दशक · १०३६ श्लोक", tel: "100 దశకాలు · 1036 శ్లోకాలు" },
      tagline: { roman: "The story of the Bhāgavata in a hundred daśakas, addressed to the Lord of Guruvāyūr.", deva: "सौ दशकों में भागवत की कथा, गुरुवायूर के भगवान् को सम्बोधित।", tel: "వంద దశకాలలో భాగవత కథను చెబుతారు. దీన్ని గురువాయూరు స్వామిని ఉద్దేశించి రాశారు." },
      gist: [
        { roman: "The text is given below, daśaka by daśaka, in the order it is read. The book prints no division into days. Read at the pace your family or your guru has set.", deva: "पाठ नीचे दशकों के क्रम से दिया गया है। ग्रन्थ में दिनों का बँटवारा नहीं छपा है, इसलिए अपने परिवार या गुरु की रीति से पढ़ें।", tel: "పాఠం కింద దశకాల వారీగా, చదివే క్రమంలోనే ఉంది. పుస్తకంలో రోజుల విభజన లేదు. మీ ఇంటి పద్ధతి ప్రకారం గానీ, గురువు చెప్పినట్టు గానీ చదవండి." },
      ],
    },
    {
      id: "gurucaritam-saptaha", deity: "guru",
      name: { roman: "Śrī Gurucaritam Saptāha", deva: "श्रीगुरुचरितम् सप्ताह", tel: "శ్రీ గురుచరితం సప్తాహం" },
      source: { roman: "Vāsudevānanda Sarasvatī · Dvisāhasrī, in Sanskrit", deva: "वासुदेवानन्द सरस्वती · द्विसाहस्री, संस्कृत", tel: "వాసుదేవానంద సరస్వతి · ద్విసాహస్రి, సంస్కృతం" },
      span: { roman: "23 adhyāyas · seven days", deva: "२३ अध्याय · सात दिन", tel: "23 అధ్యాయాలు · ఏడు రోజులు" },
      tagline: { roman: "Seven days, divided where the book itself divides them.", deva: "सात दिन, जैसे ग्रन्थ ख़ुद बाँटता है।", tel: "ఏడు రోజుల్లో చదువుతారు. రోజుకు ఎంత చదవాలో పుస్తకమే చెబుతుంది." },
      gist: [
        { roman: "This is the Sanskrit Gurucaritam, and it is read in seven days of its own. The days used for the Marathi Guru Caritra do not apply to it. That is a longer book.", deva: "यह संस्कृत गुरुचरितम् है, और इसका पाठ इसके अपने सात दिनों में होता है। मराठी गुरुचरित्र के दिन इस पर लागू नहीं होते, क्योंकि वह बड़ा ग्रन्थ है।", tel: "ఇది సంస్కృత గురుచరితం. దీనికి సొంత ఏడు రోజుల విభజన ఉంది. మరాఠీ గురుచరిత్ర రోజులు దీనికి వర్తించవు. అది పెద్ద గ్రంథం." },
        { roman: "Each day begins with the worship of the book and the Śrīgurustuti. Each day ends with the closing worship and the stotra of apology, which is part of the same Gurustuti.", deva: "रोज़ शुरुआत में ग्रन्थ-पूजन और श्रीगुरुस्तुति करें। रोज़ अन्त में उत्तर-पूजन और अपराध-क्षमापन स्तोत्र पढ़ें, जो इसी गुरुस्तुति का भाग है।", tel: "ప్రతిరోజూ మొదట పుస్తక పూజ, శ్రీగురుస్తుతి. ప్రతిరోజూ చివర ఉత్తర పూజ, అపరాధ క్షమాపణ స్తోత్రం. ఆ స్తోత్రం ఇదే గురుస్తుతిలో ఒక భాగం." },
      ],
      schedules: [
        { span: { roman: "Seven days", deva: "सात दिन", tel: "ఏడు రోజులు" }, how: { roman: "Day 1 to the end of adhyāya 4. Day 2 to 9. Day 3 to 14. Day 4 to 17. Day 5 to 19. Day 6 to 21. Day 7 to 23, and then the two rahasyas.", deva: "पहले दिन अध्याय ४ के अन्त तक पढ़ें। दूसरे दिन ९ तक, तीसरे दिन १४ तक, चौथे दिन १७ तक, पाँचवें दिन १९ तक, और छठे दिन २१ तक। सातवें दिन २३ तक पढ़ें, फिर दोनों रहस्य।", tel: "మొదటి రోజు 4వ అధ్యాయం చివరి వరకు. రెండో రోజు 9 వరకు. మూడో రోజు 14 వరకు. నాలుగో రోజు 17 వరకు. అయిదో రోజు 19 వరకు. ఆరో రోజు 21 వరకు. ఏడో రోజు 23 వరకు, తర్వాత రెండు రహస్యాలు." } },
      ],
    },
  ];
  /* The niyama is the same for every pārāyaṇa here, so it is written once
     rather than repeated eight times with small drifts. */
  const niyama = [
    { roman: "State the saṅkalpa on the first day — the text, the count of days, and what it is undertaken for. A pārāyaṇa without a stated end is a habit, not a vow.",
      deva: "पहले दिन संकल्प करें, जिसमें ग्रन्थ, कितने दिन, और किस लिए, यह बोलें। अगर समाप्ति तय न हो, तो पारायण केवल अभ्यास है, व्रत नहीं।",
      tel: "మొదటి రోజు సంకల్పం చెప్పుకోవాలి. ఏ గ్రంథం చదువుతున్నారో, ఎన్ని రోజులు చదువుతారో, దేని కోసం చదువుతున్నారో చెప్పాలి. ముగింపు చెప్పకుండా చేసే పారాయణం అలవాటే అవుతుంది, నోము కాదు." },
    { roman: "The same seat, the same hour, facing the same direction, every day of it.",
      deva: "रोज़ उसी आसन पर, उसी समय, उसी दिशा में बैठें।",
      tel: "ప్రతిరోజూ ఒకే సమయంలో, ఒకే ఆసనం మీద, ఒకే దిక్కుకు తిరిగి కూర్చుని పారాయణ చేస్తారు." },
    { roman: "Aloud, and at the pace the metre asks — not silently and not hurried to finish.",
      deva: "ज़ोर से और छन्द की लय में पढ़ें। न मन में चुपचाप, न जल्दी-जल्दी।",
      tel: "మనసులో కాకుండా పైకి చదువుతారు. తొందరపడకుండా, శ్లోకం నడకకు తగిన వేగంతో చదవాలి." },
    { roman: "If a day is missed, say so plainly and begin the count again — the tradition would rather have a short reading finished than a long one abandoned.",
      deva: "अगर कोई दिन छूट जाये, तो साफ़ कहकर गिनती फिर से शुरू करें। अधूरे लम्बे पाठ से पूरा छोटा पाठ अच्छा है।",
      tel: "ఒక రోజు తప్పితే అది స్పష్టంగా చెప్పి లెక్క మళ్ళీ మొదటి నుంచి మొదలుపెట్టాలి. సగంలో వదిలిన పెద్ద పారాయణం కంటే పూర్తి చేసిన చిన్న పారాయణమే మేలు." },
    { phala: true, roman: "Close with the phalaśruti, and give something away on the last day — food, a book, or the reading itself, aloud, to someone who cannot read it.",
      deva: "फलश्रुति पढ़कर समापन करें। आख़िरी दिन कुछ दान करें, जैसे अन्न, कोई ग्रन्थ, या जो पढ़ नहीं सकते उन्हें ज़ोर से पढ़कर सुनाना।",
      tel: "చివర ఉండే ఫలశ్రుతి, అంటే ఫలం చెప్పే భాగం, చదివి ముగించాలి. చివరి రోజు ఏదైనా దానం చేయాలి. అన్నం పెట్టవచ్చు, పుస్తకం ఇవ్వవచ్చు, లేదా చదవలేని వారికి పైకి చదివి వినిపించవచ్చు." },
  ];
  const niyamaNoPhala = {
    roman: "This text has no phalaśruti, so close where the text ends. On the last day, give something away: food, a book, or the reading itself, aloud, to someone who cannot read it.",
    deva: "इस ग्रन्थ में फलश्रुति नहीं है, इसलिए ग्रन्थ जहाँ ख़त्म हो, वहीं समापन करें। आख़िरी दिन कुछ दान करें, जैसे अन्न, कोई ग्रन्थ, या जो पढ़ नहीं सकते उन्हें ज़ोर से पढ़कर सुनाना।",
    tel: "ఈ గ్రంథంలో ఫలం చెప్పే ఆ చివరి భాగం లేదు. కాబట్టి గ్రంథం ముగిసిన చోటనే ముగించాలి. చివరి రోజు ఏదైనా దానం చేయాలి. అన్నం పెట్టవచ్చు, పుస్తకం ఇవ్వవచ్చు, లేదా చదవలేని వారికి పైకి చదివి వినిపించవచ్చు." };
  const byId = {};
  list.forEach((p) => { byId[p.id] = p; });
  return { list, byId, niyama, niyamaNoPhala, get: (id) => byId[id] || null };
})();
