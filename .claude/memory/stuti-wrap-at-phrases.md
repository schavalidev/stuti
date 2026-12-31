---
name: stuti-wrap-at-phrases
description: "App-wide rule — text wraps on narrow screens, never truncates, and breaks only between whole phrases"
metadata:
  node_type: memory
  type: feedback
  originSessionId: 54c69c90-388b-48b1-ab3e-3c325b540434
  modified: 2026-12-30T19:26:41.778Z
---

On narrow screens, text in the app must wrap onto the next line, never cut off with "…", and the break must fall between whole phrases (e.g. at the " · " separators), never inside one. The user stated this as a rule on 31 Dec 2026 (S122).

**Why:** a line like "మహాభారతం · భీష్మ పర్వం · 18 అధ్యాయాలు · 700 శ్లోకాలు" broke after "18" and later was truncated; both read badly to an elder reciter.

**How to apply:** render "·"-joined lines as nowrap spans with the separator outside the spans (see `.par-bit` in stuti-parayana), so lines break only between phrases; never use `text-overflow: ellipsis` on reader-facing lines. Check at the mobile preset (375px).
