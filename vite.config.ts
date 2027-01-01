import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { SOLVED_COUNT } from './src/content/euler'

export default defineConfig({
  plugins: [
    react(),
    { name: 'solved-count', transformIndexHtml: (html) => html.replaceAll('%SOLVED_COUNT%', String(SOLVED_COUNT)) },
  ],
})
