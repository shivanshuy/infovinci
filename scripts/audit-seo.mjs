/**
 * Audits the ten SEO factors against the live site.
 * Read-only: fetches pages and reports what each one actually serves.
 */
const BASE = 'https://infovinci.com'
const PAGES = [
  '/',
  '/reviews',
  '/reviews/gpu-cloud',
  '/review/runpod',
  '/posts',
  '/blog',
  '/post/a2a',
  '/about',
  '/hi/reviews',
  '/de/post/a2a',
  '/this-page-does-not-exist',
]

const UA =
  'Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)'

async function get(path) {
  const res = await fetch(BASE + path, {
    headers: { 'user-agent': UA },
    redirect: 'manual',
  })
  const body = await res.text()
  return { status: res.status, body, headers: res.headers }
}

function count(haystack, needle) {
  return haystack.split(needle).length - 1
}

function attr(html, re) {
  const m = html.match(re)
  return m ? m[1] : null
}

const rows = []
for (const path of PAGES) {
  const { status, body } = await get(path)

  const headEnd = body.indexOf('</head>')
  const head = headEnd > 0 ? body.slice(0, headEnd) : ''
  const bodyStart = body.indexOf('<body')
  const bodyHtml = bodyStart > 0 ? body.slice(bodyStart) : ''

  const title = attr(head, /<title[^>]*>([\s\S]*?)<\/title>/)
  const desc = attr(head, /<meta name="description" content="([^"]*)"/)
  const canonical = attr(head, /<link rel="canonical" href="([^"]*)"/)
  const robots = attr(head, /<meta name="robots" content="([^"]*)"/)
  const h1s = [...body.matchAll(/<h1[\s>]/g)].length
  const ld = [...body.matchAll(/application\/ld\+json/g)].length
  const alternates = count(head, 'rel="alternate"')
  const bodyText = bodyHtml.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim()

  rows.push({
    path,
    status,
    title: title ? title.trim() : null,
    titleLen: title ? title.trim().length : 0,
    descLen: desc ? desc.length : 0,
    canonical,
    robots,
    h1s,
    ld,
    alternates,
    titleInHead: head.includes('<title'),
    titleInBody: bodyHtml.includes('<title'),
    canonicalInHead: head.includes('rel="canonical"'),
    canonicalInBody: bodyHtml.includes('rel="canonical"'),
    contentBytes: bodyText.length,
    hasNav: bodyHtml.includes('app__header-nav'),
    hasFooter: bodyHtml.includes('footer') || bodyHtml.includes('aff-footer'),
  })
}

console.log('=== PER-PAGE ===')
for (const r of rows) {
  console.log(
    [
      r.path.padEnd(28),
      `status=${r.status}`,
      `titleLen=${r.titleLen}`,
      `descLen=${r.descLen}`,
      `h1=${r.h1s}`,
      `ld=${r.ld}`,
      `alt=${r.alternates}`,
      `canon=${r.canonical ? 'yes' : 'NO'}`,
      `robots=${r.robots ?? '-'}`,
      `titleInHead=${r.titleInHead}`,
      `titleInBody=${r.titleInBody}`,
      `canonInBody=${r.canonicalInBody}`,
      `text=${r.contentBytes}`,
      `nav=${r.hasNav}`,
      `footer=${r.hasFooter}`,
    ].join('  '),
  )
}

console.log('\n=== TITLES ===')
for (const r of rows) console.log(`${r.path.padEnd(28)} ${r.title}`)

console.log('\n=== CANONICALS ===')
for (const r of rows) console.log(`${r.path.padEnd(28)} ${r.canonical}`)

// Duplicate title / description check
const titles = rows.filter((r) => r.status === 200).map((r) => r.title)
const dupTitles = titles.filter((t, i) => titles.indexOf(t) !== i)
console.log('\n=== DUPLICATES ===')
console.log('duplicate titles:', dupTitles.length ? [...new Set(dupTitles)] : 'none')
