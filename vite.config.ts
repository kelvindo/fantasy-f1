import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // IMPORTANT: The base path must match your GitHub repository name exactly.
  // If your repo is https://github.com/kdo/my-app, this should be '/my-app/'
  base: process.env.GITHUB_PAGES === 'true' ? '/fantasy-f1/' : '/',
})

