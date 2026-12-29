/**
 * Guide categories.
 *
 * The 28 bundled guides were tagged `Guide` or `Article` — file types, not
 * categories. Nobody searches for "Article". These are the five topics the
 * content actually covers, which is also how a reader would browse.
 *
 * Adding a category is one entry here plus a `categories` field on the guide in
 * `article/registry.ts`. Hub pages and filters generate themselves.
 */

export type GuideCategoryId =
  | 'training'
  | 'inference'
  | 'agents'
  | 'infrastructure'
  | 'foundations'
  | 'publishing'

export type GuideCategory = {
  id: GuideCategoryId
  /** Short label for nav, chips and breadcrumbs. */
  label: string
  /** One line describing what belongs here. */
  blurb: string
  /** Order in listings — broad topics last. */
  order: number
}

export const GUIDE_CATEGORIES: GuideCategory[] = [
  {
    id: 'training',
    label: 'Training & fine-tuning',
    blurb: 'Training runs, PEFT, LoRA, datasets, and instruction tuning.',
    order: 1,
  },
  {
    id: 'inference',
    label: 'Inference & serving',
    blurb: 'Running models: quantisation, local serving, prompting, tool calls.',
    order: 2,
  },
  {
    id: 'agents',
    label: 'Agents',
    blurb: 'Tool use, multi-agent protocols, and the safety of what they touch.',
    order: 3,
  },
  {
    id: 'infrastructure',
    label: 'Infrastructure',
    blurb: 'The servers, search engines, and network layers underneath.',
    order: 4,
  },
  {
    id: 'foundations',
    label: 'Foundations',
    blurb: 'Transformers, CUDA, and the theory that the rest builds on.',
    order: 5,
  },
  {
    id: 'publishing',
    label: 'Publishing',
    blurb: 'Growing and monetising a content website.',
    order: 6,
  },
]

export const GUIDE_CATEGORIES_BY_ID = Object.fromEntries(
  GUIDE_CATEGORIES.map((c) => [c.id, c]),
) as Record<GuideCategoryId, GuideCategory>

/**
 * Guide slug → category.
 *
 * Kept beside the category definitions rather than in the article registry so
 * the taxonomy can be changed in one file without touching 28 content imports.
 */
export const GUIDE_CATEGORY_BY_SLUG: Record<string, GuideCategoryId> = {
  // Infrastructure
  'seo-for-react-vite-affiliate-sites': 'infrastructure',

  // Training & fine-tuning
  'llm-training': 'training',
  'instruct-tuning': 'training',
  peft: 'training',
  'peft-unsloth': 'training',
  'install-unsloth': 'training',
  'tune-phi3.5-mini': 'training',
  'data-sets': 'training',
  'instruction-datasets': 'training',

  // Inference & serving
  'install-llamacpp': 'inference',
  gguf: 'inference',
  prompt: 'inference',
  'function-call': 'inference',

  // Agents
  'ai-agent': 'agents',
  a2a: 'agents',
  a2ui: 'agents',
  'pii-in-agents': 'agents',
  mcp: 'agents',

  // Infrastructure
  'edge-stack': 'infrastructure',
  'web-server': 'infrastructure',
  elastic: 'infrastructure',
  cap: 'infrastructure',

  // Foundations
  transformers: 'foundations',
  'neural-nets': 'foundations',
  cuda: 'foundations',
  'dev-python': 'foundations',
  'dev-langchain': 'foundations',
  'keyword-research-free-tools': 'foundations',
}

export function categoryForGuide(slug: string): GuideCategory | null {
  const id = GUIDE_CATEGORY_BY_SLUG[slug]
  return id ? GUIDE_CATEGORIES_BY_ID[id] : null
}

/** Content guides carry their category on the file, so the map above stays optional. */
export function rememberGuideCategory(slug: string, id: GuideCategoryId) {
  GUIDE_CATEGORY_BY_SLUG[slug] = id
}

/** Guides in a category, in the order given by the caller's slug list. */
export function guidesInCategory(slugs: string[], id: GuideCategoryId): string[] {
  return slugs.filter((s) => GUIDE_CATEGORY_BY_SLUG[s] === id)
}
