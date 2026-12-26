import { fileURLToPath } from 'node:url'
import { resolve } from 'node:path'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

const projectRoot = fileURLToPath(new URL('.', import.meta.url))

export default defineConfig({
  plugins: [react()],
  server: { host: '127.0.0.1' },
  preview: { host: '127.0.0.1' },
  build: {
    rolldownOptions: {
      input: {
        home: resolve(projectRoot, 'index.html'),
        product: resolve(projectRoot, 'product/index.html'),
        markets: resolve(projectRoot, 'markets/index.html'),
        howItWorks: resolve(projectRoot, 'how-it-works/index.html'),
        pricing: resolve(projectRoot, 'pricing/index.html'),
        partnerships: resolve(projectRoot, 'partnerships/index.html'),
      },
    },
  },
})
