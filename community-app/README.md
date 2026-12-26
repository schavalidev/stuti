# Sangha

The community app beside Anushtaanam: circles, sittings, events and places,
for the people who recite together. The spec is `docs/SPEC.md`, the build
order `docs/BUILD_PLAN.md`, the database `supabase/schema.sql` (never edited
by hand here; it is applied to the Supabase project Anushtaanam already uses).

## Working on it

    npm install
    npm run dev            # http://localhost:5174 (the sangha-dev entry in .claude/launch.json)
    npm run typecheck
    npm run build
    npm run preview -- --port 4176 --strictPort   # serve dist, the sangha-built entry

`npm run catalogue` rewrites `public/catalogue.json` from Anushtaanam's own
text list (`../stuti-app/src/stuti-data.ts`); run it after a text is added
there. `public/stuti-gazetteer.js` is Anushtaanam's GeoNames gazetteer with a
`nearest()` added; it is fetched only when a town is wanted.

## House rules

- Colours, radii, shadows and fonts come from the tokens in `src/sangha-tokens.css`
  (copied from Anushtaanam's `stuti.css`); no hex and no family name in a component.
- No italics anywhere. Type sizes in rem. Headings weight 400.
- Every user-visible string is a `{ roman, deva, telugu }` triple in `SANGHA_L`.
- Every localStorage key starts `sangha-`.
- Only `src/sangha-api.ts` and `src/sangha-auth.ts` talk to Supabase.
- Deploy only a dist that was built and checked here, and only when asked:
  `netlify deploy --prod --dir=dist` (never `--build`).
