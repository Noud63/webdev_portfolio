import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite' // new line added
import { copyFileSync } from 'node:fs'

export default defineConfig(({ command }) => ({
  plugins: [
    react(),
    tailwindcss(),
    {
      name: 'github-pages-spa-fallback',
      closeBundle() {
        if (command === 'build') {
          copyFileSync('dist/index.html', 'dist/404.html')
        }
      },
    }
  ],
  base: command === 'serve'
    ? '/'
    : '/webdev_portfolio/',
}))