import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      injectRegister: null,   // registered by main.tsx, and only off localhost
      includeAssets: ['icons/*.png', 'favicon.svg'],
      // the manifest is the one place a hex colour is allowed: it has no access to the CSS tokens
      manifest: {
        id: '/', start_url: '/', scope: '/', display: 'standalone',
        name: 'Sangha', short_name: 'Sangha',
        background_color: '#FAF5EB', theme_color: '#FAF5EB',
        icons: [
          { src: 'icons/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
          { src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
          { src: 'icons/icon-512-maskable.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      workbox: {
        maximumFileSizeToCacheInBytes: 6 * 1024 * 1024,
        navigateFallback: '/index.html',
        // the legal pages are plain pages, not app routes; the fallback would hand an installed device the app instead
        navigateFallbackDenylist: [/^\/legal\//],
        // the gazetteer is fetched only when a town is typed; precaching it would cost every device four megabytes on install
        globIgnores: ['stuti-gazetteer.js'],
        runtimeCaching: [
          {
            urlPattern: /\/stuti-gazetteer\.js$/,
            handler: 'CacheFirst',
            options: { cacheName: 'sangha-data', expiration: { maxEntries: 2, maxAgeSeconds: 90 * 24 * 60 * 60 } },
          },
          {
            urlPattern: ({ request }) => request.destination === 'font' || request.destination === 'image',
            handler: 'CacheFirst',
            options: { cacheName: 'sangha-static', expiration: { maxEntries: 200, maxAgeSeconds: 30 * 24 * 60 * 60 } },
          },
        ],
      },
    }),
  ],
})
