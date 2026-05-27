import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base path will be '/' for a custom domain or user site (username.github.io)
// If deploying to a project page (username.github.io/fancifulart), set base: '/fancifulart/'
export default defineConfig({
  plugins: [react()],
  base: '/fancifullart/',
})
