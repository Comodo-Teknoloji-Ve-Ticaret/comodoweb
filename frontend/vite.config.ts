import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// BASE ortam değişkeni: GitHub Pages demosu için "/ComodoWeb/", canlı alan adında "/"
export default defineConfig({
  base: process.env.BASE ?? '/',
  plugins: [react()],
})
