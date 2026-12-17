---
name: stuti-users-outside-india
description: "Stuti expects many users outside India (not a few), so privacy, consent, sign-in and payments must work for GDPR-region and other overseas users."
metadata: 
  node_type: memory
  type: project
  originSessionId: a4dba540-f0ee-4c10-9245-4f132e47f402
  modified: 2026-09-17T08:19:48.490Z
---

The user said on 17 Sep 2026 that Stuti may have many users outside India, not just a few.

**Why:** the diaspora is a large audience for a devotional app. Choices made for India alone (DLT SMS, INR-only Razorpay, a policy written only for India's DPDP Act) would fail or break the law for them.

**How to apply:** keep the Supabase region in Mumbai; sync runs in the background, so distance doesn't matter. Treat GDPR as a real requirement: non-essential sending, such as logs and Follow audio, should be opt-in, and Google Fonts should be self-hosted. Offer email and Google sign-in, not only SMS. Check that Razorpay accepts international cards. Related: [[stuti-reader-never-sees-sources]]
