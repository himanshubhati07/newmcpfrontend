import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 43077,
    strictPort: true,
    allowedHosts: ['.trycloudflare.com'],
  },
})
