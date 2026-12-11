import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    react(), 
    VitePWA({
    registerType: 'autoUpdate',
    manifest: {
      name: 'AquaRoutes',
      short_name: 'AquaRoutes',
      description: 'Coleta de amostras de água.',
      start_url: '/',
      display: 'standalone',
      theme_color: '#0B5C8A',
      background_color: '#F5F9FB', 
        icons: [
          { src: 'icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
          { src: 'icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
          // Versão que o Android pode recortar em círculo sem cortar o desenho.
          { src: 'icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
    }
  })],
})
