import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig(({ command }) => ({
  // En producción el sitio se sirve desde https://<usuario>.github.io/testing5555/
  base: command === 'build' ? '/testing5555/' : '/',
  plugins: [
    react(),
    tailwindcss()
  ]
}))