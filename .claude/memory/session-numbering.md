---
name: session-numbering
description: Stuti sessions are numbered S1…S54 by title prefix (S54 = 24 Sep 2026); each new session takes the next number.
metadata:
  type: feedback
---

Every session working in `/Users/bhavanisrikrishna/Documents/Stuti` carries a number in its title: `S<N> · <title>`. The 53 sessions existing on 24 Sep 2026 were numbered oldest-first, S1 (Facebook content for Stuti app, 24 Aug 2026) to S53 (Pending items, 24 Sep 2026); the session that did the numbering is **S54**. Each project has its own letter and sequence: S Stuti, B Bolo (to B6), N Nook (to N3), K Books (to K3), A Abhyas (A1).

A SessionStart hook (~/.claude/hooks/session-number.py, registered in ~/.claude/settings.json) assigns the number automatically and says it in the session's opening context; follow it — rename the session with `set_session_title` on `"self"`, open with "Session <label>", and close the handoff with "This was <label>". Counters live in ~/.claude/session-numbers/. If the hook ever goes silent, fall back to reading the highest number off `mcp__ccd_session_mgmt__list_sessions` and say so.

**Why:** the user runs several sessions on this corpus at once (see [[stuti-parallel-sessions]]) and needs a short handle to refer to one from inside another.
