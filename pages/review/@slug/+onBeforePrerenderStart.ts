import { baseRoutes } from '../../../src/routes'

export function onBeforePrerenderStart() {
  return baseRoutes()
    .filter((route) => route.path.startsWith('/review/'))
    .map((route) => route.path)
}
