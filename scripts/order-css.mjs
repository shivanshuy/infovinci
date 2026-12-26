/**
 * Vite writes stylesheet links in chunk order, which puts style.css after
 * responsive.css. Later files then undo the phone tab bar and the tablet
 * header. Restore the cascade from pages/+Layout.tsx.
 */
import { readdir, readFile, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(fileURLToPath(new URL('.', import.meta.url)), '..', 'dist', 'client')

const ORDER = [
  'src_style-',
  'src_ui_ui-',
  'src_ui_feedback-',
  'src_affiliate_affiliate-',
  'src_pages_home-',
  'src_pages_content-',
  'src_mockup-',
  'src_polish-',
  'src_responsive-',
]

const LINK = /<link rel="stylesheet" type="text\/css" href="\/assets\/static\/[^"]+">/g

function rank(tag) {
  const index = ORDER.findIndex((name) => tag.includes(name))
  if (index !== -1) return index
  // Page stylesheets stay ahead of responsive.css so the phone and tablet rules still win.
  return ORDER.indexOf('src_responsive-') - 0.5
}

async function htmlFiles(dir) {
  const entries = await readdir(dir, { withFileTypes: true })
  const files = []
  for (const entry of entries) {
    const path = join(dir, entry.name)
    if (entry.isDirectory()) files.push(...(await htmlFiles(path)))
    else if (entry.name.endsWith('.html')) files.push(path)
  }
  return files
}

let updated = 0
for (const file of await htmlFiles(root)) {
  const html = await readFile(file, 'utf8')
  const links = html.match(LINK)
  if (!links || links.length < 2) continue
  const sorted = [...links].sort((a, b) => rank(a) - rank(b))
  if (sorted.join('') === links.join('')) continue
  let i = 0
  const next = html.replace(LINK, () => sorted[i++])
  await writeFile(file, next)
  updated += 1
}

console.log(`css order restored in ${updated} pages`)
