import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import vike from 'vike/plugin'

/**
 * Dev server port.
 *
 * 5173 is Vite's default and is frequently occupied by other projects on this
 * machine, which caused repeated "port already in use" failures. 4320 was
 * verified free across a scan of 4310–4420 before being chosen.
 *
 * `strictPort` makes a future collision fail loudly rather than silently moving
 * to another port, so the URL in your bookmarks always matches reality.
 *
 * Override with `npm run dev -- --port 5000` if you ever need to.
 */
const DEV_PORT = 4320

/**
 * No proxy is configured.
 *
 * This is a static site: every page renders from bundled data in `src/data`.
 * The Python backend in `infovinci-serve` is kept in the repo for later, but the
 * UI does not call it, so there is nothing to proxy. When the API is wired up,
 * add a `/api` proxy here pointing at port 8080.
 */
export default defineConfig({
  plugins: [react(), vike()],
  server: {
    port: DEV_PORT,
    strictPort: true,
  },
  preview: {
    port: 4321,
    strictPort: true,
  },
})
