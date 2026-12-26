import { baseRoutes } from '../../../src/routes'

export function onBeforePrerenderStart() {
  return baseRoutes()
    .filter((route) => route.path.startsWith('/vs/'))
    .map((route) => route.path)
}
