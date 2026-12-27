import { baseRoutes } from '../../../src/routes'

export function onBeforePrerenderStart() {
  const dedicated = new Set([
    '/post/edge-stack',
    '/post/pii-in-agents',
    '/post/a2a',
    '/post/a2ui',
    '/post/seo-for-react-vite-affiliate-sites',
  ])
  return baseRoutes()
    .filter((route) => route.path.startsWith('/post/') && !dedicated.has(route.path))
    .map((route) => route.path)
}
