You are auditing the festival and vrata dates in a Telugu smārta Hindu calendar app called Stuti. Accuracy is the whole job, because the people using it keep these rites on the day the app shows.

Your batch is in BATCH_FILE. It has one line per entry: id | name | the app's own rule text | the kāla the app uses ("sunrise" means the tithi in force at sunrise, read at Ujjain) | how many days the app holds the entry | the app's dates for 2026, 2027 and 2028.

For EACH entry, establish these facts from sources. Do not reason from the app's dates.
1. The śāstra rule that decides the day:
   - the month (amānta), the pakṣa, and the tithi, nakṣatra, saṅkrānti or weekday;
   - the karmakāla it must be in force at: sunrise (udaya), madhyāhna, aparāhṇa, pradoṣa, niśītha, aruṇodaya, candrodaya, or another;
   - the tie-break when the tithi is lost (kṣaya), when it is doubled (vṛddhi), or when it touches both days or neither day;
   - any viddhā rule.
   Cite the dharmaśāstra source where you can find it (Nirṇayasindhu, Dharmasindhu, Kālamādhava, Puruṣārthacintāmaṇi). Otherwise cite Drik Panchang's own stated rule. Drik's festival pages usually state it, as in "Dussehra is celebrated during Aparahna".
2. Multi-day entries:
   - the rule for the first day and for the last day;
   - whether the length is a count the śāstra itself fixes (a 41-day maṇḍala, a stated number of days) or follows from the tithis. Fixed counts are only acceptable when the śāstra counts days.
3. Drik Panchang's dates for 2026, 2027 and 2028:
   - Drik's default city is New Delhi. Where Drik gives a separate Telugu, South Indian or regional date, give that too and say which is which.
   - Fetch drikpanchang.com pages, for example https://www.drikpanchang.com/festivals/... with ?year=2026. If Drik will not load, use another panchāṅga site and name it.
4. A verdict for each year: MATCH, or DIFF with one line on why (wrong kāla, kṣaya handling, wrong month, wrong span length, and so on).

Some entries are not tied to one calendar day. "Any Pūrṇimā", floating dīkṣās, and personal vows are examples. Say "not a dated festival" and give the rule only.

Rules:
- Read the source first and write down what it says. Only then compare it with the app. Do not set out to confirm the app.
- Where sources disagree (Delhi against Telugu, smārta against vaiṣṇava), report both. The app follows the Telugu smārta tradition.
- Never guess a date. If you could not establish it, write UNVERIFIED.

Write your findings to OUT_FILE as plain text, one block per entry, in this shape:
id:
rule:
kala:
tie-break:
span:
sources: (URLs)
drik 2026/2027/2028:
verdict 2026/2027/2028:

Your final reply is only a count of MATCH, DIFF and UNVERIFIED, then the ids marked DIFF, each with its one-line reason.
