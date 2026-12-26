import { baseRoutes } from '../../../src/routes'

export function onBeforePrerenderStart() {
  return baseRoutes()
    .filter((route) => route.path.startsWith('/best/'))
    .map((route) => route.path)
}
