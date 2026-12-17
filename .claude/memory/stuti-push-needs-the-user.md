---
name: stuti-push-needs-the-user
description: "git push from a session here sometimes fails (osxkeychain, no tty) and sometimes works (it did on 1 Oct 2026); always try once and report the real outcome"
metadata:
  node_type: memory
  type: project
  originSessionId: ca9e7eb1-3c21-481b-ba46-46612c873ffe
  modified: 2026-09-30T22:37:59.231Z
---

On 2026-09-19 `git push origin main` in `~/Documents/Stuti` failed with
`fatal: could not read Username for 'https://github.com': Device not configured` — the
remote is `https://github.com/schavalidev/stuti.git`, the credential helper is `osxkeychain`,
and a non-interactive session had no tty for it to prompt on. **On 2026-10-01 (S60) the same
push from a session succeeded** (`3a70f03..541a8af`), so the keychain now answers without a
prompt, at least sometimes.

**Why it matters:** CLAUDE.md's rule is "commit and push every change". Saying "pushed" when
it failed leaves the work only on this machine.

**How to apply:** commit, then try the push once and read its output. If it fails, say so in
the handoff and give the user the command:

```bash
git -C ~/Documents/Stuti push origin main
```

Do not work around a failure (no credential edits, no remote URL rewriting, no token hunting).
Related: [[stuti-parallel-sessions]].
