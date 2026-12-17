---
name: stuti-audit-s76
description: "The S76 end-to-end audit (17 Oct 2026) lives at AUDIT_S76.md in the repo; read it before re-surveying flows, and note the five stop-the-line bugs it found."
metadata:
  node_type: memory
  type: project
  originSessionId: d0aad271-c839-48e0-9d7f-ef7dbe15709b
  modified: 2026-10-16T19:05:18.606Z
---

On 17 October 2026 (S76) the whole app was audited: built bundle walked in the browser, six code
reviews by area, live site checked read-only. The report is `AUDIT_S76.md` at the repo root,
beside `LAUNCH_CHECKLIST.md`. Nothing was fixed in that session.

The stop-the-line items (S77 fixed 1.1–1.4 and 1.8; by 9 Dec 2026 1.5, 1.7, 1.9 were fixed too, only 1.6 stands): `window.React.useRef` in
`stuti-japa.tsx` DayPick white-screens Add-a-tithi and the japa back-entry (in APKs v51–v54);
the tithi sheet's Save reads an undeclared `name`; kṛṣṇa-pakṣa ekādaśīs are named a month late
(amānta `masaIdx` vs pūrṇimānta-keyed data); the eight `stuti-hindi-*` modules are never
imported so Hindi/Telugu meanings never load; the live web is still 0.9.89 from 4 Sep and loads
Google Fonts.

On 9 Dec 2026 (S102) every open item was re-checked against the code; the result is a "Re-check, S102" block at the top of the file, with six items marked worth fixing before launch. Trust that block over the old sections.

**Why:** the audit cost several hundred thousand tokens; its findings are the map of what is
broken, so a later session should fix from the file rather than rediscover.

**How to apply:** when asked to fix flows or prepare a release, open `AUDIT_S76.md` §1 first and
tick items off there; when a finding is fixed, strike it in the file rather than leaving it to
be re-found. Related: [[launch-checklist]].
