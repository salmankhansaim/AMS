import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/AMS/',         // i have added this line for deploying online
  server: {
    port: 3000,
    open: true
  }
})