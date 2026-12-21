import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite' // new line added

export default defineConfig({
   base: '/webdev_portfolio/',
  plugins: [
    react(),
    tailwindcss(), // new line added
  ],
})