import { useState, type ReactNode } from 'react'
import './seo.css'
import {
  CanonicalConsolidation,
  CoreWebVitals,
  CrawlerChecklist,
  EmptyShellVsPrerendered,
  MetadataAnatomy,
  PrerenderOutput,
  RenderingStrategies,
  RevenueFunnel,
  SitemapAndRobots,
  StructuredDataToResult,
  ThreeFoundations,
} from './SeoFigures'
import { SEO_GUIDE_HEADINGS as H } from '../../content/guides/seo-for-react-vite-affiliate-sites'

/* ————————————————————————————————————————————————
 * Small building blocks
 * ———————————————————————————————————————————————— */

function Code({ label, children }: { label: string; children: string }) {
  const [copied, setCopied] = useState(false)

  async function copy() {
    try {
      await navigator.clipboard.writeText(children)
      setCopied(true)
      setTimeout(() => setCopied(false), 1600)
    } catch {
      // Clipboard access can be refused; the code is still selectable by hand.
    }
  }

  return (
    <div className="seo-code">
      <div className="seo-code__bar">
        <span className="seo-code__label">{label}</span>
        <button type="button" className="seo-code__copy" onClick={copy}>
          {copied ? 'Copied' : 'Copy'}
        </button>
      </div>
      <pre>
        <code>{children}</code>
      </pre>
    </div>
  )
}

function Note({ title, children, warn }: { title: string; children: ReactNode; warn?: boolean }) {
  return (
    <div className={`seo-note${warn ? ' seo-note--warn' : ''}`}>
      <strong>{title}</strong>
      <p>{children}</p>
    </div>
  )
}

function Pill({ level }: { level: 'critical' | 'high' | 'medium' }) {
  return <span className={`seo-pill seo-pill--${level}`}>{level}</span>
}

/* ————————————————————————————————————————————————
 * The guide
 * ———————————————————————————————————————————————— */

