import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(), 
    VitePWA({
    registerType: 'autoUpdate',
    manifest: {
      name: 'AquaRoutes',
      short_name: 'AquaRoutes',
      start_url: '/',
      display: 'standalone',
      theme_color: 'falarcomlivia',
      background_color: 'falarcomlivia',
      icons: [
        { src: 'favicon.ico', sizes: '192x192', type: 'image/x-icon' },
        { src: 'favicon.ico', sizes: '512x512', type: 'image/x-icon' },
      ],
    }
  })],
})
