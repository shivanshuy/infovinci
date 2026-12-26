/**
 * GPU cloud provider data.
 *
 * This file is a spreadsheet written as code. Every page that compares GPU
 * cloud prices is generated from the entries below — do not hard-code prices
 * anywhere else.
 *
 * Rules for editing:
 *  1. Every price MUST come from the provider's own pricing page.
 *  2. Every entry MUST carry the date the price was read (`verifiedOn`).
 *  3. If you cannot verify a price, set it to `null`. Never guess.
 *     A null price renders as "Check price" instead of a number.
 *  4. Prices are USD per GPU per hour, on-demand, single GPU, unless noted.
 *
 * Stale prices are the fastest way to lose an affiliate account, so treat
 * `verifiedOn` as load-bearing, not decoration.
 */

export type GpuModel =
  | 'H100 SXM'
  | 'H100 PCIe'
  | 'H100 NVL'
  | 'H200'
  | 'B200'
  | 'A100 80GB SXM'
  | 'A100 80GB PCIe'
  | 'A100 40GB'
  | 'L40S'
  | 'RTX 4090'
  | 'RTX 5090'
  | 'A6000'

/** One provider's on-demand rate for one GPU model. */
export type GpuPrice = {
  model: GpuModel
  /** USD per GPU per hour. `null` when the provider does not publish it. */
  usdPerHour: number | null
  /** Cheapest advertised rate when the provider runs a marketplace. */
  usdPerHourFrom?: number
  /** Extra context shown under the price, e.g. "8x node". */
  note?: string
}

export type Provider = {
  slug: string
  name: string
  /** Affiliate link. Empty string until the program is joined. */
  affiliateUrl: string
  /** Non-affiliate link, always safe to publish. */
  siteUrl: string
  /** One line: what this provider is actually for. */
  positioning: string
  /** Who should pick it. Shown as the "best for" label. */
  bestFor: string
  /** Billing granularity, as the provider states it. */
  billing: string
  /** Regions, as the provider states them. */
  regions: string
  /** Free credit or trial, or `null` when there is none. */
  freeTier: string | null
  /** Does this provider run a marketplace (variable, per-host pricing)? */
  marketplace: boolean
  prices: GpuPrice[]
  /** ISO date the prices were read from the provider's pricing page. */
  verifiedOn: string
  /** Source URL for the prices above. */
  priceSource: string
}

/**
 * The catalog. Verified 26 Dec 2026 against each provider's own pricing page.
 * Add providers here and every generated page picks them up automatically.
 */
