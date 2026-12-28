import { ContentPage } from '../../src/pages/ContentPage'

/**
 * Contact at `/contact` rather than `/p/contact`.
 *
 * Affiliate networks and readers both look for compliance pages at the root.
 * The content itself lives in `src/content/pages/contact.ts`; this route only
 * fixes the URL and tells the template which canonical to emit.
 */
export default function Page() {
  return <ContentPage slug="contact" path="/contact" />
}
