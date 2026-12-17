---
name: stuti-relay-token-and-publish-permission
description: "The Drive relay was mended 25 Oct 2026: the repeated invalid_grant was the restricted whole-Drive scope keeping the consent screen in Testing, where tokens die every seven days. Now on drive.file with the screen published."
metadata: 
  node_type: memory
  type: project
  originSessionId: f5bd9142-671c-4fc9-9d85-bda73bef6c5a
  modified: 2026-09-22T06:49:35.001Z
---

On 22 Sep 2026 `tools/publish-apk.sh` was refused by the relay with Google's `invalid_grant: Token has been expired or revoked`. The credential is `STUTI_DRIVE_OAUTH` (client_id, client_secret, refresh_token) in the Netlify site's environment; the relay in `stuti-app/netlify/functions/relay.mjs` uses it for every upload, so while it is dead the testers' journals, Follow logs, crash notes and feedback also fail to reach Drive.

**Why:** a refresh token dies when the Google Cloud OAuth consent screen is in Testing status (seven-day life) or the grant was revoked. Renewing means the user re-consents in a browser and pastes a new token into Netlify. Never handle the token in a session: it is a credential.

**How to apply:** if a publish fails with `invalid_grant`, say so at once and hand the user the renewal steps; do not retry. `.claude/settings.local.json` (gitignored) allows `tools/publish-apk.sh` and `tools/release-apk.sh` in Bash, so the scripts run unprompted; the auto-mode classifier still refuses to let a session edit that file itself. The Drive folder "Stuti App" is id `1msv7s9w0Q-MJJINiuVQDq-tnzmzWHKez`; a 37 MB APK cannot go through the Drive MCP tool (base64 in a tool argument). See [[stuti-push-needs-the-user]].

**Mended 25 Oct 2026 (S61), and the cause was not the token.** The relay asked
for `https://www.googleapis.com/auth/drive`, because the folder it writes into
was made by hand in Drive. Google calls that scope restricted and will not let
an app asking for it leave Testing mode without a security review — so the
consent screen's **Publish app** stays greyed out, and Testing mode expires the
refresh token every seven days. That is why this kept dying, not carelessness.

The fix: switch the scope to `drive.file`, which needs no review, fill the
Branding page (app name, support email, **homepage url**, **privacy policy
url** — the last was the real blocker and needed the policy published), press
Publish app, then mint a fresh refresh token in the OAuth playground with
"Use your own OAuth credentials" ticked. Check the client id in the playground's
request pane is yours and not `407408718192` (the playground's own).

`netlify env:set` needs `--force` to overwrite, and the function only reads the
environment at deploy time, so redeploy after setting it.

**`drive.file` still writes into the original hand-made folder.** `STUTI_DRIVE_FOLDER`
was left set and the upload worked, so the scope's limit is on reading and
changing files the app did not make, not on adding new ones to a known parent.
The relay can also make and remember its own folder if that id is ever unset
(`tools/relay-selftest.mjs` covers both paths), but it did not need to.
