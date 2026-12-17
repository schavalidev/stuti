---
name: stuti-agents-read-with-the-crib-open
description: "An image-reading subagent given a crib will confirm the crib; brief it to transcribe first and diff second, and distrust a clean divergence list from a hard scan."
metadata:
  node_type: memory
  type: feedback
  originSessionId: 740f9858-cb7b-4fb3-859c-0ab8cd9198d6
  modified: 2026-09-23T13:44:10.204Z
---

Give a subagent a hard page image and a digital text to check it against, and it will
infer the reading from the text and then "confirm" it against the glyphs. Its report then
says "no divergences" whatever the page says.

**Why:** on the 1899 Grantha print several agents disowned their own work in exactly these
words — "every reading I attempted turned out to be me inferring the name from the crib and
then confirming it against the glyphs". Two agents on the same pages returned flatly
contradictory results (one found six marginal counts at a constant +17 offset, one found no
foot numerals at all); the difference was resolution, and neither knew it.

**How to apply:** brief image-reading agents to transcribe first and only then diff, and to
mark anything doubtful rather than guess — the honest failures above were far more useful
than the confident reports. Treat a clean divergence list from a poor scan as unverified
until a second, independent pass agrees. When several agents independently say a thing
cannot be read, believe them and say so in the file's header rather than trying again.
See [[stuti-pdfimages-not-pdftoppm]] and [[stuti-measure-what-you-cannot-read]].
