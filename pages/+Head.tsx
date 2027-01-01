/**
 * Document head that every page shares.
 *
 * Per-page title, description, canonical, and Open Graph tags still come from
 * `<Seo>`, which React hoists into this head during the Vike render.
 */
export function Head() {
  return (
    <>
      <link rel="icon" type="image/svg+xml" href="/favicon.svg?v=2" />
      <link rel="apple-touch-icon" href="/favicon.svg?v=2" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,600;9..40,700&family=IBM+Plex+Mono:wght@400;500;600&family=Outfit:wght@400;500;600;700&display=swap"
      />
      <meta name="theme-color" content="#fafafa" />
      <style>{`
        html, body { margin: 0; background: #fafafa; }
        @media (prefers-color-scheme: dark) {
          html, body { background: #1f2937; }
        }
      `}</style>
      <script
        dangerouslySetInnerHTML={{
          __html: `try{var stored=localStorage.getItem('arkmind-theme');var theme=stored==='black-hole'?'black-hole':'white-dwarf';document.documentElement.setAttribute('data-theme',theme);document.documentElement.setAttribute('data-scheme',theme==='black-hole'?'dark':'light');}catch(e){}`,
        }}
      />
      <script
        defer
        src="https://cloud.umami.is/script.js"
        data-website-id="68247bdf-f54b-48d6-ba04-1251692e0534"
        data-domains="infovinci.com,www.infovinci.com"
      />
    </>
  )
}
