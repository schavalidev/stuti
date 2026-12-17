---
name: stuti-kedareshwara-day-open
description: Kedāreśvara's day is unsettled — the printed kalpa says Bhādrapada, the app shows Āśvayuja/Dīpāvali; the user has not ruled on it.
metadata:
  type: project
---

Written 19 Sep 2026. The Kedāreśvara vrata guide went into the app with two
reckonings on the page and neither called correct. The printed kalpa (Telugu
Smārta, collated against Āru Vratālu 1999) puts the observance from Bhādrapada
śukla aṣṭamī to the new moon. Telugu households, the app's own nomu entry and
its masa map all put it from Āśvayuja śukla aṣṭamī to Dīpāvali amāvāsyā, and
that is what `find()` computes. Both are named in the entry's `source`.

**Why:** the corpus rule is that a disagreement between witnesses is recorded,
not resolved — the same call the user made for Śītalā Saptamī on 18 Sep, where
the app's calendar was deliberately left alone. But Kedāreśvara differs: here
the app had to compute *some* day, so a choice was made without the user.

**How to apply:** if the vrata list or the calendar comes up, put the question
once — keep Dīpāvali, or move it to Bhādrapada as the kalpa prints it. Do not
change `find()` without an answer. See [[stuti-parallel-sessions]] before
editing, and note that Śītalā Saptamī still sits on Śrāvaṇa śukla saptamī,
which no print supports.
