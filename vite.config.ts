
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { copyFileSync } from 'node:fs'

export default defineConfig(({ mode }) => ({
  plugins: [
    react(),
    tailwindcss(),

    // GitHub Pages SPA fallback
    {
      name: 'github-pages-fallback',
      closeBundle() {
        if (mode === 'github-pages') {
          copyFileSync('dist/index.html', 'dist/404.html')
        }
      },
    },
  ],

  base: mode === 'github-pages'
    ? '/webdev_portfolio/'
    : '/',
}))
