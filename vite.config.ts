import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      injectRegister: 'auto',
      includeAssets: [],
      manifest: {
        name: 'ChessWorld Offline',
        short_name: 'ChessWorld',
        description: 'Омӯзиш ва бозии шоҳмот бе интернет',
        theme_color: '#0b1118',
        background_color: '#0b1118',
        display: 'standalone',
        orientation: 'portrait',
        lang: 'tg',
        start_url: '/',
        icons: [
          {
            src: '/icons/chess.svg',
            sizes: 'any',
            type: 'image/svg+xml',
            purpose: 'any'
          }
        ]
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,svg,woff2,png,webp}'],
        navigateFallback: 'index.html'
      }
    })
  ]
})
