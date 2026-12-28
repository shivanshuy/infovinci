import { ContentPage } from '../../src/pages/ContentPage'

/**
 * Privacy policy at `/privacy-policy` rather than `/p/privacy-policy`.
 *
 * The root address is the convention networks and regulators expect. The
 * content lives in `src/content/pages/privacy-policy.ts`.
 */
export default function Page() {
  return <ContentPage slug="privacy-policy" path="/privacy-policy" />
}
