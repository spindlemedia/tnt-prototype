import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// IMPORTANT: set `base` to '/<repo-name>/' after you create the repo
export default defineConfig({
  plugins: [react()],
  base: '/tnt-prototype/',
})
