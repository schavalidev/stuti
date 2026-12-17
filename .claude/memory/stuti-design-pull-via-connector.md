---
name: stuti-design-pull-via-connector
description: "The designer's project is an Artifact now, and it is a FORK of our design folder, not ahead of it — pull only what adds, and drive the rest from her Changelog.html."
metadata:
  node_type: memory
  type: project
  originSessionId: bf85fe71-6737-4693-b055-170b164d0f1d
  modified: 2026-11-11T15:06:49.628Z
---

The designer's project is published as an Artifact: `https://claude.ai/artifact/PSswH593YiwAFce1CYSrej`, 1,443 files, her working files under `project/`. Read them with the Artifact tool (`action: "read"`, `paths`, `out_dir`) — up to 256 paths per call, saved to disk. This replaces the `claude-design` connector, which has been failing to authenticate.

**Her copy is a fork, not an update** (established 11 Nov 2026, S83). Six weeks of our work was written straight into `design_handoff_stuti/app/` and never reached her project: the Vedic accent rendering, the At-a-temple card, the compass and tīrthas, the blind mālā, the text-language and śākhā names, ~70 interface strings. Of her 55 edited files, most would revert ours.

**Why a three-way merge cannot be trusted here:** the only available base (the previous dump commit) already contains our edits, so her simply never having had them is indistinguishable from her deleting them. `git merge-file` and `git apply --3way` both silently take her side.

**How to pull:**
- Classify every file by `git diff ours theirs | grep -c '^-[^-]'`. Zero removals = safe to take whole. Anything else is the fork.
- Take the additive set; leave the rest.
- For her real design changes, drive from **her `project/Changelog.html`**, which numbers her releases (she was at 0.9.131 · 3 Nov 2026 while we were at 0.9.114). Each release names one change, which turns an unanswerable merge into a findable edit. Roughly 7 of her 17 releases 0.9.115–0.9.131 were the additive work; ~10 are screen and style changes still outstanding.
- Never take `stuti-native.js` or `stuti-follow.jsx` from her: they are ours, written to her by the mirror, and her copies lag.
- Her `stuti-text-*.js` are our own generated text from before the hyphenation — always older.

**The way out:** send her our `design_handoff_stuti/app/` so both copies match again. Until then every pull costs this much. See `DESIGN_PULL_NOV.md` in the repo, and [[stuti-corpus-hyphenation]].
