import { defineConfig } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: '/pixels/',
  worker: {
    format: 'es',
  },
  plugins: [
    react(),
    VitePWA({
      workbox: {
        maximumFileSizeToCacheInBytes: 15 * 1024 * 1024,
        runtimeCaching: [
          {
            urlPattern: ({ url }) => url.pathname.endsWith('.woff2') || url.pathname.endsWith('.js'),
            handler: 'CacheFirst',
            options: {
              cacheableResponse: { statuses: [0, 200] },
            },
          },
        ],
      },
      manifest: {
        name: 'Pixels',
        short_name: 'Pixels',
        theme_color: '#1434CB',
        icons: [
          { src: 'logo.png', sizes: '512x512' },
          { src: 'logo.png', sizes: '512x512', purpose: 'maskable' },
        ],
      },
    }),
  ],
})
