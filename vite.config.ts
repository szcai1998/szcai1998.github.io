import { existsSync, readdirSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const root = fileURLToPath(new URL('.', import.meta.url))
const blog = resolve(root, 'blog')

// Each article directory can contain a complete, independently styled HTML page.
const articlePages = readdirSync(blog, { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map((entry) => join(blog, entry.name, 'index.html'))
  .filter((page) => existsSync(page))

export default defineConfig({
  plugins: [react()],
  base: '/',
  build: {
    rollupOptions: {
      input: [resolve(root, 'index.html'), join(blog, 'index.html'), ...articlePages],
    },
  },
})
