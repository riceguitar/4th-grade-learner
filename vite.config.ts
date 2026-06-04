import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath, URL } from 'node:url'

// React-DOM-first SPA (spec §10). base:'./' keeps it portable for a future Electron shell.
export default defineConfig({
  plugins: [react()],
  base: './',
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
  // host:true binds the LAN; allowedHosts:true lets a temporary public tunnel
  // (e.g. *.trycloudflare.com) reach the dev server so it can be viewed remotely.
  server: { host: true, port: 5173, open: false, allowedHosts: true },
})
