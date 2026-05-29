import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Base is set to './' so the build works both at a domain root and from a
// GitHub Pages subpath (relative asset URLs).
export default defineConfig({
  base: './',
  plugins: [react()],
  server: { port: 5173 },
})
