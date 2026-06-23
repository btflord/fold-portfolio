import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
// Production build is served from the GitHub Pages project path
// (btflord.github.io/fold-portfolio/); dev stays at root so local preview works.
// HashRouter handles client routing, so deep links/refresh work without 404s.
export default defineConfig(({ command }) => ({
  base: command === 'build' ? '/fold-portfolio/' : '/',
  plugins: [react()],
}))
