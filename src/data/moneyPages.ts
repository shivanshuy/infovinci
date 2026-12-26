/**
 * The three example money pages.
 *
 * These are deliberately hand-written rather than generated: three real pages
 * prove the structure, and every future page can copy the shape. Each one shows
 * a different page type that earns in a different way.
 *
 *   1. /best/cheapest-h100-per-hour   — price-led roundup (highest intent)
 *   2. /vs/runpod-vs-vast-ai          — head-to-head comparison (choice intent)
 *   3. /guides/gpu-cloud-cost         — calculator + explainer (link magnet)
 *
 * To add a fourth, copy one of these objects and change the fields. Nothing
 * else in the codebase needs to know about it.
 */

export type MoneyPageKind = 'best' | 'versus' | 'guide'

export type MoneyPage = {
  slug: string
  kind: MoneyPageKind
  /** Route path, leading slash. */
  path: string
  /** <title> and the on-page H1. */
  title: string
  /** Meta description, 150–160 chars. */
  description: string
  /** Short label for cards and breadcrumbs. */
  label: string
  /** The answer, in one sentence. This is what gets read. */
  verdict: string
  /** ISO date the page content was last checked. */
  updated: string
  /** Search terms this page targets — documentation for you, not shown. */
  targets: string[]
}

export const MONEY_PAGES: MoneyPage[] = [
  {
    slug: 'cheapest-h100-per-hour',
    kind: 'best',
    path: '/best/cheapest-h100-per-hour',
    title: 'Cheapest H100 per hour (December 2026)',
    description:
      'H100 GPU cloud prices compared per hour: Vast.ai from $1.94, RunPod $4.39, Lambda $4.89. Verified on-demand rates, updated December 2026.',
    label: 'Cheapest H100 per hour',
    verdict:
      'Vast.ai is cheapest at a $2.67 median per H100 SXM hour, but its price moves hourly. RunPod and Lambda cost more and give you fixed rates.',
    updated: '2026-12-26',
    targets: ['cheapest h100 per hour', 'h100 gpu cloud price', 'h100 rental cost'],
  },
  {
    slug: 'cheapest-h100-pcie-per-hour',
    kind: 'best',
    path: '/best/cheapest-h100-pcie-per-hour',
    title: 'Cheapest H100 PCIe per hour (December 2026)',
    description:
      'H100 PCIe cloud prices compared per hour: Vast.ai $2.53 median, RunPod $2.89, Lambda $3.79. Verified on-demand rates, updated December 2026.',
    label: 'Cheapest H100 PCIe per hour',
    verdict:
      'Vast.ai is cheapest at a $2.53 median per H100 PCIe hour. RunPod is close behind with a fixed Secure Cloud rate.',
    updated: '2026-12-26',
    targets: ['cheapest h100 pcie', 'h100 pcie price per hour'],
  },
  {
    slug: 'cheapest-a100-80gb-sxm-per-hour',
    kind: 'best',
    path: '/best/cheapest-a100-80gb-sxm-per-hour',
    title: 'Cheapest A100 80GB SXM per hour (December 2026)',
    description:
      'A100 80GB SXM cloud prices compared per hour: Vast.ai $0.73 median, RunPod $2.19, Lambda $3.19. Verified on-demand rates, updated December 2026.',
    label: 'Cheapest A100 80GB per hour',
    verdict:
      'Vast.ai is cheapest at a $0.73 median per A100 80GB SXM hour. That gap is large enough that reliability, not price, becomes the deciding question.',
    updated: '2026-12-26',
    targets: ['cheapest a100 80gb', 'a100 sxm price per hour'],
  },
  {
    slug: 'cheapest-a100-80gb-pcie-per-hour',
    kind: 'best',
    path: '/best/cheapest-a100-80gb-pcie-per-hour',
    title: 'Cheapest A100 80GB PCIe per hour (December 2026)',
    description:
      'A100 80GB PCIe cloud prices compared per hour: Vast.ai $0.80 median, RunPod $2.09. Verified on-demand rates, updated December 2026.',
    label: 'Cheapest A100 PCIe per hour',
    verdict:
      'Vast.ai is cheapest at a $0.80 median per A100 80GB PCIe hour. RunPod lists a fixed $2.09 Secure Cloud rate.',
    updated: '2026-12-26',
    targets: ['cheapest a100 pcie', 'a100 80gb pcie price'],
  },
  {
    slug: 'runpod-vs-vast-ai',
    kind: 'versus',
    path: '/vs/runpod-vs-vast-ai',
    title: 'RunPod vs Vast.ai: which GPU cloud is cheaper?',
    description:
      'RunPod vs Vast.ai compared on H100 and A100 price per hour, billing, and reliability. Vast.ai is cheaper; RunPod is more predictable.',
    label: 'RunPod vs Vast.ai',
    verdict:
      'Vast.ai is cheaper on every GPU we compared. Choose RunPod if you need fixed pricing and per-second serverless billing.',
    updated: '2026-12-26',
    targets: ['runpod vs vast', 'runpod vs vast.ai', 'vast ai vs runpod pricing'],
  },
  {
    slug: 'lambda-vs-runpod',
    kind: 'versus',
    path: '/vs/lambda-vs-runpod',
    title: 'Lambda vs RunPod: training box or flexible pods?',
    description:
      'Lambda vs RunPod compared on H100 and A100 price per hour, setup, and billing. RunPod is cheaper per hour; Lambda is the cleaner multi-GPU training box.',
    label: 'Lambda vs RunPod',
    verdict:
      'RunPod is cheaper on the GPUs both publish. Choose Lambda if you want Lambda Stack preinstalled and an 8-GPU training node.',
    updated: '2026-12-26',
    targets: ['lambda vs runpod', 'lambdalabs vs runpod', 'runpod vs lambda labs'],
  },
  {
    slug: 'lambda-vs-vast-ai',
    kind: 'versus',
    path: '/vs/lambda-vs-vast-ai',
    title: 'Lambda vs Vast.ai: fixed cloud or marketplace?',
    description:
      'Lambda vs Vast.ai compared on H100 and A100 price per hour, reliability, and setup. Vast.ai is cheaper; Lambda is the more predictable training environment.',
    label: 'Lambda vs Vast.ai',
    verdict:
      'Vast.ai is cheaper on every shared GPU. Choose Lambda if host variance and marketplace capacity are unacceptable for the run.',
    updated: '2026-12-26',
    targets: ['lambda vs vast.ai', 'vast ai vs lambda labs'],
  },
  {
    slug: 'gpu-cloud-cost',
    kind: 'guide',
    path: '/guides/gpu-cloud-cost',
    title: 'How much does a GPU cost per month?',
    description:
      'Work out your monthly GPU cloud bill from per-hour rates. Calculator plus the hidden costs — storage, egress, and idle time — that most comparisons miss.',
    label: 'GPU cloud cost guide',
    verdict:
      'An H100 at $2.67/hr running 8 hours a day costs about $641 a month. Idle time, storage, and egress usually add 15–30% on top.',
    updated: '2026-12-26',
    targets: ['gpu cloud cost per month', 'h100 monthly cost', 'gpu cost calculator'],
  },
]

export const MONEY_PAGES_BY_PATH = Object.fromEntries(
  MONEY_PAGES.map((p) => [p.path, p]),
) as Record<string, MoneyPage>

export function moneyPagesOfKind(kind: MoneyPageKind): MoneyPage[] {
  return MONEY_PAGES.filter((p) => p.kind === kind)
}
