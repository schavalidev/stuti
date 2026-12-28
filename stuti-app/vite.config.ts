import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'
import { readFileSync } from 'node:fs'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    // Replaces the prototype's hand-written stuti-sw.js. Same intent —
    // the pūjā room is the use case, and it's the one place the wifi is
    // worst — via Workbox instead of a bespoke worker: precache the built
    // app shell, cache-first for the self-hosted fonts and emblem images
    // (content-hashed / never change), network-first for everything else
    // so an edit is never masked by a stale copy.
    VitePWA({
      registerType: 'autoUpdate',
      injectRegister: null,   // registered by main.tsx, and only on the web: the native app serves its own files and a precache only made updates arrive a launch late
      // precache only what the shell needs at first paint; every other image is
      // cached the first time it is shown (CacheFirst below), never all at once
      includeAssets: ['icons/*.png', 'assets/kalasha-sm.png', 'assets/nomu-glyph.png', 'assets/parayana-glyph.png', 'stuti-logo*.png'],
      // the designer's own manifest (design_handoff_stuti/app/manifest.webmanifest),
      // with the paths this build serves and the app's own cream (--bg in stuti.css)
      manifest: {
        ...JSON.parse(readFileSync(new URL('../design_handoff_stuti/app/manifest.webmanifest', import.meta.url), 'utf8')),
        id: '/', start_url: '/', scope: '/',
        // renamed 27 Nov 2026; the design's manifest still says Stuti
        name: 'Nitya Anushtaanam · नित्यानुष्ठानम्', short_name: 'Nitya Anushtaanam',
        background_color: '#FAF5EB', theme_color: '#FAF5EB',
        icons: [
          { src: 'icons/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
          { src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
          { src: 'icons/icon-512-maskable.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      workbox: {
        maximumFileSizeToCacheInBytes: 6 * 1024 * 1024, // the ~1.7MB corpus bundles into a couple of JS chunks
        navigateFallback: '/index.html',
        // The privacy policy and the terms are plain pages, not app routes, and
        // the fallback would hand an installed device the app instead of the
        // page — which is exactly the device whose reader wants to read them.
        // Google also wants a privacy policy URL that is reliably the policy.
        navigateFallbackDenylist: [/^\/legal\//],
        // The gazetteer and the temple index are the two files the app fetches
        // only when something asks for them — a town typed into the place
        // search, a reciter standing somewhere unpinned. Workbox's default glob
        // sweeps every .js in the build, which had quietly put both of them in
        // the precache: four megabytes downloaded on install, by every device,
        // again on every deploy, for two files most sittings never touch. They
        // are kept out of the precache and cached when they are actually asked
        // for, which is what their loaders were written to expect.
        // The parva stories and the kriyā-mantras are the same case: 22 month
        // files, about half a megabyte, and a sitting opens one of them at
        // most. Their loaders inject a script when a reader opens a day in
        // that month, and the design's own note says the worker is to keep
        // the chunk for the pūjā room afterwards — which is cache-on-use,
        // not precache-on-install.
        globIgnores: ['stuti-gazetteer.js', 'stuti-temples.js', 'parva-stories/*.js', 'parva-kriya/*.js'],
        // the bell with no page open: show a sealed push and route its tap
        // (public/stuti-push-sw.js; the page half is src/stuti-webpush.ts)
        importScripts: ['stuti-push-sw.js'],
        runtimeCaching: [
          {
            urlPattern: /\/stuti-(gazetteer|temples)\.js$/,
            handler: 'CacheFirst',
            options: { cacheName: 'stuti-data', expiration: { maxEntries: 4, maxAgeSeconds: 90 * 24 * 60 * 60 } },
          },
          {
            // one entry per month per body of text, and they are text the
            // Purāṇas settled: a year is a fair while to keep them
            urlPattern: /\/parva-(stories|kriya)\/[a-z]+\.js$/,
            handler: 'CacheFirst',
            options: { cacheName: 'stuti-parva', expiration: { maxEntries: 24, maxAgeSeconds: 365 * 24 * 60 * 60 } },
          },
          {
            urlPattern: ({ request }) => request.destination === 'font' || request.destination === 'image',
            handler: 'CacheFirst',
            // The fonts are content-hashed, so a new one is a new URL. The
            // pictures are not: public/emblems/ serves each file under its own
            // name, and a repainted emblem keeps that name. Cache-first with no
            // age would show the old painting for as long as the phone kept the
            // cache, so a copy is held for a month and then asked for again.
            options: { cacheName: 'stuti-static', expiration: { maxEntries: 200, maxAgeSeconds: 30 * 24 * 60 * 60 } },
          },
        ],
      },
    }),
  ],
})