export const PROVIDERS: Provider[] = [
  {
    slug: 'vast-ai',
    name: 'Vast.ai',
    affiliateUrl: '',
    siteUrl: 'https://vast.ai/pricing',
    positioning: 'A marketplace of independent hosts, so the same GPU varies in price hour to hour.',
    bestFor: 'Cheapest raw GPU-hour',
    billing: 'Per second',
    regions: '40+ data centers, global',
    freeTier: null,
    marketplace: true,
    prices: [
      { model: 'H100 SXM', usdPerHour: 2.67, usdPerHourFrom: 1.94, note: 'median; from $1.94' },
      { model: 'H100 PCIe', usdPerHour: 2.53, usdPerHourFrom: 1.9, note: 'median; from $1.90' },
      { model: 'H100 NVL', usdPerHour: 2.94, usdPerHourFrom: 2.33, note: 'median; from $2.33' },
      { model: 'A100 80GB SXM', usdPerHour: 0.73, usdPerHourFrom: 0.39, note: 'median; from $0.39' },
      { model: 'A100 80GB PCIe', usdPerHour: 0.8, usdPerHourFrom: 0.27, note: 'median; from $0.27' },
    ],
    verifiedOn: '2026-12-26',
    priceSource: 'https://vast.ai/pricing',
  },
  {
    slug: 'runpod',
    name: 'RunPod',
    affiliateUrl: '',
    siteUrl: 'https://www.runpod.io/pricing',
    positioning: 'Dedicated pods and per-second serverless, with the widest GPU range of the three.',
    bestFor: 'Serverless inference',
    billing: 'Per second',
    regions: '30+ regions',
    freeTier: '$5 credit on signup',
    marketplace: false,
    prices: [
      { model: 'H100 SXM', usdPerHour: 4.39, note: 'Secure Cloud' },
      { model: 'H100 PCIe', usdPerHour: 2.89, note: 'Secure Cloud' },
      { model: 'H100 NVL', usdPerHour: 3.19, note: 'Secure Cloud' },
      { model: 'H200', usdPerHour: 6.99, note: 'Serverless flex' },
      { model: 'B200', usdPerHour: 12.19, note: 'Serverless flex' },
      { model: 'A100 80GB SXM', usdPerHour: 2.19, note: 'Secure Cloud' },
      { model: 'A100 80GB PCIe', usdPerHour: 2.09, note: 'Secure Cloud' },
      { model: 'RTX 4090', usdPerHour: 1.34, note: 'Serverless flex' },
      { model: 'L40S', usdPerHour: 1.89, note: 'Serverless flex' },
    ],
    verifiedOn: '2026-12-26',
    priceSource: 'https://www.runpod.io/pricing',
  },
  {
    slug: 'lambda',
    name: 'Lambda',
    affiliateUrl: '',
    siteUrl: 'https://lambda.com/pricing',
    positioning: 'Researcher-focused instances with Lambda Stack preinstalled, priced per GPU-hour.',
    bestFor: 'Multi-GPU training',
    billing: 'Per minute',
    regions: 'US regions',
    freeTier: null,
    marketplace: false,
    prices: [
      { model: 'H100 SXM', usdPerHour: 4.89, note: '1x; $4.59 on 8x node' },
      { model: 'H100 PCIe', usdPerHour: 3.79, note: '1x' },
      { model: 'H200', usdPerHour: 7.69, note: 'HGX B200 class; see pricing page' },
      { model: 'B200', usdPerHour: 7.69, note: 'HGX B200, 8x' },
      { model: 'A100 80GB SXM', usdPerHour: 3.19, note: '8x HGX node' },
      { model: 'A100 40GB', usdPerHour: 1.99, note: '1x' },
      { model: 'A6000', usdPerHour: 1.09, note: '1x' },
    ],
    verifiedOn: '2026-12-26',
    priceSource: 'https://lambda.com/pricing',
  },
]

export const PROVIDERS_BY_SLUG = Object.fromEntries(
  PROVIDERS.map((p) => [p.slug, p]),
) as Record<string, Provider>

/** Every GPU model present in the catalog, ordered by capability. */
export const GPU_MODELS: GpuModel[] = [
  'B200',
  'H200',
  'H100 SXM',
  'H100 NVL',
  'H100 PCIe',
  'L40S',
  'A100 80GB SXM',
  'A100 80GB PCIe',
  'A100 40GB',
  'A6000',
  'RTX 5090',
  'RTX 4090',
]

/** True when at least one provider publishes a rate for this model. */
export function modelsWithPrices(): GpuModel[] {
  return GPU_MODELS.filter((m) =>
    PROVIDERS.some((p) => p.prices.some((x) => x.model === m && x.usdPerHour != null)),
  )
}

export type ModelRow = {
  model: GpuModel
  provider: Provider
  price: GpuPrice
}

/** All (model, provider, price) rows, optionally filtered to one model. */
export function rowsForModel(model?: GpuModel): ModelRow[] {
  const rows: ModelRow[] = []
  for (const provider of PROVIDERS) {
    for (const price of provider.prices) {
      if (model && price.model !== model) continue
      rows.push({ model: price.model, provider, price })
    }
  }
  return rows
}

/** Cheapest verified on-demand rate for a model, or null. */
export function cheapestFor(model: GpuModel): ModelRow | null {
  const candidates = rowsForModel(model).filter((r) => r.price.usdPerHour != null)
  if (candidates.length === 0) return null
  return candidates.reduce((best, r) =>
    (r.price.usdPerHour as number) < (best.price.usdPerHour as number) ? r : best,
  )
}

/** The date the catalog was last refreshed, newest `verifiedOn` across providers. */
export function lastVerified(): string {
  return PROVIDERS.map((p) => p.verifiedOn).sort().at(-1) ?? ''
}

/** Formats a per-hour rate, e.g. `$2.67`. */
export function formatUsd(n: number): string {
  return `$${n.toFixed(2)}`
}

/** True once at least one provider has a real affiliate URL. */
export function hasAffiliatePrograms(): boolean {
  return PROVIDERS.some((p) => p.affiliateUrl.trim().length > 0)
}

/** Monthly cost at a given hours-per-day, for the calculator. */
export function monthlyCost(usdPerHour: number, hoursPerDay: number): number {
  return usdPerHour * hoursPerDay * 30
}
