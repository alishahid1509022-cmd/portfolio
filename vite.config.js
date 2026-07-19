import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { fileURLToPath, URL } from 'node:url'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes('node_modules')) return undefined
          // Keep the Supabase SDK (and its sub-packages) fully isolated so
          // the public homepage (which never uses it) doesn't preload it —
          // only the lazy-loaded /login and /admin/* routes pull this in.
          // Everything else third-party goes in one explicit vendor chunk,
          // which avoids Rollup's automatic chunking occasionally wiring a
          // stray binding from supabase into a chunk the homepage loads.
          if (id.includes('@supabase/')) {
            return 'supabase-vendor'
          }
          // Redux Toolkit is used by the public theme slice too, so it
          // stays in the shared vendor chunk (not the admin-only Supabase one).
          return 'vendor'
        },
      },
    },
  },
})
