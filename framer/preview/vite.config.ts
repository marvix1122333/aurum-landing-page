import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('../..', import.meta.url))
const stub = fileURLToPath(new URL('./framer-stub.ts', import.meta.url))

/**
 * Dev-only preview for the Framer component kit.
 *
 *   npx vite --config framer/preview/vite.config.ts
 *
 * Open http://localhost:5174/framer/preview/index.html?section=hero
 */
export default defineConfig({
  root,
  plugins: [react()],
  resolve: {
    alias: [{ find: 'framer', replacement: stub }],
  },
  server: { port: 5174, strictPort: true },
})