export function SeoGuide() {
  return (
    <div className="seo-guide">
      <p>
        A React site built with Vite can rank as well as any other. What it cannot do is rank
        by accident. The default build ships an almost empty HTML file, and everything a
        crawler needs — the heading, the text, the canonical, the structured data — is
        produced later, in the browser, by JavaScript.
      </p>
      <p>
        This guide fixes that. It is written for an affiliate site, so every step is judged by
        one question: does it help a page about a product get found, clicked, and turned into a
        commission? The running example is <strong>DealNest</strong>, a fictional affiliate site
        with product reviews, comparisons, and buying guides. The same steps apply to any Vite
        site.
      </p>

      {/* ————— 1 ————— */}
      <h2 id="foundations">{H[0]}</h2>
      <ThreeFoundations caption="Each layer depends on the one below it. A content strategy cannot rescue a site Google is not allowed to crawl." />
      <p>
        Search engines do three separate things, and each one can fail independently. They must
        be allowed to <em>fetch</em> the page (technical), they must be able to <em>understand</em>{' '}
        what it is about (on-page), and the page must be worth <em>ranking</em> against the other
        results for that query (content).
      </p>
      <div className="seo-table">
        <table>
          <thead>
            <tr>
              <th>Layer</th>
              <th>What it covers</th>
              <th>Typical failure</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Technical</td>
              <td>Crawling, indexing, canonicals, sitemap, speed</td>
              <td>An empty HTML shell, or a robots.txt rule that hides the page</td>
            </tr>
            <tr>
              <td>On-page</td>
              <td>Titles, descriptions, headings, URLs, internal links</td>
              <td>Forty pages sharing one title</td>
            </tr>
            <tr>
              <td>Content</td>
              <td>Reviews, comparisons, guides that answer a question</td>
              <td>Rewriting the merchant&rsquo;s product description</td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* ————— 2 ————— */}
      <h2 id="react-vite">{H[1]}</h2>
      <p>
        Vite is a build tool, not a rendering strategy. Out of the box, <code>vite build</code>{' '}
        produces a single <code>index.html</code> with a <code>&lt;script&gt;</code> tag. When a
        crawler asks for <code>/reviews/budget-headphones</code>, it gets that same file, and the
        article appears only after the JavaScript bundle downloads and runs.
      </p>
      <EmptyShellVsPrerendered caption="Left: what a default Vite build returns for every URL. Right: what a prerendered build returns for that specific URL." />
      <p>
        Google does execute JavaScript, but it does so in a separate rendering queue that can
        lag behind crawling by days. Other crawlers — Bing is better than most, but social
        scrapers and many SEO tools execute nothing at all — will simply see the empty shell.
      </p>

      <div className="seo-table">
        <table>
          <thead>
            <tr>
              <th>Approach</th>
              <th>How it works</th>
              <th>Right for</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>CSR</td>
              <td>The browser draws the page</td>
              <td>Logged-in apps, dashboards</td>
            </tr>
            <tr>
              <td>SSR</td>
              <td>The server draws it per request</td>
              <td>Content that changes per visitor</td>
            </tr>
            <tr>
              <td>SSG / prerender</td>
              <td>The build draws it, once, per route</td>
              <td>Reviews, guides, comparisons</td>
            </tr>
          </tbody>
        </table>
      </div>
      <RenderingStrategies caption="Affiliate content changes when you publish, not when a visitor arrives. Prerendering matches that shape exactly." />

      <Note title="Recommendation">
        Keep React and Vite. Add a prerender step for public routes. A framework migration is a
        large change that solves the same problem a build plugin solves in an afternoon.
      </Note>

      {/* ————— 3 ————— */}
      <h2 id="audit">{H[2]}</h2>
      <p>
        Before changing anything, look at what a crawler currently receives. This is the single
        most useful diagnostic, and it takes one command.
      </p>
      <Code label="PowerShell">{`curl.exe -L https://www.dealnest.example/`}</Code>
      <p>
        On macOS or Linux, drop the <code>.exe</code>. The <code>-L</code> flag follows
        redirects, which matters: a site that redirects <code>/</code> to{' '}
        <code>https://www.</code> will otherwise show you an empty 301 response.
      </p>
      <CrawlerChecklist caption="Six things to look for in the response body. If the body is a bare root div, everything else in this guide is the fix." />

      <div className="seo-table">
        <table>
          <thead>
            <tr>
              <th>Check</th>
              <th>Priority</th>
              <th>Why it matters</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Crawler can reach the page</td>
              <td><Pill level="critical" /></td>
              <td>Nothing else applies if the page returns 403 or is blocked</td>
            </tr>
            <tr>
              <td>Public pages are indexable</td>
              <td><Pill level="critical" /></td>
              <td>A stray <code>noindex</code> removes the page from results entirely</td>
            </tr>
            <tr>
              <td>Content is in the HTML</td>
              <td><Pill level="critical" /></td>
              <td>Decides whether rendering needs to be fixed</td>
            </tr>
            <tr>
              <td>Unique titles and descriptions</td>
              <td><Pill level="high" /></td>
              <td>Duplicates compete with each other in results</td>
            </tr>
            <tr>
              <td>XML sitemap</td>
              <td><Pill level="high" /></td>
              <td>Discovery for new pages</td>
            </tr>
            <tr>
              <td>robots.txt</td>
              <td><Pill level="high" /></td>
              <td>A wrong rule can silently hide a whole section</td>
            </tr>
            <tr>
              <td>Canonical URLs</td>
              <td><Pill level="high" /></td>
              <td>Consolidates duplicate addresses</td>
            </tr>
            <tr>
              <td>Internal links</td>
              <td><Pill level="high" /></td>
              <td>How crawlers find pages and how authority flows</td>
            </tr>
            <tr>
              <td>Mobile performance</td>
              <td><Pill level="high" /></td>
              <td>Most affiliate traffic is mobile</td>
            </tr>
            <tr>
              <td>Structured data</td>
              <td><Pill level="medium" /></td>
              <td>Rich results, not a ranking requirement</td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* ————— 4 ————— */}
      <h2 id="metadata">{H[3]}</h2>
      <p>
        A title tells a searcher what the page is. A description tells them whether to click. A
        canonical tells the crawler which address is the real one. All three belong in{' '}
        <code>&lt;head&gt;</code>, and all three must be in the HTML the server sends.
      </p>
      <MetadataAnatomy caption="Title, description, and canonical in the head; one h1 and crawlable links in the body." />

      <Code label="HTML — what a comparison page should emit">{`<title>Best Budget Headphones | DealNest</title>

<meta
  name="description"
  content="Compare budget headphones by sound quality, comfort and battery life."
/>

<link
  rel="canonical"
  href="https://www.dealnest.example/reviews/budget-headphones"
/>`}</Code>

      <h3>A reusable metadata component</h3>
      <p>
        In a client-rendered app, <code>react-helmet-async</code> is the usual choice. Check its
        peer dependency against your React version before installing — React 19 changed how head
        tags are handled, and several older helmet packages were never updated.
      </p>
      <Code label="Shell">{`npm install react-helmet-async`}</Code>
      <Code label="src/main.jsx">{`import { HelmetProvider } from 'react-helmet-async'

export default function Root() {
  return (
    <HelmetProvider>
      <App />
    </HelmetProvider>
  )
}`}</Code>
      <Code label="src/components/SEO.jsx">{`import { Helmet } from 'react-helmet-async'

export default function SEO({ title, description, canonical }) {
  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={canonical} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonical} />
    </Helmet>
  )
}`}</Code>
      <Code label="Usage">{`<SEO
  title="Best Budget Headphones | DealNest"
  description="Compare budget headphones for work, travel and everyday listening."
  canonical="https://www.dealnest.example/reviews/budget-headphones"
/>`}</Code>

      <Note title="The catch" warn>
        Helmet manages tags in the browser. It does not prerender anything. If your build still
        emits an empty shell, these tags reach Google only after the JavaScript runs — and they
        will not reach a crawler that executes no JavaScript at all.
      </Note>

      <div className="seo-split">
        <div className="seo-split__card seo-split__card--bad">
          <h4>Title that loses the click</h4>
          <p>Home | DealNest — used on every page, so no result distinguishes one from another.</p>
        </div>
        <div className="seo-split__card seo-split__card--good">
          <h4>Title that earns it</h4>
          <p>Best Budget Headphones Under $50 (Tested 2026) — specific, and it promises evidence.</p>
        </div>
      </div>

      {/* ————— 5 ————— */}
      <h2 id="prerender">{H[4]}</h2>
      <p>
        Prerendering runs your React app at build time and writes the result to disk. Each route
        becomes a real file. Deploy that output and the first byte of the response already
        contains the article.
      </p>
      <PrerenderOutput caption="One index.html per route. A static host serves /reviews/budget-headphones from that folder." />

      <p>For an affiliate site, prerender these first, in this order:</p>
      <ul>
        <li>Homepage</li>
        <li>Category and hub pages</li>
        <li>Product reviews</li>
        <li>Comparison pages</li>
        <li>Buying guides</li>
      </ul>

      <h3>How to do it</h3>
      <ol>
        <li>List the public routes that should appear in search.</li>
        <li>Pick a prerender tool that fits your router. Vike, <code>vite-plugin-ssr</code>, and <code>react-snap</code> all work; choose one that knows about your routes rather than crawling rendered HTML.</li>
        <li>Configure it to emit one file per published route.</li>
        <li>Build.</li>
        <li>Open a generated file and confirm the content is there.</li>
      </ol>
      <Code label="Build and inspect">{`npm run build

# then look at the output, not the browser
cat dist/reviews/budget-headphones/index.html`}</Code>

      <Note title="Important">
        <code>vite build</code> does not prerender React Router routes on its own. Vite exposes an
        SSR API if you want to render per request instead, but for content that changes on
        publish, build-time output is simpler and cheaper to host.
      </Note>

      <div className="seo-table">
        <table>
          <thead>
            <tr>
              <th>Static host</th>
              <th>Setting</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Netlify</td>
              <td>Publish <code>dist</code>; add no catch-all rewrite</td>
            </tr>
            <tr>
              <td>Vercel</td>
              <td>Output directory <code>dist</code>; do not rewrite everything to <code>/</code></td>
            </tr>
            <tr>
              <td>Cloudflare Pages</td>
              <td>Build output <code>dist</code>; a SPA fallback hides your prerendered pages</td>
            </tr>
            <tr>
              <td>nginx</td>
              <td><code>try_files $uri $uri/index.html =404;</code></td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        That last row matters more than it looks. A single-page-app fallback that sends every
        unknown URL to <code>index.html</code> will also swallow your prerendered routes if the
        paths do not line up — and it turns a missing page into a soft 404, which Google reports
        as an indexing problem.
      </p>

      {/* ————— 6 ————— */}
      <h2 id="sitemap">{H[5]}</h2>
      <p>
        A sitemap is a list of URLs you want indexed. It is a hint, not a command: a URL in a
        sitemap is not guaranteed to be indexed, and a URL missing from it can still be found
        through links.
      </p>
      <Code label="public/sitemap.xml">{`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://www.dealnest.example/</loc>
  </url>
  <url>
    <loc>https://www.dealnest.example/guides/</loc>
  </url>
  <url>
    <loc>https://www.dealnest.example/reviews/budget-headphones</loc>
  </url>
</urlset>`}</Code>
      <p>
        List only published, canonical URLs. If a URL in the sitemap returns a redirect, Google
        discards the entry — which is a common and invisible failure when a server appends
        trailing slashes that your canonical tags omit. Once the site passes a few hundred pages,
        generate the sitemap from the same route list the build uses, so the two can never
        disagree.
      </p>

      <Code label="public/robots.txt">{`User-agent: *
Allow: /

Sitemap: https://www.dealnest.example/sitemap.xml`}</Code>

      <SitemapAndRobots caption="robots.txt is read first. It points at the sitemap, and the sitemap points at pages that must return 200." />

      <Note title="Two things robots.txt is not" warn>
        It is not access control — anyone can read a blocked URL. And it is not a duplicate-content
        tool: blocking a URL also blocks its canonical, so a blocked page can never tell Google
        which page it duplicates. Use <code>noindex</code> for that, and only where the page is
        crawlable.
      </Note>

      {/* ————— 7 ————— */}
      <h2 id="canonical">{H[6]}</h2>
      <p>
        A canonical names the preferred URL when several addresses serve the same content:
        tracking parameters, filter views, uppercase paths, or both <code>www</code> and the bare
        domain.
      </p>
      <CanonicalConsolidation caption="Every duplicate points at one canonical. The signals consolidate instead of competing." />
      <Code label="HTML">{`<link
  rel="canonical"
  href="https://www.dealnest.example/reviews/budget-headphones"
/>`}</Code>
      <p>
        Three rules keep canonicals working. They must match the URL in your sitemap exactly,
        including the trailing slash. They must be self-referencing on pages that are not
        duplicates. And the page carrying the tag must be fetchable — a canonical inside a
        robots.txt-blocked URL is never read.
      </p>

      <h3>Descriptive URLs</h3>
      <div className="seo-split">
        <div className="seo-split__card seo-split__card--good">
          <h4>Readable</h4>
          <p>
            <code>/reviews/budget-headphones</code>
            <br />
            <code>/guides/how-to-choose-headphones</code>
            <br />
            <code>/comparisons/headphones-a-vs-b</code>
          </p>
        </div>
        <div className="seo-split__card seo-split__card--bad">
          <h4>Opaque</h4>
          <p>
            <code>/p?id=4821</code>
            <br />
            <code>/reviews/item-1</code>
            <br />
            <code>/post/1712345678</code>
          </p>
        </div>
      </div>

      <h3>Crawlable internal links</h3>
      <p>
        React Router&rsquo;s <code>&lt;Link&gt;</code> renders a real <code>&lt;a href&gt;</code>,
        so it is fine. What is not fine is an <code>onClick</code> handler on a{' '}
        <code>&lt;div&gt;</code>: a crawler sees no link and follows nothing.
      </p>
      <Code label="jsx">{`// crawled: a real anchor with an href
<Link to="/guides/how-to-choose-headphones">
  How to Choose Headphones
</Link>

// invisible to a crawler
<div onClick={() => navigate('/guides/how-to-choose-headphones')}>
  How to Choose Headphones
</div>`}</Code>
      <p>
        Link related pages to each other. A buying guide should link to the individual reviews it
        summarises, and each review should link back to the guide. That is how a crawler discovers
        new pages and how relevance concentrates around a topic.
      </p>

      {/* ————— 8 ————— */}
      <h2 id="structured-data">{H[7]}</h2>
      <p>
        Structured data is a JSON description of the page attached to it. Search engines use it
        to understand the page and, when the markup is valid and the content qualifies, to show
        a richer result.
      </p>
      <StructuredDataToResult caption="The same facts, read twice: once by a human, once by a machine. They must agree." />

      <p>For affiliate sites, five types cover almost everything:</p>
      <ul>
        <li><code>Organization</code> — who publishes the site</li>
        <li><code>Article</code> or <code>TechArticle</code> — reviews and guides</li>
        <li><code>BreadcrumbList</code> — where the page sits</li>
        <li><code>Product</code> — what is being reviewed</li>
        <li><code>Review</code> — the verdict and its rating</li>
      </ul>

      <Code label="jsx — Article schema">{`const schema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'How to Choose Budget Headphones',
  author: {
    '@type': 'Organization',
    name: 'DealNest',
  },
}

export default function ArticleSchema() {
  return (
    <script type="application/ld+json">
      {JSON.stringify(schema).replace(/</g, '\\\\u003c')}
    </script>
  )
}`}</Code>

      <Note title="Escaping is not optional" warn>
        The <code>.replace(/&lt;/g, '\\u003c')</code> call prevents a string inside your data from
        closing the script tag early. Without it, one product name containing{' '}
        <code>&lt;/script&gt;</code> breaks the page and the markup at the same time.
      </Note>

      <p>
        Markup must describe what the page actually says. Never invent a rating, a price, or a
        review count to win a star rating — that is a manual-action risk, and valid markup does
        not guarantee a rich result in any case.
      </p>

      {/* ————— 9 ————— */}
      <h2 id="performance">{H[8]}</h2>
      <CoreWebVitals caption="Three metrics, three different failure modes. LCP is usually an image, INP is usually JavaScript, CLS is usually a missing width." />

      <p>For a Vite site, the highest-value changes are unglamorous:</p>
      <ul>
        <li>Serve WebP or AVIF instead of full-size JPEG and PNG.</li>
        <li>Ship responsive images with a sensible <code>srcset</code>.</li>
        <li>Lazy-load images below the fold — never the hero image.</li>
        <li>Split JavaScript per route so a review page does not download the comparison tool.</li>
        <li>Remove third-party scripts that no longer earn their weight.</li>
        <li>Always set <code>width</code> and <code>height</code> so the layout does not jump.</li>
      </ul>

      <Code label="jsx">{`<img
  src="/images/headphones.webp"
  alt="Wireless headphones viewed from the front"
  width="600"
  height="400"
  loading="lazy"
  decoding="async"
/>`}</Code>

      <Note title="Compression is not a micro-optimisation">
        Enable gzip or Brotli on the server. CSS and JavaScript compress by roughly 75–80%,
        which on a typical site is the difference between a 140 KB page and a 30 KB one. This is
        a one-line server change and it usually beats every code change on the list.
      </Note>

      <p>
        Measure with PageSpeed Insights or Lighthouse, and prefer field data over the lab score
        when both are available. Test a review page, a listing page, and the homepage — they have
        different bottlenecks.
      </p>

      {/* ————— 10 ————— */}
      <h2 id="search-console">{H[9]}</h2>
      <p>
        Search Console is where Google tells you what it did with your site. Everything before
        this point is a claim; this is the measurement.
      </p>
      <a
        className="seo-cta"
        href="https://search.google.com/search-console"
        target="_blank"
        rel="noopener noreferrer"
      >
        <span className="seo-cta__label">Open Search Console</span>
        <span className="seo-cta__url">search.google.com/search-console</span>
      </a>
      <p>
        Sign in with the Google account that should own the property, then add the site. If the
        account is not the one you want long term, transfer it now — moving a property later
        means verifying again from scratch.
      </p>
      <ol>
        <li>Add the site as a property. A <strong>Domain</strong> property covers every subdomain and both protocols.</li>
        <li>Verify ownership. Domain verification uses a DNS TXT record, which survives a server move; an HTML file or meta tag verifies only the URL prefix you entered.</li>
        <li>Submit the sitemap.</li>
        <li>Inspect the homepage and two or three important articles.</li>
        <li>Run the live test and confirm Google can see the content, not just the shell.</li>
        <li>Read the indexing report weekly for the first month.</li>
      </ol>

      <p>Watch for these specific states, each with a different cause:</p>
      <div className="seo-table">
        <table>
          <thead>
            <tr>
              <th>Report says</th>
              <th>Usually means</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Discovered — currently not indexed</td>
              <td>Google knows the URL but has not spent crawl budget on it yet</td>
            </tr>
            <tr>
              <td>Crawled — currently not indexed</td>
              <td>The page was fetched and judged too thin or too similar to others</td>
            </tr>
            <tr>
              <td>Duplicate, Google chose a different canonical</td>
              <td>Your canonical disagrees with the other signals; make them consistent</td>
            </tr>
            <tr>
              <td>Page with redirect</td>
              <td>The sitemap or an internal link points at a URL that redirects</td>
            </tr>
            <tr>
              <td>Soft 404</td>
              <td>A missing page returns 200, usually from an SPA fallback</td>
            </tr>
            <tr>
              <td>Indexed, though blocked by robots.txt</td>
              <td>The URL is in the index but cannot be recrawled — remove the block</td>
            </tr>
          </tbody>
        </table>
      </div>

      <Note title="A passing live test is not an index guarantee">
        The live test only proves Google could fetch and render the page at that moment. Indexing
        is a separate decision made later, against every other page on the web.
      </Note>

      {/* ————— 11 ————— */}
      <h2 id="content">{H[10]}</h2>
      <p>
        Technical work removes obstacles. It does not create demand. Affiliate traffic comes from
        pages that answer a buying question better than the merchant&rsquo;s own page does.
      </p>
      <div className="seo-table">
        <table>
          <thead>
            <tr>
              <th>Content type</th>
              <th>Example</th>
              <th>Search intent</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Buying guide</td>
              <td>Best Wireless Headphones Under $50</td>
              <td>Ready to buy, comparing options</td>
            </tr>
            <tr>
              <td>Product review</td>
              <td>Model A Headphones Review</td>
              <td>Evaluating one product</td>
            </tr>
            <tr>
              <td>Comparison</td>
              <td>Model A vs Model B</td>
              <td>Choosing between two</td>
            </tr>
            <tr>
              <td>Educational guide</td>
              <td>How to Choose Noise-Cancelling Headphones</td>
              <td>Learning, not buying yet</td>
            </tr>
            <tr>
              <td>Use-case guide</td>
              <td>Best Headphones for Working from Home</td>
              <td>Buying for a specific situation</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h3>What a useful affiliate article contains</h3>
      <ul>
        <li>A clear title and one main heading</li>
        <li>A direct answer near the top, before the backstory</li>
        <li>Firsthand testing, or an honest statement that there was none</li>
        <li>Real disadvantages, next to the advantages</li>
        <li>Comparisons against the alternatives a reader is also considering</li>
        <li>Recommendations split by need, not one winner for everyone</li>
        <li>Links to related reviews and guides</li>
        <li>A visible affiliate disclosure</li>
      </ul>

      <p>
        Avoid rewriting merchant copy, and avoid publishing twenty near-identical pages to catch
        long-tail queries. Both are the pattern Google&rsquo;s spam systems are built to find.
      </p>

      <h3>Mark affiliate links</h3>
      <Code label="html">{`<a
  href="https://merchant.example/product"
  rel="sponsored nofollow"
>
  Check Price
</a>`}</Code>
      <p>
        Google recommends <code>rel="sponsored"</code> for affiliate links. Pair it with a plain
        disclosure on the page — the two are separate requirements, and the disclosure is the one
        a reader needs.
      </p>

      {/* ————— 12 ————— */}
      <h2 id="measurement">{H[11]}</h2>
      <RevenueFunnel caption="Each stage has its own fix. Watching only revenue hides the stage that broke." />
      <div className="seo-table">
        <table>
          <thead>
            <tr>
              <th>Metric</th>
              <th>What it tells you</th>
              <th>Where to read it</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Impressions</td>
              <td>The page is eligible and visible</td>
              <td>Search Console</td>
            </tr>
            <tr>
              <td>Organic clicks</td>
              <td>Your title and snippet win the click</td>
              <td>Search Console</td>
            </tr>
            <tr>
              <td>Search CTR</td>
              <td>Whether the result is compelling for that query</td>
              <td>Search Console</td>
            </tr>
            <tr>
              <td>Affiliate clicks</td>
              <td>The page convinces a reader to check a price</td>
              <td>Site analytics</td>
            </tr>
            <tr>
              <td>Conversions</td>
              <td>The merchant closes the sale</td>
              <td>Affiliate network</td>
            </tr>
            <tr>
              <td>Revenue</td>
              <td>The business result</td>
              <td>Affiliate network</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        Use tracking identifiers where the program allows them, so a commission can be traced
        back to the page that earned it. Without that, you can see revenue but not which article
        produced it — and you cannot improve what you cannot attribute.
      </p>

      {/* ————— 13 ————— */}
      <h2 id="checklist">{H[12]}</h2>

      <h3>Technical</h3>
      <ul className="seo-checklist">
        <li>Public pages return 200 and are reachable</li>
        <li>Important pages are prerendered</li>
        <li>Every page has a unique title and description</li>
        <li>Every page has one self-referencing canonical</li>
        <li>The sitemap lists canonical URLs only, all returning 200</li>
        <li>robots.txt allows the pages you want indexed</li>
        <li>Internal links are real <code>&lt;a href&gt;</code> elements</li>
        <li>Structured data matches the visible content</li>
        <li>Mobile performance measured on a mid-range phone</li>
        <li>Missing pages return a real 404</li>
      </ul>

      <h3>Content</h3>
      <ul className="seo-checklist">
        <li>Original reviews and buying guides, not merchant copy</li>
        <li>Descriptive URLs and clear headings</li>
        <li>Each article matches one search intent</li>
        <li>Related articles link to each other</li>
        <li>Affiliate relationships disclosed on the page</li>
        <li>Affiliate links marked <code>rel="sponsored"</code></li>
        <li>Outdated articles updated rather than abandoned</li>
      </ul>

      <h3>Monitoring</h3>
      <ul className="seo-checklist">
        <li>Search Console verified</li>
        <li>Sitemap submitted</li>
        <li>Important URLs inspected</li>
        <li>Impressions and clicks reviewed weekly</li>
        <li>Affiliate conversions and revenue attributed to pages</li>
      </ul>

      <h2 id="conclusion">Conclusion</h2>
      <p>
        React and Vite are not an SEO problem. An empty HTML response is. Prerender the public
        routes, put the metadata in the generated file, point one canonical at each page, and
        verify the result in Search Console rather than assuming it worked.
      </p>
      <p>
        Then write pages worth ranking. The technical work decides whether a page <em>can</em>{' '}
        appear; the content decides whether it <em>should</em>. Organic growth takes months, and
        neither rankings nor revenue are guaranteed.
      </p>

      <h2 id="resources">Official resources</h2>
      <ul className="seo-sources">
        <li>
          <a href="https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics" target="_blank" rel="noopener noreferrer">
            Google JavaScript SEO basics
          </a>
        </li>
        <li>
          <a href="https://developers.google.com/search/docs/fundamentals/seo-starter-guide" target="_blank" rel="noopener noreferrer">
            Google SEO starter guide
          </a>
        </li>
        <li>
          <a href="https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap" target="_blank" rel="noopener noreferrer">
            Build and submit a sitemap
          </a>
        </li>
        <li>
          <a href="https://developers.google.com/search/docs/specialty/ecommerce/pagination-and-incremental-page-loading" target="_blank" rel="noopener noreferrer">
            Google guidance on pagination and lazy loading
          </a>
        </li>
        <li>
          <a href="https://developers.google.com/search/docs/crawling-indexing/qualify-outbound-links" target="_blank" rel="noopener noreferrer">
            Qualify your outbound links (affiliate links)
          </a>
        </li>
        <li>
          <a href="https://search.google.com/search-console" target="_blank" rel="noopener noreferrer">
            Google Search Console
          </a>
        </li>
        <li>
          <a href="https://vite.dev/guide/ssr" target="_blank" rel="noopener noreferrer">
            Vite SSR documentation
          </a>
        </li>
        <li>
          <a href="https://web.dev/articles/vitals" target="_blank" rel="noopener noreferrer">
            Core Web Vitals
          </a>
        </li>
      </ul>
    </div>
  )
}
