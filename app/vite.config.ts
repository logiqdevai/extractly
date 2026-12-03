import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from "path"
import tailwindcss from "@tailwindcss/vite"

const VENDOR_GROUPS: Record<string, string[]> = {
  react: ['react', 'react-dom', 'react-router', 'react-router-dom', 'scheduler'],
  radix: ['@radix-ui'],
  data: ['@tanstack', 'axios', 'zustand', 'zod', 'react-hook-form', '@hookform'],
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    outDir: 'dist',
    rollupOptions: {
      output: {
        // Libraries change less often than app code, so they cache well as their own files.
        manualChunks(id) {
          if (!id.includes('node_modules')) return undefined
          const name = id.split('node_modules/').pop() ?? ''
          for (const [chunk, packages] of Object.entries(VENDOR_GROUPS)) {
            if (packages.some((pkg) => name === pkg || name.startsWith(`${pkg}/`))) return chunk
          }
          return undefined
        },
      },
    },
  },
  server: {
    open: true,
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
})
