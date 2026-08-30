import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base: './' keeps every asset path relative, so the same build works on a
// GitHub *user* page (user.github.io) AND a *project* page (user.github.io/repo)
// with no extra config. Combined with HashRouter, refreshes never 404.
export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    outDir: 'dist',
    sourcemap: false,
  },
})
