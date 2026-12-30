---
name: stuti-no-bundled-texts
description: "Since 29 Dec 2026 (S121) the app builds in no texts; all come from the corpus, replacing the earlier keep-both ruling"
metadata:
  node_type: memory
  type: project
  originSessionId: d7c5201e-3a4b-49e3-82c9-bd52d98b00e6
  modified: 2026-12-29T07:50:39.977Z
---

The user ruled 29 Dec 2026: delete all built-in copies; everything is fetched from the corpus. Done by stuti-app/tools/codemod/fix-no-bundled-texts.mjs (last step in run-all.sh; its ALIAS map links differently-titled rows). This supersedes the 31 Oct "keep both" ruling in [[stuti-two-text-lineages]].

**How to apply:** never add verses to the app. A title showing "coming soon" (e.g. Pitṛ Tarpaṇa Vidhi, Nirvāṇa Ṣaṭkam, the nāmāvalis) is fixed by adding the text to the corpus and uploading it.
