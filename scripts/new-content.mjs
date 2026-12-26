/**
 * Scaffold a review, guide, page, or offer.
 *
 *   npm run new:review -- slug-here
 *   npm run new:guide -- slug-here
 *   npm run new:page -- slug-here
 *
 * Copies the matching `_template.ts` to `slug-here.ts`. Files that start with
 * `_` stay unpublished, so the new file is live as soon as you fill it in.
 */

import { copyFileSync, existsSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const kind = process.argv[2]
const slug = process.argv[3]
const allowed = new Set(['review', 'guide', 'page'])

if (!allowed.has(kind) || !slug || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
  console.error('Usage: node scripts/new-content.mjs <review|guide|page> <slug>')
  process.exit(1)
}

const here = dirname(fileURLToPath(import.meta.url))
const folder = kind === 'review' ? 'reviews' : kind === 'guide' ? 'guides' : 'pages'
const dir = join(here, '..', 'src', 'content', folder)
const from = join(dir, '_template.ts')
const to = join(dir, `${slug}.ts`)

if (existsSync(to)) {
  console.error(`${to} already exists`)
  process.exit(1)
}

copyFileSync(from, to)
console.log(`Created ${to}`)
console.log(`Edit the fields, then open ${kind === 'review' ? `/review/${slug}` : kind === 'guide' ? `/post/${slug}` : `/p/${slug}`}`)
