import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // Relative asset paths work both at the domain root and in a GitHub Pages repository subdirectory.
  base: './',
  plugins: [
    react(),
    tailwindcss(),
  ],
})
