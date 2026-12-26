import type { Config } from 'vike/types'
import vikeReact from 'vike-react/config'

export default {
  extends: [vikeReact],
  prerender: true,
  passToClient: ['locale'],
  viewport: null,
  reactStrictMode: true,
  redirects: {
    '/products': '/reviews',
    '/hi/products': '/hi/reviews',
    '/de/products': '/de/reviews',
    '/ja/products': '/ja/reviews',
  },
} satisfies Config
