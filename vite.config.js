import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    host: true,
    port: 5173,
    proxy: {
      '/api': {
        target: 'https://script.google.com',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, '/macros/s/AKfycbxaOujlZrRQ3w_TvDay4cCnNnf6_mxEPLB1k1ZA63W4GGSIY-unLiUGJAjRqXrzSWBa/exec')
      }
    }
  }
});
