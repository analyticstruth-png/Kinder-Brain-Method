import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';
import path from 'path';

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      workbox: {
        globPatterns: ['**/*.{js,css,html,ico,png,svg}']
      },
      manifest: {
        name: 'MazeMind Quest - Bilingual Educational Adventure',
        short_name: 'MazeMind Quest',
        description: 'Explore magical worlds while learning math and science in English and Spanish!',
        theme_color: '#AEC6CF',
        background_color: '#E6E6FA',
        display: 'standalone',
        icons: [
          {
            src: '/icons/icon-192.png',
            sizes: '192x192',
            type: 'image/png'
          },
          {
            src: '/icons/icon-512.png',
            sizes: '512x512',
            type: 'image/png'
          }
        ]
      }
    })
  ],
  resolve: {
    alias: {
      '@maze': path.resolve(__dirname, '../src/components/MazeMindQuest'),
    },
  },
  build: {
    outDir: 'dist',
    sourcemap: false
  }
});