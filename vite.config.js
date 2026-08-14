import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  // Relative base so the built assets resolve correctly whether this is
  // hosted at the domain root or at https://<user>.github.io/<repo>/
  base: './',
  plugins: [react()],
})
