import { copyFile, mkdir } from 'node:fs/promises'

const dist = new URL('../dist/', import.meta.url)
const shell = new URL('index.html', dist)

// GitHub Pages serves directory indexes for direct links to React routes.
for (const route of ['centaur', 'briefing', 'contact', 'legal']) {
  const directory = new URL(`${route}/`, dist)
  await mkdir(directory, { recursive: true })
  await copyFile(shell, new URL('index.html', directory))
}

await copyFile(new URL('../vercel.json', import.meta.url), new URL('vercel.json', dist))
