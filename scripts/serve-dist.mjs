/**
 * A static file server that behaves like a real host.
 *
 * Vike writes the site to `dist/client/<path>/index.html`. This server returns
 * that file for a directory URL, the same way Netlify, Vercel, Cloudflare Pages,
 * and S3 do. Do not point a host at `dist/` itself — the HTML lives in
 * `dist/client`.
 *
 * Development only. Nothing here ships.
 *
 *   node scripts/serve-dist.mjs [port]
 */

import { createServer } from 'node:http'
import { readFile, stat } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { dirname, extname, join, normalize, sep } from 'node:path'

const here = dirname(fileURLToPath(import.meta.url))
const distDir = join(here, '..', 'dist', 'client')
const port = Number(process.argv[2] ?? 4400)

const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
}

async function exists(path) {
  try {
    const info = await stat(path)
    return info.isFile()
  } catch {
    return false
  }
}

const server = createServer(async (req, res) => {
  const url = new URL(req.url ?? '/', `http://localhost:${port}`)
  const pathname = decodeURIComponent(url.pathname)

  // Reject any path that escapes dist/.
  const target = normalize(join(distDir, pathname))
  if (!target.startsWith(distDir + sep) && target !== distDir) {
    res.writeHead(403).end('Forbidden')
    return
  }

  const candidates = [
    target,
    join(target, 'index.html'),
    join(target, 'index.htm'),
  ]

  for (const candidate of candidates) {
    if (await exists(candidate)) {
      const body = await readFile(candidate)
      res.writeHead(200, {
        'content-type': TYPES[extname(candidate)] ?? 'application/octet-stream',
      })
      res.end(body)
      return
    }
  }

  // Last resort: the SPA shell, exactly as a static host's fallback would.
  const shell = join(distDir, 'index.html')
  if (await exists(shell)) {
    res.writeHead(200, { 'content-type': TYPES['.html'] })
    res.end(await readFile(shell))
    return
  }

  res.writeHead(404).end('Not found')
})

server.listen(port, () => {
  console.log(`serving dist/ on http://localhost:${port}`)
})
