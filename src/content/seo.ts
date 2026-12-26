import type { SeoFields } from './types'

/** Fill SEO tags from optional overrides, then from the on-page title and summary. */
export function seoFrom(
  fields: SeoFields,
  fallback: { title: string; description: string },
): { title: string; description: string; image?: string } {
  return {
    title: fields.seoTitle?.trim() || fallback.title,
    description: fields.seoDescription?.trim() || fallback.description,
    image: fields.seoImage,
  }
}

export function readingMinutes(text: string): number {
  const words = text.trim().split(/\s+/).filter(Boolean).length
  return Math.max(1, Math.round(words / 200))
}

export function sectionId(heading: string, index: number): string {
  const slug = heading
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
  return slug || `section-${index + 1}`
}
