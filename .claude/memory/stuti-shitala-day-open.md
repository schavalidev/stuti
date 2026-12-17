---
name: stuti-shitala-day-open
description: "Śītalā Saptamī's day is unsettled — the printed rite keeps it in the dark fortnight of Śrāvaṇa, the app's calendar in the bright; the user has not ruled, so do not move find() alone."
metadata:
  node_type: memory
  type: project
---

**Śītalā Saptamī falls on a different day in the print and in the app, and nobody has ruled.**
The *Vratarāja* (Khemraj ed., printed pp. 308–313) opens the rite `शुक्लादिश्रावणकृष्णसप्तम्यां` —
the **dark** fortnight of Śrāvaṇa — and records Hemādri's Bhādrapada kṛṣṇa saptamī as a second
opinion. The app's `find()` in `stuti-vrata-data.js` gives `lunar(y, MASA.shravana, 6)`, the
**bright** fortnight, which is the Telugu household reckoning.

**Why:** the two are different communities' observances, not a variant reading, and moving the
calendar changes the day on which a reader keeps the vrata.

**How to apply:** do not move `find()` on your own. As of 22 Oct 2026 (S86) the guide page tells
the reader that both are kept and that their own almanac decides, and the entry's source comment
records the disagreement. If the user rules, change `find()` and the page's wording together.
Exactly the shape of [[stuti-kedareshwara-day-open]]; see also [[stuti-vrata-source-ladder]].
