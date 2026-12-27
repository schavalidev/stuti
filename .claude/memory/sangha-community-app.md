---
name: sangha-community-app
description: "Sangha, the community app, lives in community-app/ as a separate app that merges into Anushtaanam later; built S118, schema not yet on the server."
metadata:
  node_type: memory
  type: project
  originSessionId: e679ab8e-8388-423b-afed-97e32c467a5a
  modified: 2026-12-27T04:46:08.435Z
---

Sangha (community-app/) was built on 26–27 Dec 2026 (S118) to the user's rulings: separate app for now, merges into Anushtaanam later; locality first ("neighbourhood Hindu connect"); BabyCenter shape, circles with boards at the heart; circles form around a locality, temple, gośālā or pārāyaṇa; gatherings are in person, online or both.

**Why:** the user wants a community, not a feature; keeping it separate protects the launch of Anushtaanam, and the namespacing (sangha_ tables, #sangha/ routes, sangha- keys, sangha.* i18n, one sangha-api.ts seam) makes the merge a port.

**How to apply:** spec in community-app/docs/SPEC.md, plan in docs/BUILD_PLAN.md, schema in supabase/schema.sql (same Supabase project as Anushtaanam). Still open: paste the schema into the Supabase SQL editor; sign in once with a real code and walk Join → circle → thread → sitting → place → review → admin; places, reviews and events are readable by visitors since 27 Dec 2026 (section 18 of schema.sql, src/sangha-visitor.tsx); circles, sittings and members stay behind sign-in. Preview entry `sangha-built` on port 4181. Related: [[launch-checklist]], [[stuti-users-outside-india]].
