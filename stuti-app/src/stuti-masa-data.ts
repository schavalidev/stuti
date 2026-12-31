import { STUTI_NOMU } from "./stuti-nomu-data";
import { AKSHARA_PANCHANGA } from "./stuti-panchanga-engine";
import { STUTI_PARAYANA } from "./stuti-parayana-data";
import { STUTI_PROV } from "./stuti-provenance";
import { STUTI_VRATA } from "./stuti-vrata-data";

/* ============================================================
   STUTI — मासः, the month itself
   The other lenses cut the library by what a text is, who it is
   for, or when a single day falls. This one cuts by the month
   that holds the day — what a house keeps all through Śrāvaṇa or
   all through Kārtika, not just on the one date inside it that
   has a name. Vratas, nomulu and pārāyaṇas already carry their
   own month; this file only points at them, it does not repeat
   them — the cross-references below are read off each one's own
   rule or when field, so a new vrata added elsewhere is missed
   here until it is taught to this list, not silently wrong.
   ============================================================ */
export const STUTI_MASA = (function () {
  const M = { caitra: 0, vaisakha: 1, jyeshtha: 2, ashadha: 3, shravana: 4, bhadrapada: 5,
              ashvina: 6, kartika: 7, margashirsha: 8, pausha: 9, magha: 10, phalguna: 11 };

  function currentIdx() {
    try {
      const P = AKSHARA_PANCHANGA, loc = P.locations.find((l) => l.id === "ujjain") || P.locations[0];
      const pa = P.forDay(new Date(), loc);
      return typeof pa.masaIdx === "number" ? pa.masaIdx : new Date().getMonth();
    } catch (e) { return new Date().getMonth(); }
  }

  /* ---------- the two spans: kept across months, not inside one ---------- */
  const spans = {
    chaturmasya: {
      id: "chaturmasya",
      name: { roman: "Cāturmāsya", deva: "चातुर्मास्य", tel: "చాతుర్మాస్యం" },
      months: [M.ashadha, M.shravana, M.bhadrapada, M.ashvina],
      rule: { roman: "Āṣāḍha Śukla Ekādaśī (Śayanī) to Kārtika Śukla Ekādaśī or Dvādaśī (Prabodhinī)",
              deva: "आषाढ शुक्ल एकादशी (शयनी) से कार्तिक शुक्ल एकादशी या द्वादशी (प्रबोधिनी) तक",
              tel: "ఆషాఢ శుద్ధ ఏకాదశి (శయనీ) నుండి కార్తిక శుద్ధ ఏకాదశి గానీ ద్వాదశి గానీ (ప్రబోధిని) వరకు ఉంటుంది." },
      gist: [
        { roman: "Four months named for Viṣṇu's own rest — he is said to turn to sleep on Śayanī Ekādaśī and wake on Prabodhinī — kept by sannyāsis as a halt to their wandering, and by households as a season of one held restraint rather than four separate ones. What is given up is usually named at the start and kept for the whole span: a vegetable, a taste, an hour of silence, not renewed month to month.",
          deva: "ये चार महीने विष्णु की नींद के नाम पर हैं। कहते हैं कि वे शयनी एकादशी को सो जाते हैं और प्रबोधिनी एकादशी को जागते हैं। संन्यासी इन दिनों घूमना रोककर एक ही जगह रहते हैं। गृहस्थ चारों महीने एक ही नियम निभाते हैं, चार अलग-अलग नियम नहीं। क्या छोड़ना है, यह शुरू में ही तय कर लिया जाता है, जैसे कोई सब्ज़ी, कोई स्वाद या कुछ देर का मौन, और यह महीने-दर-महीने नहीं बदलता।",
          tel: "విష్ణువు నిద్రను బట్టి ఈ నాలుగు మాసాలకు పేరు వచ్చింది. శయనీ ఏకాదశి నాడు ఆయన శయనిస్తాడని, ప్రబోధిని నాడు మేల్కొంటాడని చెబుతారు. సన్యాసులు ఈ కాలంలో సంచారం ఆపి ఒకేచోట ఉంటారు. గృహస్థులు నాలుగు వేర్వేరు నియమాలు కాకుండా, ఒకే నియమాన్ని నాలుగు నెలలూ పాటిస్తారు. ఏది వదిలిపెడతారో మొదట్లోనే నిర్ణయించుకుంటారు. ఒక కూర, ఒక రుచి, మౌనం కోసం ఒక వేళ, ఇలా ఏదైనా పెట్టుకోవచ్చు. అది నెలనెలా మారదు." },
      ],
      dos: [
        { roman: "Name the one thing being given up on Śayanī Ekādaśī itself, aloud, so the vow has a stated start.", deva: "शयनी एकादशी के दिन ही, जो चीज़ छोड़नी है उसका नाम ज़ोर से बोलकर लें, ताकि व्रत की शुरुआत पक्की हो जाए।", tel: "శయనీ ఏకాదశి నాడే ఏది వదిలిపెడతారో పైకి చెప్పి నిర్ణయించుకోవాలి. వ్రతానికి స్పష్టమైన ఆరంభం ఉండాలి." },
        { roman: "Keep the same restraint for all four months rather than a different one each month.", deva: "चारों महीने एक ही नियम निभाएँ, हर महीने अलग नियम न रखें।", tel: "నాలుగు నెలలూ ఒకే నియమం పాటించాలి, నెలకో నియమం కాదు." },
      ],
      donts: [
        { roman: "Do not begin a wedding, a house-warming or other new undertaking within the span — Kārtika Śukla Ekādaśī is the traditional wait.", deva: "इन दिनों में विवाह, गृहप्रवेश या कोई और नया काम शुरू न करें। परम्परा से लोग कार्तिक शुक्ल एकादशी तक रुकते हैं।", tel: "ఈ కాలంలో వివాహం, గృహప్రవేశం, ఇతర కొత్త పనులు మొదలుపెట్టరాదు. సంప్రదాయం కార్తిక శుద్ధ ఏకాదశి వరకు వేచి ఉంటుంది." },
        { roman: "Do not treat the four months as four separate vows; break one and the whole term is usually begun again.", deva: "चारों महीनों को चार अलग व्रत न समझें। एक में भी चूक हो जाए तो आम तौर पर पूरा व्रत फिर से शुरू किया जाता है।", tel: "నాలుగు నెలలను నాలుగు వేర్వేరు వ్రతాలుగా భావించరాదు. ఒక నెలలో తప్పితే సాధారణంగా మొత్తం కాలం మళ్ళీ మొదటి నుంచి మొదలుపెట్టాలి." },
      ],
      source: { roman: "Followed by Vaiṣṇava and Smārta households alike, though the exact restraint kept is a family or personal choice rather than a fixed rule.",
                deva: "वैष्णव और स्मार्त दोनों परिवार इसे मानते हैं, हालाँकि त्यागी जाने वाली वस्तु परिवार या व्यक्ति की अपनी पसन्द है, कोई निश्चित नियम नहीं।",
                tel: "వైష్ణవ, స్మార్త కుటుంబాలు రెండూ దీన్ని పాటిస్తాయి. ఏది వదిలిపెట్టాలన్నది మాత్రం ఆ కుటుంబం ఇష్టం, లేదా ఎవరి ఇష్టం వాళ్ళది. దానికి స్థిరమైన నియమం లేదు." },
    },
    dhanurmasa: {
      id: "dhanurmasa",
      name: { roman: "Dhanurmāsa · Śūnya Māsa", deva: "धनुर्मास · शून्य मास", tel: "ధనుర్మాసం · శూన్యమాసం" },
      months: [M.margashirsha, M.pausha],
      rule: { roman: "The sun's own month in Dhanu rāśi — roughly mid-December to mid-January, so it closes Mārgaśīrṣa and opens most of Puṣya",
              deva: "धनु राशि में सूर्य का अपना मास — लगभग मध्य दिसम्बर से मध्य जनवरी तक, अर्थात् मार्गशीर्ष का अन्त और पौष का अधिकांश भाग",
              tel: "సూర్యుడు ధనూరాశిలో ఉండే నెల ఇది. సుమారు డిసెంబరు మధ్య నుండి జనవరి మధ్య వరకు ఉంటుంది. మార్గశిర మాసం చివరి భాగం, పుష్య మాసంలో ఎక్కువ భాగం ఇందులో వస్తాయి." },
      gist: [
        { roman: "A solar month rather than a lunar one, and kept mainly in Tamil and Andhra Vaiṣṇava households: pūjā is moved to before sunrise for its whole length, the Tiruppāvai or an equivalent is recited a verse a day, and the threshold is given its most elaborate muggu of the year. It is also called Śūnya Māsa — the empty month — because weddings and other beginnings are set aside for its length, the way they are through Cāturmāsya.",
          deva: "यह चन्द्रमा का नहीं, सूर्य का महीना है, और ज़्यादातर तमिल और आन्ध्र के वैष्णव घरों में मनाया जाता है। पूरे महीने पूजा सूर्योदय से पहले होती है। रोज़ तिरुप्पावै या ऐसे ही किसी स्तोत्र का एक-एक पद्य पढ़ा जाता है, और देहली पर साल का सबसे बड़ा मुग्गु बनाया जाता है। इसे शून्य मास भी कहते हैं, क्योंकि चातुर्मास्य की तरह इन दिनों भी विवाह और दूसरे नए काम टाल दिए जाते हैं।",
          tel: "ఇది చాంద్రమాన మాసం కాదు, సౌరమాన మాసం. దీన్ని ముఖ్యంగా తమిళ, ఆంధ్ర వైష్ణవ ఇళ్లలో పాటిస్తారు. నెలంతా పూజ సూర్యోదయానికి ముందే చేస్తారు. తిరుప్పావై గానీ అటువంటిదే గానీ రోజుకు ఒక పాశురం చొప్పున చదువుతారు. ఏడాదిలోకెల్లా పెద్ద ముగ్గు ఈ నెలలోనే గడపకు వేస్తారు. దీన్ని శూన్యమాసం అని కూడా అంటారు. చాతుర్మాస్యంలో లాగే ఈ కాలంలో కూడా వివాహాలు, కొత్త పనులు వాయిదా వేస్తారు." },
      ],
      dos: [
        { roman: "Move the household pūjā to before sunrise for the month's length, even where the rest of the year keeps it later.", deva: "साल भर आपकी पूजा देर से होती हो, तब भी इस पूरे महीने पूजा सूर्योदय से पहले करें।", tel: "సంవత్సరమంతా పూజ ఆలస్యంగా చేసినా, ఈ నెలంతా సూర్యోదయానికి ముందే చేయాలి." },
        { roman: "Recite one pāsuram of the Tiruppāvai a day where that is the family's practice, finishing the thirty on the last day.", deva: "अगर परिवार की रीति हो, तो रोज़ तिरुप्पावै का एक पद्य पढ़ें, ताकि आखिरी दिन तक तीसों पूरे हो जाएँ।", tel: "కుటుంబ ఆచారమైతే తిరుప్పావై ఒక్కో పాశురం రోజుకొకటి పఠించి, చివరి రోజు ముప్పైయీ పూర్తి చేయాలి." },
      ],
      donts: [
        { roman: "Do not schedule a wedding or a gṛhapraveśam within it — the reason it is called the empty month.", deva: "इस महीने विवाह या गृहप्रवेश न रखें। इसीलिए इसे शून्य मास कहते हैं।", tel: "ఇందులో వివాహం, గృహప్రవేశం పెట్టుకోరాదు. అందుకే దీన్ని శూన్యమాసం అంటారు." },
        { roman: "Do not treat it as identical to Cāturmāsya — the two overlap only at the edges and are kept for different reasons.", deva: "इसे चातुर्मास्य जैसा न समझें। दोनों बस किनारों पर मिलते हैं, और अलग-अलग कारणों से मनाए जाते हैं।", tel: "దీన్ని చాతుర్మాస్యంతో సమానంగా భావించరాదు. ఇవి రెండూ అంచుల్లో మాత్రమే కలుస్తాయి. రెండింటినీ వేర్వేరు కారణాల వల్ల పాటిస్తారు." },
      ],
      source: { roman: "Reckoned by the sun's transit, not the moon, so its dates hold across amānta and pūrṇimānta households alike; the exact start can differ by a day depending on the sāyana/nirayana the almanac uses.",
                deva: "यह सूर्य-संक्रमण से गिना जाता है, चन्द्र से नहीं, इसलिए अमान्त और पूर्णिमान्त दोनों घरों में तिथियाँ समान रहती हैं; पञ्चांग के सायन/निरयन गणना भेद से आरम्भ में एक दिन का अन्तर हो सकता है।",
                tel: "దీన్ని సూర్య సంక్రమణాన్ని బట్టి లెక్కిస్తారు, చంద్రుణ్ణి బట్టి కాదు. అందుకే అమాంత, పూర్ణిమాంత ఇళ్ళ రెండింటిలోనూ తేదీలు ఒకటే ఉంటాయి. పంచాంగం సాయన లెక్క వాడిందా, నిరయన లెక్క వాడిందా అన్నదాన్ని బట్టి ఆరంభంలో ఒక రోజు తేడా రావచ్చు." },
    },
  };

  const list = [
    { id: "caitra", idx: M.caitra, name: { roman: "Caitra", deva: "चैत्र", tel: "చైత్ర" }, greg: "Mid-March – mid-April",
      tagline: { roman: "The year turns over — Ugādi's new pañcāṅga, and Rāma's birth nine days later.", deva: "साल की शुरुआत, उगादि का नया पञ्चांग, और नौ दिन बाद राम-जन्म।", tel: "సంవత్సరం మారే సమయం ఇది. ఉగాది నాడు కొత్త పంచాంగం చదువుతారు. తొమ్మిది రోజుల తరువాత శ్రీరాముడు జన్మించిన రోజు వస్తుంది." },
      gist: [{ roman: "Caitra Śukla Pratipadā opens the saṃvatsara, read out fresh at Ugādi in the pañcāṅga śravaṇam; the same bright fortnight closes on Rāma Navamī, so the month runs from one beginning to another. Its first nine days are also kept as Vasanta Navarātri, the Mother's spring nine nights alongside the epic's own.",
        deva: "चैत्र शुक्ल प्रतिपदा से नया संवत्सर शुरू होता है, और उगादि के दिन नया पञ्चांग सुनाया जाता है। वही शुक्ल पक्ष राम नवमी पर पूरा होता है, यानी यह महीना एक शुरुआत से दूसरी शुरुआत तक चलता है। इसके पहले नौ दिन वसन्त नवरात्रि भी हैं, माता की वसन्त की नौ रातें, और साथ में रामकथा की अपनी नौ रातें।",
        tel: "చైత్ర శుద్ధ పాడ్యమితో సంవత్సరం మొదలవుతుంది. ఉగాది నాడు కొత్త పంచాంగం చదివి వినిపిస్తారు. అదే శుద్ధ పక్షం రామనవమితో ముగుస్తుంది. ఇలా ఈ మాసం ఒక ఆరంభం నుండి మరో ఆరంభం వరకు సాగుతుంది. మొదటి తొమ్మిది రోజులు వసంత నవరాత్రి కూడా. అమ్మవారికి వసంతపు తొమ్మిది రాత్రులు, రామకథ తొమ్మిది రోజులు ఒకేసారి వస్తాయి." }],
      nishtas: [{ name: { roman: "Ugādi Saṅkalpa", deva: "उगादि संकल्प", tel: "ఉగాది సంకల్పం" },
        detail: { roman: "Take a vow for the year on Pratipadā — a text to finish, a monthly dāna, or a new habit.",
          deva: "प्रतिपदा के दिन ही साल भर के लिए एक संकल्प लें, जैसे कोई ग्रंथ पूरा पढ़ना, हर महीने कोई दान, या कोई नई आदत।",
          tel: "పాడ్యమి నాడే ఈ ఏడాదికి ఒక సంకల్పం తీసుకోండి. పూర్తి చేయాలనుకున్న గ్రంథం గానీ, నెలనెలా చేసే దానం గానీ, ఒక కొత్త అలవాటు గానీ." } }],
      dana: { roman: "Ugādi Paccaḍi is placed at the doorstep before the house eats it, and shared with everyone, all six tastes.",
        deva: "उगादि पच्चडि घर में खाने से पहले देहली पर रखा जाता है, और फिर छहों स्वादों के साथ सबको बाँटा जाता है।",
        tel: "ఉగాది పచ్చడి ఇంట్లో తినే ముందు గడపకు పెడతారు. ఆరు రుచుల పచ్చడిని అందరికీ పంచుతారు." },
      recite: [{ deity: "vishnu", m: "sahasranama" }] },

    { id: "vaisakha", idx: M.vaisakha, name: { roman: "Vaiśākha", deva: "वैशाख", tel: "వైశాఖ" }, greg: "Mid-April – mid-May",
      tagline: { roman: "The hottest month of the year — giving water is its main dāna.", deva: "यह साल का सबसे गर्म महीना है, और पानी का दान इसका मुख्य धर्म है।", tel: "ఏడాదిలో అన్నిటికంటే వేడి నెల ఇది. నీళ్ళు దానం చేయడమే ఈ నెల ముఖ్య ధర్మం." },
      gist: [{ roman: "Vaiśākha carries more descents than any other month — Narasiṁha, Paraśurāma and Vāmana are all born in it — but the month is known first for its own snāna-dāna māhātmya: bathing before sunrise and giving what the heat makes precious, water and shade, is said to outweigh dāna given at any other time.",
        deva: "किसी और महीने से ज़्यादा अवतार वैशाख में हुए। नृसिंह, परशुराम और वामन तीनों इसी महीने में जन्मे। फिर भी यह महीना सबसे पहले अपने स्नान और दान की महिमा के लिए जाना जाता है। सूर्योदय से पहले स्नान करना, और गर्मी में जो चीज़ें कीमती हो जाती हैं, जैसे पानी और छाया, उनका दान करना, किसी और समय के दान से बढ़कर माना गया है।",
        tel: "మరే మాసంలోనూ ఇన్ని అవతారాలు జరగలేదు. నృసింహుడు, పరశురాముడు, వామనుడు ముగ్గురూ వైశాఖంలోనే జన్మించారు. అయినా ఈ మాసానికి ముందుగా పేరు తెచ్చింది స్నాన దాన మాహాత్మ్యమే. సూర్యోదయానికి ముందు స్నానం చేస్తారు. ఎండలో విలువైనవి నీరు, నీడ. వాటిని దానం చేయడం మరే కాలపు దానం కన్నా మిన్న అని చెబుతారు." }],
      nishtas: [{ name: { roman: "Vaiśākha Snānam", deva: "वैशाख स्नानम्", tel: "వైశాఖ స్నానం" },
        detail: { roman: "A bath before sunrise every day of the month — the main observance of this month.",
          deva: "पूरे महीने सूर्योदय से पहले स्नान करें। यही इस महीने का मुख्य नियम है।",
          tel: "నెలంతా ఎండ ముదరకముందే, తెల్లవారుజామునే స్నానం చేస్తారు. ఈ నెల ముఖ్య నియమం ఇదే." } }],
      dana: { roman: "Water, fans and footwear — given at a well or a roadside pandal, for whoever is walking in the heat.",
        deva: "धूप में चलने वालों के लिए पानी, पंखे और जूते किसी कुएँ पर या रास्ते के पण्डाल पर दिए जाते हैं।",
        tel: "ఎండలో నడిచేవాళ్ళ కోసం బావి దగ్గర గానీ దారిపక్క చలివేంద్రంలో గానీ నీళ్ళు, విసనకర్రలు, చెప్పులు ఇస్తారు." },
      recite: [{ deity: "hanuman", m: "calisa" }] },

    { id: "jyeshtha", idx: M.jyeshtha, name: { roman: "Jyeṣṭha", deva: "ज्येष्ठ", tel: "జ్యేష్ఠ" }, greg: "Mid-May – mid-June",
      tagline: { roman: "The peak of the heat — Vaṭa Sāvitrī's banyan, and water given before anything else.", deva: "सबसे तेज़ गर्मी का महीना, वट सावित्री का वृक्ष, और सबसे पहले पानी का दान।", tel: "ఎండలు బాగా మండే సమయం ఇది. వట సావిత్రి నాడు మర్రిచెట్టును పూజిస్తారు. ఈ నెలలో అన్నిటికంటే ముందు నీళ్ళు దానం చేస్తారు." },
      gist: [{ roman: "Jyeṣṭha is named for its star, Jyeṣṭhā, but kept for its heat — the Vaiśākha custom of the dawn bath and the water-pot given away often runs on into it, and the month's one great vrata, Vaṭa Sāvitrī in the north, is itself kept at a tree for its shade as much as its story.",
        deva: "ज्येष्ठ का नाम ज्येष्ठा नक्षत्र से पड़ा है, पर यह महीना अपनी गर्मी के लिए जाना जाता है। वैशाख की सुबह के स्नान और पानी के कलश के दान की रीति अक्सर इसमें भी चलती रहती है। इस महीने का एक बड़ा व्रत है उत्तर भारत की वट सावित्री, जो वृक्ष की छाया के लिए भी उतना ही रखा जाता है जितना उसकी कथा के लिए।",
        tel: "జ్యేష్ఠ అనే పేరు జ్యేష్ఠా నక్షత్రం నుండి వచ్చింది. అయినా ఈ మాసానికి పేరు తెచ్చింది దాని వేడే. వైశాఖంలోని తెల్లవారుజాము స్నానం, జలకలశ దానం చాలావరకు ఈ నెలలోకి కూడా కొనసాగుతాయి. ఈ మాసంలో ఉత్తరాదిలో చేసే వట సావిత్రి పెద్ద వ్రతం. దాన్ని కథ కోసం ఎంత పాటిస్తారో, చెట్టు నీడ కోసం కూడా అంతే పాటిస్తారు." }],
      nishtas: [{ name: { roman: "Jala-dāna Niyama", deva: "जलदान नियम", tel: "జలదాన నియమం" },
        detail: { roman: "Water kept out for birds and travellers through the month, and a pot of water given at a temple or a crossroads — Jyeṣṭha's observance.",
          deva: "ज्येष्ठ का नियम यह है कि पूरे महीने पक्षियों और राहगीरों के लिए पानी रखें, और मंदिर या चौराहे पर पानी का कलश दान करें।",
          tel: "నెలంతా పక్షులకు, బాటసారులకు నీళ్ళు పెడతారు. గుడి దగ్గర గానీ నాలుగు దారుల కూడలిలో గానీ నీళ్ళ కలశం దానం చేస్తారు. ఇదే జ్యేష్ఠ మాసపు నియమం." } }],
      dana: { roman: "A pot of water and a fan, given to a brāhmaṇa or left at a shaded stop for anyone walking.",
        deva: "पानी का कलश और पंखा किसी ब्राह्मण को दें, या किसी छायादार जगह पर राहगीरों के लिए रख दें।",
        tel: "నీళ్ళ కలశం, విసనకర్ర ఒక బ్రాహ్మణుడికి ఇస్తారు. లేదా నీడ ఉన్న చోట నడిచేవాళ్ళ కోసం ఉంచుతారు." },
      recite: [{ deity: "devi", m: "lalita sahasra" }] },

    { id: "ashadha", idx: M.ashadha, name: { roman: "Āṣāḍha", deva: "आषाढ", tel: "ఆషాఢ" }, greg: "Mid-June – mid-July",
      tagline: { roman: "The rains gather, Vyāsa is honoured, and Cāturmāsya begins.", deva: "बारिश आने लगती है, व्यास का सम्मान होता है, और चातुर्मास्य शुरू होता है।", tel: "వర్షాలు మొదలవుతాయి. వ్యాసుణ్ణి పూజిస్తారు. చాతుర్మాస్యం కూడా ఈ నెలలోనే మొదలవుతుంది." },
      gist: [{ roman: "Āṣāḍha Śukla Pūrṇimā is Guru Pūrṇimā, kept for Vyāsa and for every teacher after him; nine days earlier, Śayanī Ekādaśī opens the four months of Cāturmāsya, so the month both closes the year's teaching and opens its longest season of restraint.",
        deva: "आषाढ शुक्ल पूर्णिमा गुरु पूर्णिमा है, जो व्यास के लिए और उनके बाद हर गुरु के लिए मनाई जाती है। इससे नौ दिन पहले शयनी एकादशी से चातुर्मास्य के चार महीने शुरू होते हैं। इस तरह यह महीना साल की पढ़ाई को पूरा भी करता है और संयम के सबसे लम्बे समय को शुरू भी करता है।",
        tel: "ఆషాఢ పౌర్ణమిని గురుపూర్ణిమ అంటారు. ఈ రోజు వ్యాసునికి, ఆయన తరువాతి ప్రతి గురువుకూ అంకితం. దానికి తొమ్మిది రోజుల ముందు శయనీ ఏకాదశితో చాతుర్మాస్యపు నాలుగు నెలలు మొదలవుతాయి. ఈ మాసం సంవత్సరపు విద్యను ముగిస్తుంది. అదే సమయంలో సంయమనపు అతిపెద్ద కాలాన్ని మొదలుపెడుతుంది." }],
      nishtas: [{ span: "chaturmasya" }],
      dana: { roman: "Dakṣiṇā to your guru on Guru Pūrṇimā — a book, a cloth, or a gift.",
        deva: "गुरु पूर्णिमा पर अपने गुरु को दक्षिणा दें, जैसे कोई पुस्तक, वस्त्र या कोई और भेंट।",
        tel: "గురుపూర్ణిమ నాడు గురువుకు దక్షిణ ఇస్తారు. పుస్తకం గానీ, బట్టలు గానీ, ఏదైనా కానుక గానీ." },
      recite: [{ deity: "guru", m: "guru stotram" }] },

    { id: "shravana", idx: M.shravana, name: { roman: "Śrāvaṇa", deva: "श्रावण", tel: "శ్రావణ" }, greg: "Mid-July – mid-August",
      tagline: { roman: "The month with the most vratas — Varalakṣmī, Nāga Pañcamī, and a vrata for every day of the week.", deva: "सबसे ज़्यादा व्रतों का महीना, वरलक्ष्मी, नाग पंचमी, और सप्ताह के हर दिन एक व्रत।", tel: "ఏడాదిలో అన్నిటికంటే ఎక్కువ వ్రతాలు ఉండే నెల. వరలక్ష్మి వ్రతం, నాగ పంచమి, వారంలో ప్రతి రోజుకూ ఒక వ్రతం ఉంటుంది." },
      gist: [{ roman: "No other month carries as many kept days: Nāga Pañcamī, Varalakṣmī Vratam, Kṛṣṇa Janmāṣṭamī and Hayagrīva Jayantī all fall within it, and its Mondays, Tuesdays, Fridays and Sundays each carry their own vrata besides. It sits inside Cāturmāsya's second month, so the restraint continues underneath all of it.",
        deva: "किसी और महीने में इतने व्रत और पर्व नहीं होते। नाग पञ्चमी, वरलक्ष्मी व्रतम्, कृष्ण जन्माष्टमी और हयग्रीव जयन्ती, सब इसी में पड़ते हैं, और इसके सोमवार, मंगलवार, शुक्रवार और रविवार के भी अपने-अपने व्रत हैं। यह चातुर्मास्य का दूसरा महीना भी है, इसलिए इन सबके साथ-साथ संयम भी चलता रहता है।",
        tel: "మరే మాసంలోనూ ఇన్ని వ్రతాలు, పండుగలు రావు. నాగ పంచమి, వరలక్ష్మీ వ్రతం, కృష్ణ జన్మాష్టమి, హయగ్రీవ జయంతి అన్నీ ఈ నెలలోనే వస్తాయి. దీని సోమ, మంగళ, శుక్ర, ఆదివారాలు కూడా వాటికవే వ్రతాలు. ఇది చాతుర్మాస్యంలో రెండో నెల కూడా. అందుకే ఈ పండుగలన్నిటి కిందా సంయమనం కొనసాగుతూనే ఉంటుంది." }],
      nishtas: [{ span: "chaturmasya" }],
      dana: { roman: "Women exchange vāyanam with each other this month — it is the main custom.",
        deva: "इस महीने स्त्रियाँ आपस में वायन देती-लेती हैं। यही यहाँ की मुख्य रीति है।",
        tel: "ఈ నెలలో ఆడవాళ్ళు ఒకరికొకరు వాయనాలు ఇచ్చిపుచ్చుకుంటారు. ఇదే ముఖ్యమైన ఆచారం." },
      recite: [{ deity: "shiva", m: "pancaksara" }, { deity: "devi", m: "lalita sahasra" }] },

    { id: "bhadrapada", idx: M.bhadrapada, name: { roman: "Bhādrapada", deva: "भाद्रपद", tel: "భాద్రపద" }, greg: "Mid-August – mid-September",
      tagline: { roman: "Vināyaka Caviti first, then Pitṛ Pakṣa.", deva: "भाद्रपद में पहले गणेश चतुर्थी, फिर पितृ पक्ष।", tel: "భాద్రపదంలో ముందు వినాయక చవితి, తర్వాత పితృ పక్షం." },
      gist: [{ roman: "Gaṇeśa Caturthī falls in Bhādrapada's bright fortnight, and its own dark fortnight is Mahālaya Pakṣa — sixteen days of tarpaṇa for the ancestors, ending on Mahālaya Amāvāsyā the day before Navarātri begins. The two halves of the month face opposite ways, one to a birth and one to what came before.",
        deva: "गणेश चतुर्थी भाद्रपद के शुक्ल पक्ष में पड़ती है, और इसका कृष्ण पक्ष ही महालय पक्ष है। इसमें सोलह दिन पितरों के लिए तर्पण होता है, जो महालय अमावस्या पर पूरा होता है, यानी नवरात्रि शुरू होने से ठीक एक दिन पहले। इस महीने के दोनों पक्ष उलटी दिशाओं में देखते हैं, एक जन्म की ओर और एक बीते हुए की ओर।",
        tel: "వినాయక చవితి భాద్రపద శుద్ధ పక్షంలో వస్తుంది. దీని బహుళ పక్షమే మహాలయ పక్షం. ఈ పక్షంలో పితరుల కోసం పదహారు రోజులు నువ్వుల నీళ్ళు వదులుతారు. నవరాత్రి మొదలయ్యే ముందు రోజు వచ్చే మహాలయ అమావాస్యతో అది ముగుస్తుంది. ఈ మాసపు రెండు పక్షాలూ రెండు వైపులకు చూస్తాయి. ఒకటి జననం వైపు చూస్తుంది, ఒకటి గతం వైపు చూస్తుంది." }],
      nishtas: [{ span: "chaturmasya" },
        { name: { roman: "Mahālaya Pakṣa · Pitṛ Pakṣa", deva: "महालय पक्ष · पितृ पक्ष", tel: "మహాలయ పక్షం · పితృ పక్షం" },
          detail: { roman: "Tarpaṇa offered to one's ancestors through the dark fortnight, on the tithi each one is remembered by, closing on Mahālaya Amāvāsyā.",
            deva: "पूरे कृष्ण पक्ष में पितरों को उनकी तिथि पर तर्पण दें, और महालय अमावस्या पर इसे पूरा करें।",
            tel: "కృష్ణపక్షమంతా పితరులకు నువ్వుల నీళ్ళు వదులుతారు, ముఖ్యంగా వాళ్ళు పోయిన తిథి నాడు. మహాలయ అమావాస్యతో పక్షం ముగుస్తుంది." } }],
      dana: { roman: "Food set out for crows and given to brāhmaṇas through Mahālaya Pakṣa, in the ancestors' name rather than one's own.",
        deva: "पूरे महालय पक्ष में कौओं के लिए भोजन रखा जाता है और ब्राह्मणों को दिया जाता है। यह अपने नाम से नहीं, पितरों के नाम से दिया जाता है।",
        tel: "మహాలయ పక్షమంతా కాకులకు ఆహారం పెడతారు, బ్రాహ్మణులకు భోజనం పెడతారు. ఇది తమ పేరు మీద కాదు, పితరుల పేరు మీద చేస్తారు." },
      recite: [{ deity: "ganesha", m: "vakratu" }] },

    { id: "ashvina", idx: M.ashvina, name: { roman: "Āśvayuja", deva: "आश्विन", tel: "ఆశ్వయుజ" }, greg: "Mid-September – mid-October",
      tagline: { roman: "Nine nights to the Mother, then the lamps of Dīpāvalī at the month's dark end.", deva: "माता के लिए नौ रातें, फिर महीने के आखिर में दीपावली के दीप।", tel: "అమ్మవారికి తొమ్మిది రాత్రులు పూజ చేస్తారు. నెల చివర దీపావళి దీపాలు వెలిగిస్తారు." },
      gist: [{ roman: "Śarad Navarātri opens the month and closes Cāturmāsya's third leg with it; three weeks later the same fortnight ends in Dīpāvalī, so Āśvayuja carries the year's two brightest observances a breath apart, one of worship and one of light.",
        deva: "शरद नवरात्रि से यह महीना शुरू होता है, और उसी के साथ चातुर्मास्य का तीसरा हिस्सा पूरा होता है। तीन हफ़्ते बाद यह दीपावली पर खत्म होता है। इस तरह आश्विन साल के दो सबसे उजले पर्व पास-पास रखता है, एक पूजा का और एक रोशनी का।",
        tel: "శరన్నవరాత్రి ఈ మాసాన్ని మొదలుపెడుతుంది. అదే చాతుర్మాస్యపు మూడో దశను ముగిస్తుంది. మూడు వారాల తరువాత అదే పక్షం దీపావళితో ముగుస్తుంది. ఇలా ఆశ్వయుజంలో సంవత్సరపు అతి పెద్ద రెండు పండుగలూ దగ్గర దగ్గరగా వస్తాయి. ఒకటి పూజ పండుగ, ఒకటి వెలుగు పండుగ." }],
      nishtas: [{ span: "chaturmasya" }],
      dana: { roman: "New clothes and sweets for Dīpāvalī are given to the household help and to children too.",
        deva: "दीपावली पर नए कपड़े और मिठाई घर में काम करने वालों और बच्चों को भी दी जाती है।",
        tel: "దీపావళికి ఇంట్లో పనిచేసేవాళ్ళకు, పిల్లలకు కొత్త బట్టలు, స్వీట్లు ఇస్తారు." },
      recite: [{ deity: "devi", m: "lalita sahasra" }] },

    { id: "kartika", idx: M.kartika, name: { roman: "Kārtika", deva: "कार्तिक", tel: "కార్తిక" }, greg: "Mid-October – mid-November",
      tagline: { roman: "The month of lamps — a light kept burning at the threshold every evening of it.", deva: "दीपों का महीना, रोज़ शाम देहली पर जलता एक दीप।", tel: "ఇది దీపాల మాసం. ప్రతి సాయంత్రం గడప మీద ఒక దీపం వెలిగిస్తారు." },
      gist: [{ roman: "Kārtika closes Cāturmāsya on its own Prabodhinī Ekādaśī and is kept, independently of that, as the year's own month for Śiva and for Dāmodara together — a lamp lit at dusk, a dawn bath where a river allows it, and a plainer table than the rest of the year keeps.",
        deva: "कार्तिक अपनी प्रबोधिनी एकादशी पर चातुर्मास्य को पूरा करता है। इसके अलावा भी, यह साल में शिव और दामोदर दोनों का अपना महीना है। इसमें शाम को दीप जलाया जाता है, जहाँ नदी पास हो वहाँ सुबह स्नान होता है, और भोजन बाकी साल से सादा रखा जाता है।",
        tel: "కార్తిక మాసం తన ప్రబోధిని ఏకాదశి నాడు చాతుర్మాస్యాన్ని ముగిస్తుంది. ఈ మాసం శివుడికీ దామోదరుడికీ ఇద్దరికీ సొంతమైనది. సాయంత్రం దీపం వెలిగిస్తారు. నది దొరికితే తెల్లవారుజామున అందులో స్నానం చేస్తారు. ఏడాదిలో మరే నెలలో కంటే సాదా భోజనం చేస్తారు." }],
      nishtas: [{ name: { roman: "Kārtika Dīpa Niyama", deva: "कार्तिक दीप नियम", tel: "కార్తిక దీప నియమం" },
        detail: { roman: "A lamp lit at the tulasi or the threshold every evening of the month — the observance the month is named for in most households.",
          deva: "पूरे महीने रोज़ शाम तुलसी के पास या देहली पर दीप जलाएँ। ज़्यादातर घरों में यह महीना इसी नियम से पहचाना जाता है।",
          tel: "నెలంతా ప్రతి సాయంత్రం తులసికోట దగ్గర గానీ గడప దగ్గర గానీ దీపం పెడతారు. చాలా ఇళ్ళలో ఈ నెల అంటే ఈ దీపమే గుర్తొస్తుంది." } },
        { name: { roman: "Kārtika Āhāra Niyama", deva: "कार्तिक आहार नियम", tel: "కార్తిక ఆహార నియమం" },
          detail: { roman: "Onion and garlic set aside for the month in many homes, and a plainer table generally — a small daily restraint rather than a single day's fast.",
            deva: "कई घरों में पूरे महीने प्याज-लहसुन नहीं खाया जाता, और आम तौर पर भोजन सादा रखा जाता है। यह एक दिन का उपवास नहीं, रोज़ का छोटा-सा संयम है।",
            tel: "చాలా ఇళ్ళలో నెలంతా ఉల్లి, వెల్లుల్లి మానేస్తారు. భోజనం సాదాగా ఉంచుకుంటారు. ఇది ఒక్క రోజు ఉపవాసం కాదు, ప్రతిరోజూ పాటించే చిన్న నియమం." } }],
      dana: { roman: "Dīpa-dāna above every other gift — oil or ghee given for a temple's lamps, or a lamp floated on a river at dusk.",
        deva: "इस महीने दीप-दान हर दूसरे दान से बढ़कर है। मन्दिर के दीपों के लिए तेल या घी दें, या शाम को नदी में दीप बहाएँ।",
        tel: "అన్ని దానాల కంటే దీపదానం గొప్పది. గుడి దీపాలకు నూనె గానీ నెయ్యి గానీ ఇస్తారు. లేదా సాయంత్రం నదిలో దీపం వదులుతారు." },
      recite: [{ deity: "shiva", m: "pancaksara" }, { deity: "vishnu", m: "sahasranama" }] },

    { id: "margashirsha", idx: M.margashirsha, name: { roman: "Mārgaśīrṣa", deva: "मार्गशीर्ष", tel: "మార్గశిర" }, greg: "Mid-November – mid-December",
      tagline: { roman: "In the Gītā Kṛṣṇa says “of months I am Mārgaśīrṣa”; Dhanurmāsa begins at its close.", deva: "गीता में कृष्ण कहते हैं “महीनों में मैं मार्गशीर्ष हूँ”; इसके अंत में धनुर्मास शुरू होता है।", tel: "“మాసాలలో నేను మార్గశిరాన్ని” అని గీతలో కృష్ణుడు చెప్పాడు. ఈ నెల చివరలో ధనుర్మాసం మొదలవుతుంది." },
      gist: [{ roman: "“Māsānāṃ mārgaśīrṣo'ham” — of months, I am Mārgaśīrṣa, Kṛṣṇa says of himself in the Gītā's tenth chapter, and the month is kept accordingly: Gītā Jayantī and Vaikuṇṭha Ekādaśī fall in it together, and Dhanurmāsa's month-long dawn worship begins in its last third, when the sun enters Dhanu.",
        deva: "“मासानां मार्गशीर्षोऽहम्”, यानी महीनों में मैं मार्गशीर्ष हूँ। गीता के दसवें अध्याय में कृष्ण खुद यह कहते हैं, और यह महीना इसी भाव से मनाया जाता है। गीता जयन्ती और वैकुण्ठ एकादशी दोनों इसी में पड़ती हैं। इसके आखिरी हिस्से में, जब सूर्य धनु राशि में जाता है, धनुर्मास की सुबह की पूजा शुरू होती है, जो पूरे महीने चलती है।",
        tel: "“మాసానాం మార్గశీర్షోఽహమ్”. మాసాలలో నేను మార్గశిరను అని గీత పదో అధ్యాయంలో కృష్ణుడే చెప్పుకుంటాడు. ఆ భావంతోనే ఈ మాసాన్ని పాటిస్తారు. గీతా జయంతి, వైకుంఠ ఏకాదశి రెండూ ఇందులోనే వస్తాయి. ఈ మాసం చివరి భాగంలో సూర్యుడు ధనూరాశిలో ప్రవేశిస్తాడు. అప్పటి నుండి నెల రోజుల ధనుర్మాస ప్రాతఃకాల పూజ మొదలవుతుంది." }],
      nishtas: [{ span: "dhanurmasa" }],
      dana: { roman: "In Dhanurmāsa, grain or a warm meal is given before dawn.",
        deva: "धनुर्मास में सूर्योदय से पहले अन्न या गर्म भोजन का दान करने की रीति है।",
        tel: "ధనుర్మాసంలో తెల్లవారకముందే ధాన్యం గానీ వేడి భోజనం గానీ దానం చేయడం ఆచారం." },
      recite: [{ deity: "vishnu", m: "sahasranama" }] },

    { id: "pausha", idx: M.pausha, name: { roman: "Puṣya", deva: "पौष", tel: "పుష్య" }, greg: "Mid-December – mid-January",
      tagline: { roman: "The coldest month — Dhanurmāsa's dawn worship runs through all of it.", deva: "वर्ष का सबसे ठंडा महीना — पूरे महीने धनुर्मास की सुबह की पूजा।", tel: "ఏడాదిలో అన్నిటికంటే చలి నెల. మొదటి రోజు నుండి చివరి రోజు వరకు ధనుర్మాసపు తెల్లవారుజాము పూజలతో నిండి ఉంటుంది." },
      gist: [{ roman: "Puṣya is Dhanurmāsa whole, start to finish in most reckonings — the month the sun spends in Dhanu, kept with pre-dawn pūjā, Tiruppāvai or its like recited, and a muggu at the door before the household's own day begins. Makara Saṅkrānti stands at its far edge, where the sun turns north.",
        deva: "ज़्यादातर गणनाओं में पौष शुरू से आखिर तक पूरा धनुर्मास है, यानी वह महीना जो सूर्य धनु राशि में बिताता है। इसे भोर से पहले की पूजा, तिरुप्पावै या ऐसे ही पाठ, और घर का दिन शुरू होने से पहले देहली पर मुग्गु बनाकर मनाया जाता है। इसके आखिरी छोर पर मकर संक्रान्ति है, जब सूर्य उत्तर की ओर मुड़ता है।",
        tel: "చాలా లెక్కల ప్రకారం పుష్య మాసం మొత్తం ధనుర్మాసమే, మొదటి రోజు నుండి చివరి రోజు వరకు. సూర్యుడు ధనూరాశిలో గడిపే మాసం ఇది. తెల్లవారకముందే పూజ చేస్తారు. తిరుప్పావై గానీ అటువంటిదే గానీ చదువుతారు. ఇంటి పనులు మొదలయ్యేలోపే గడపకు ముగ్గు వేస్తారు. ఈ మాసం చివరి అంచున మకర సంక్రాంతి వస్తుంది. ఆ రోజు సూర్యుడు ఉత్తరం వైపు తిరుగుతాడు." }],
      nishtas: [{ span: "dhanurmasa" }],
      dana: { roman: "Blankets, warm food and til sweets — it is the cold month, so these are the dāna.",
        deva: "ठंड का महीना है, इसलिए कंबल, गर्म भोजन और तिल की मिठाई का दान करें।",
        tel: "చలికాలం కదా, అందుకే దుప్పట్లు, వేడి భోజనం, నువ్వుల మిఠాయిలు దానం చేస్తారు." },
      recite: [{ deity: "surya", m: "gayatri" }] },

    { id: "magha", idx: M.magha, name: { roman: "Māgha", deva: "माघ", tel: "మాఘ" }, greg: "Mid-January – mid-February",
      tagline: { roman: "The Purāṇas say a bath and a dāna in Māgha count for more than in any other month.", deva: "पुराणों के अनुसार माघ में स्नान और दान का फल सबसे अधिक है।", tel: "మాఘమాసంలో చేసే స్నానం, దానం మరే నెలలో కంటే ఎక్కువ ఫలితం ఇస్తాయని పురాణాలు చెబుతాయి." },
      gist: [{ roman: "The month opens with Ratha Saptamī, the Sun turning his chariot fully north, and closes with Śivarātri in most reckonings; between them Vasanta Pañcamī gives Sarasvatī her own day. Its dawn bath and the dāna that follows it are the two acts the Māgha Purāṇa spends the most verses praising.",
        deva: "यह महीना रथ सप्तमी से शुरू होता है, जब सूर्य अपना रथ पूरी तरह उत्तर की ओर मोड़ते हैं, और ज़्यादातर गणनाओं में शिवरात्रि पर पूरा होता है। बीच में वसन्त पञ्चमी सरस्वती जी का अपना दिन है। सुबह का स्नान और उसके बाद का दान, यही दो काम हैं जिनकी तारीफ़ में माघ पुराण सबसे ज़्यादा श्लोक कहता है।",
        tel: "ఈ మాసం రథ సప్తమితో మొదలవుతుంది. ఆ రోజు సూర్యుడు తన రథాన్ని పూర్తిగా ఉత్తరం వైపు తిప్పుతాడు. చాలా లెక్కల ప్రకారం ఈ మాసం శివరాత్రితో ముగుస్తుంది. మధ్యలో వసంత పంచమి నాడు సరస్వతికి ఆమె సొంత రోజు వస్తుంది. తెల్లవారుజాము స్నానం, ఆ వెంటనే చేసే దానం, ఈ రెండు పనులనే మాఘ పురాణం అన్నిటికంటే ఎక్కువ శ్లోకాలతో కొనియాడుతుంది." }],
      nishtas: [{ name: { roman: "Māgha Snānam", deva: "माघ स्नानम्", tel: "మాఘ స్నానం" },
        detail: { roman: "A bath at dawn every day of the month — at a river or saṅgama if you can, at home otherwise — with dāna given right after.",
          deva: "पूरे महीने रोज़ सुबह स्नान — हो सके तो नदी या संगम पर, नहीं तो घर पर — और स्नान के तुरंत बाद दान।",
          tel: "నెలంతా ప్రతిరోజూ తెల్లవారుజామున స్నానం చేస్తారు. వీలైతే నదిలో గానీ సంగమంలో గానీ, లేకపోతే ఇంట్లోనే. దానం రోజులో తర్వాత కాకుండా, స్నానం అయిన వెంటనే ఇస్తారు." } }],
      dana: { roman: "After the bath, grain, til or a lamp — given at the water's edge.",
        deva: "स्नान के बाद अन्न, तिल, दीप — जल के तट पर ही दान करें।",
        tel: "స్నానం అయ్యాక నీళ్ళ ఒడ్డునే ధాన్యం, నువ్వులు, దీపం దానం చేస్తారు." },
      recite: [{ deity: "surya", m: "aditya hrdayam" }, { deity: "devi", m: "sarasvati vandana" }] },

    { id: "phalguna", idx: M.phalguna, name: { roman: "Phālguna", deva: "फाल्गुन", tel: "ఫాల్గుణ" }, greg: "Mid-February – mid-March",
      tagline: { roman: "The year's last month — Śivarātri in some reckonings, Holī at its full moon, and then Caitra again.", deva: "साल का आखिरी महीना, कुछ गणनाओं में शिवरात्रि, पूर्णिमा पर होली, और फिर से चैत्र।", tel: "ఇది ఏడాదిలో చివరి నెల. కొన్ని లెక్కల ప్రకారం శివరాత్రి ఈ నెలలోనే వస్తుంది. పౌర్ణమి నాడు హోళీ జరుగుతుంది. తరువాత మళ్ళీ చైత్రం మొదలవుతుంది." },
      gist: [{ roman: "Where Phālguna rather than Māgha is kept as Śivarātri's month, the night falls near its start; the month itself ends on Holī's bonfire and the colour the next morning, and then the saṃvatsara begins again with Caitra. Nothing new is usually begun in its last days — they belong to finishing, not starting.",
        deva: "जहाँ शिवरात्रि माघ के बजाय फाल्गुन में मानी जाती है, वहाँ वह रात महीने की शुरुआत के पास पड़ती है। यह महीना होली की आग और अगली सुबह के रंगों के साथ खत्म होता है, और फिर चैत्र से नया संवत्सर शुरू होता है। इसके आखिरी दिनों में आम तौर पर कुछ नया शुरू नहीं किया जाता। ये दिन काम पूरे करने के हैं, नए काम शुरू करने के नहीं।",
        tel: "మాఘానికి బదులు ఫాల్గుణాన్ని శివరాత్రి మాసంగా పాటించే చోట ఆ రాత్రి మాసం మొదట్లోనే వస్తుంది. ఈ మాసం హోళి మంటతో, మరుసటి ఉదయం రంగులతో ముగుస్తుంది. తరువాత చైత్రంతో సంవత్సరం మళ్ళీ మొదలవుతుంది. ఈ మాసం చివరి రోజుల్లో సాధారణంగా కొత్త పనులు మొదలుపెట్టరు. ఆ రోజులు పనులు ముగించడానికే తప్ప మొదలుపెట్టడానికి కాదు." }],
      nishtas: [],
      dana: { roman: "Wood given toward the Holikā fire, and colour and sweets shared with whoever cannot buy their own.",
        deva: "होलिका की आग के लिए लकड़ी दान करें, और रंग और मिठाई उनके साथ बाँटें जो खुद नहीं खरीद सकते।",
        tel: "హోలికా మంటకు కట్టెలు దానం చేస్తారు. రంగులు, మిఠాయిలు కొనుక్కోలేనివాళ్ళతో పంచుకుంటారు." },
      recite: [{ deity: "shiva", m: "pancaksara" }] },
  ];
  const byId = {};
  list.forEach((m) => { byId[m.id] = m; });

  /* ---------- cross-references, kept by hand rather than parsed out of
     each guide's prose `rule`/`when` field, which is written for a reciter
     to read, not for code to scan. "any" means the day floats free of one
     month (Satyanārāyaṇa's "any Pūrṇimā") and is left off every month's
     list rather than guessed onto one. everyMonth vratas (Ekādaśī, Pradoṣa)
     need no entry here — they qualify for every month at read time. ---------- */
  const VRATA_MASA = {
    /* Vaikuṇṭha (Mukkoṭi) Ekādaśī is Mārgaśīrṣa's own: Mokṣadā, the bright ekādaśī of this month (user, 30 Dec 2026) */
    "vaikuntha-ekadashi": [M.margashirsha],
    "ganesha-chaturthi": M.bhadrapada, "varalakshmi": M.shravana, "satyanarayana": "any",
    "navaratri": M.ashvina, "mangala-gauri": M.shravana, "naga-panchami": M.shravana,
    "shitala-saptami": M.shravana, "shravana-ravivaram": M.shravana, "shravana-somavaram": M.shravana,
    "vata-savitri": M.vaisakha, "shivaratri": M.magha, "dipavali": M.ashvina,
    "rama-navami": M.caitra, "janmashtami": M.shravana, "hanuman-jayanti": [M.caitra, M.vaisakha],
    "guru-purnima": M.ashadha, "ratha-saptami": M.magha, "ugadi": M.caitra,
    "skanda-shashti": M.kartika, "nrsimha-jayanti": M.vaisakha, "lalita-jayanti": M.magha,
    "sita-navami": M.vaisakha, "parashurama-jayanti": M.vaisakha, "vamana-jayanti": M.bhadrapada,
    "radha-ashtami": M.bhadrapada, "shankara-jayanti": M.vaisakha, "dattatreya-jayanti": M.margashirsha,
    "hayagriva-jayanti": M.shravana, "vasanta-panchami": M.magha, "vasanta-navaratri": M.caitra,
    "shyamala-navaratri": M.magha, "varahi-navaratri": M.ashadha,
    "yama-tarpanam": M.ashvina, "yama-dipavali": M.ashvina, "bhishma-tarpanam": M.magha,
  };
  const NOMU_MASA = {
    "atla-tadde": M.ashvina, "undralla-tadde": M.bhadrapada, "uppu-nomu": M.shravana,
    "kartika-somavara": M.kartika, "sravana-sukravara": M.shravana, "kedareshwara": M.ashvina,
    "tulasi-nomu": M.kartika, "nagula-chaviti": M.kartika,
  };
  const PARAYANA_MASA = {
    "sundarakanda": [M.margashirsha], "devi-mahatmyam": [M.ashvina, M.caitra],
    "bhagavad-gita": [M.margashirsha], "bhagavata-saptaha": [M.kartika, M.shravana],
    "vishnu-sahasranama-parayana": [M.margashirsha], "hanuman-chalisa-mandala": [M.caitra, M.vaisakha, M.shravana],
    "rudram-ekadasini": [M.kartika, M.shravana, M.magha], "lalita-parayana": [M.shravana, M.ashvina],
  };

  /* vratas (personal vows/fasts) and parva dinālu (festival/calendar days)
     share one list and month map — kind: "vratam" on an entry marks the vow.
     An annual vratam is also a day the calendar keeps, so it shows under
     parva dinālu too; only the recurring ones (everyMonth, or a weekly rule
     mapped to its month) are vows alone and stay out of the parva list. */
  /* a record that names its own month (the backlog marks, the cycles and
     dīkṣās) needs no row in the map above */
  function matchesMasa(v, idx) {
    if (v.everyMonth) return true;
    const m = VRATA_MASA[v.id] != null ? VRATA_MASA[v.id] : v.masa; if (m == null || m === "any") return false;
    return Array.isArray(m) ? m.indexOf(idx) !== -1 : m === idx;
  }
  const WEEKLY = { "mangala-gauri": 1, "shravana-ravivaram": 1, "shravana-somavaram": 1 };
  const annual = (v) => !v.everyMonth && !WEEKLY[v.id] && v.weekly === undefined;
  /* a month's vratas are the ones that belong to it: an Ekādaśī or a Pradoṣa
     falls every fortnight and a Satyanārāyaṇa on any Pūrṇimā, so they are
     nobody's month and stay off every list */
  function vratasOf(idx) {
    const V = STUTI_VRATA; if (!V) return [];
    return V.vratas.filter((v) => v.kind === "vratam" && !v.everyMonth && matchesMasa(v, idx));
  }
  function parvasOf(idx) {
    const V = STUTI_VRATA; if (!V) return [];
    return V.vratas.filter((v) => (v.kind !== "vratam" || annual(v)) && !v.everyMonth && matchesMasa(v, idx));
  }
  function nomuOf(idx) {
    const N = STUTI_NOMU; if (!N) return [];
    return N.list.filter((n) => {
      const m = NOMU_MASA[n.id]; if (m == null || m === "any") return false;
      return Array.isArray(m) ? m.indexOf(idx) !== -1 : m === idx;
    });
  }
  function parayanaOf(idx) {
    const P = STUTI_PARAYANA; if (!P) return [];
    return P.list.filter((p) => { const m = PARAYANA_MASA[p.id]; return Array.isArray(m) && m.indexOf(idx) !== -1; });
  }
  function spansOf(idx) {
    return Object.keys(spans).map((k) => spans[k]).filter((s) => s.months.indexOf(idx) !== -1);
  }
  /* the running month first, then the year ahead in order, wrapping back
     around to the month just closed — a browsing order, not the samvatsara's */
  function orderedList() {
    const cur = currentIdx();
    return list.slice(cur).concat(list.slice(0, cur));
  }

  /* ---------- the real civil window, read off the engine ----------
     The static greg strings above are the no-engine fallback only. A lunar
     month drifts against the civil calendar, and in a year carrying an
     adhika māsa everything after it lands a full month late — 2026's Adhika
     Jyeṣṭha is why late August is still Śrāvaṇa. So the range shown is
     computed: the walk finds each lunation's first day the way the vrata
     engine does (the tithi index falling past 15 is a month opening), reads
     the engine's own masaIdx/masaAdhika off that day, and the card shows
     this cycle's true dates. */
  let startsCache = null;
  function monthStarts() {
    if (startsCache) return startsCache;
    try {
      const P = AKSHARA_PANCHANGA; if (!P) return null;
      const loc = P.locations.find((l) => l.id === "ujjain") || P.locations[0];
      const out = [];
      const d = new Date(); d.setDate(d.getDate() - 45); d.setHours(9, 0, 0, 0);
      let prev = P.forDay(d, loc).tithiIndex, guard = 0;
      while (out.length < 15 && guard++ < 460) {
        d.setDate(d.getDate() + 1);
        const pa = P.forDay(d, loc);
        if (pa.tithiIndex < prev && prev >= 15) {
          out.push({ start: new Date(d), idx: pa.masaIdx, adhika: !!pa.masaAdhika });
          d.setDate(d.getDate() + 20);          // no month is shorter — skip the middle
          prev = P.forDay(d, loc).tithiIndex;
        } else prev = pa.tithiIndex;
      }
      startsCache = out.length ? out : null;
      return startsCache;
    } catch (e) { return null; }
  }

  /* the current-or-next window of the named (nija) month; a month still
     running shows its own dates, not next year's. adhikaShifted marks a
     nija month whose intercalary twin ran just before it. */
  function rangeOf(idx) {
    const st = monthStarts(); if (!st) return null;
    const today = new Date(); today.setHours(0, 0, 0, 0);
    for (let i = 0; i < st.length - 1; i++) {
      const s = st[i];
      if (s.idx !== idx || s.adhika) continue;
      const end = new Date(st[i + 1].start); end.setDate(end.getDate() - 1);
      if (end >= today) return { start: s.start, end, adhikaShifted: !!(i > 0 && st[i - 1].adhika && st[i - 1].idx === idx) };
    }
    return null;
  }

  if (STUTI_PROV) Object.keys(spans).forEach((k) => STUTI_PROV.stamp(spans[k], false));
  return { M, list, byId, spans, currentIdx, orderedList, vratasOf, parvasOf, nomuOf, parayanaOf, spansOf, rangeOf };
})();
