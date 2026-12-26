import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { rmSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

// Builds into the repo root so GitHub Pages serves it: ../index.html + ../build/*.
// Only ../build is cleared; the root's other files (resume PDF, hero.mp4) are left alone.
export default defineConfig({
  base: './',
  plugins: [
    react(),
    {
      name: 'clean-build-dir',
      apply: 'build',
      buildStart() {
        rmSync(fileURLToPath(new URL('../build', import.meta.url)), { recursive: true, force: true })
      },
    },
  ],
  publicDir: false,
  build: {
    outDir: '..',
    emptyOutDir: false,
    assetsDir: 'build',
  },
})
