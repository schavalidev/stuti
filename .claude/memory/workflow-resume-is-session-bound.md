---
name: workflow-resume-is-session-bound
description: A Workflow run cannot be resumed after the session restarts, so keep agent batches small enough that a usage limit costs one batch.
metadata:
  type: feedback
---

Hitting the session usage limit mid-workflow kills every agent still queued. Afterwards
`resumeFromRunId` is useless: the run ID is not addressable from the new session, and the saved
script path under `~/.claude/projects/.../workflows/scripts/` is refused as "not a script path
this tool returned". Copy the script into the scratchpad and relaunch from there instead.

**Why:** a 32-item batch of three-agent pipelines cost 5.2M subagent tokens, hit the limit
two-thirds through, and left nineteen files written but unverified with no cached replay.
**How to apply:** batch 16 to 18 items at a time, commit after each, and write the script so it
takes already-done work as a separate input (`verifyOnly`) rather than re-running the first stage.
