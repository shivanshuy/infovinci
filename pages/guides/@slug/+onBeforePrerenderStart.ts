import { baseRoutes } from '../../../src/routes'

export function onBeforePrerenderStart() {
  return baseRoutes()
    .filter((route) => route.path.startsWith('/guides/'))
    .map((route) => route.path)
}
