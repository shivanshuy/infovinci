import type { AnchorHTMLAttributes, ReactNode } from 'react'
import { usePageContext } from 'vike-react/usePageContext'
import { navigate } from 'vike/client/router'

/**
 * Small routing surface used by the existing pages.
 *
 * Vike owns the URL. These helpers read the same page context on the server and
 * in the browser, so a prerendered page hydrates with the route params and query
 * string that produced its HTML.
 */

/** Pathname as the visitor sees it, including a locale prefix such as `/de`. */
export function usePathname(): string {
  const pageContext = usePageContext()
  const original = pageContext.urlOriginal
  const path = original.startsWith('http')
    ? new URL(original).pathname
    : original.split('?')[0]?.split('#')[0]
  return path && path.length > 0 ? path : '/'
}

export function useLocation(): { pathname: string; search: string; hash: string } {
  const pageContext = usePageContext()
  return {
    pathname: usePathname(),
    search: pageContext.urlParsed.searchOriginal ?? '',
    hash: pageContext.urlParsed.hashOriginal ?? '',
  }
}

export function useParams(): Record<string, string | undefined> {
  return usePageContext().routeParams
}

type SetSearchParams = (
  next: URLSearchParams,
  options?: { replace?: boolean },
) => void

export function useSearchParams(): [URLSearchParams, SetSearchParams] {
  const pathname = usePathname()
  const { search } = useLocation()
  const params = new URLSearchParams(search.startsWith('?') ? search.slice(1) : search)

  const setParams: SetSearchParams = (next, options) => {
    const query = next.toString()
    const url = query ? `${pathname}?${query}` : pathname
    void navigate(url, {
      overwriteLastHistoryEntry: options?.replace === true,
      keepScrollPosition: true,
    })
  }

  return [params, setParams]
}

export function useNavigate(): (
  to: string | { pathname: string; search?: string },
  options?: { replace?: boolean },
) => void {
  return (to, options) => {
    const url =
      typeof to === 'string'
        ? to
        : `${to.pathname}${to.search ? (to.search.startsWith('?') ? to.search : `?${to.search}`) : ''}`
    void navigate(url, { overwriteLastHistoryEntry: options?.replace === true })
  }
}

export type LinkProps = {
  to: string | { pathname?: string; search?: string }
  children?: ReactNode
} & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'>

/** In-app link. Vike's client router intercepts the click. */
export function Link({ to, children, ...rest }: LinkProps) {
  const href =
    typeof to === 'string'
      ? to
      : `${to.pathname ?? ''}${to.search ? (to.search.startsWith('?') ? to.search : `?${to.search}`) : ''}`
  return (
    <a href={href} {...rest}>
      {children}
    </a>
  )
}
