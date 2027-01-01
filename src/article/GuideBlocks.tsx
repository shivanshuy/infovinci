import type { GuideBlock, GuideText } from '../content/types'
import {
  KeywordToOutline,
  MeasureLoop,
  MetricsPanel,
  ResearchLoop,
  SeedFan,
  SerpRead,
} from './seo/KeywordFigures'
import {
  CostPerTask,
  ModelPicker,
  PriceBars,
  ReasoningDial,
} from './ai-models/DeepSeekFigures'
import {
  AffiliateFlow,
  CommissionFunnel,
  TenMinutePlan,
} from './affiliate/AffiliateFigures'
import {
  EchoCascade,
  EchoChain,
  EchoFix,
  EchoMarkdown,
  EchoXpia,
} from './security/EcholeakFigures'

/**
 * Renders the structured blocks a content guide can carry.
 *
 * The guide format started as one paragraph per section, which is enough for a
 * definition but not for a procedure: a numbered walkthrough flattened into a
 * paragraph loses the steps, and a tool comparison loses its columns. These
 * blocks give content files a small, closed vocabulary — paragraph, list,
 * table, sub-heading, note, figure — that maps onto elements the stylesheet
 * already lays out.
 *
 * Text is rendered as plain text, never as HTML. Content files are trusted, but
 * keeping the boundary here means a stray `<` in a keyword or a code sample
 * cannot break the page.
 */

/**
 * Illustrations a content file can reference by name.
 *
 * A registry rather than a component passed through the data file, because a
 * content module is plain data and has to stay loadable without React. Adding a
 * drawing means adding it here and to `KeywordFigures`.
 */
const FIGURES: Record<string, (props: { caption?: string }) => React.ReactElement> = {
  'seed-fan': SeedFan,
  'research-loop': ResearchLoop,
  'metrics-panel': MetricsPanel,
  'serp-read': SerpRead,
  'keyword-to-outline': KeywordToOutline,
  'measure-loop': MeasureLoop,
  'model-picker': ModelPicker,
  'reasoning-dial': ReasoningDial,
  'price-bars': PriceBars,
  'cost-per-task': CostPerTask,
  'ten-minute-plan': TenMinutePlan,
  'affiliate-flow': AffiliateFlow,
  'commission-funnel': CommissionFunnel,
  'echo-chain': EchoChain,
  'echo-xpia': EchoXpia,
  'echo-markdown': EchoMarkdown,
  'echo-cascade': EchoCascade,
  'echo-fix': EchoFix,
}

function InlineText({ text }: { text: GuideText }) {
  if (typeof text === 'string') return text
  return text.map((part, i) =>
    typeof part === 'string' ? (
      part
    ) : (
      <a key={i} className="guide-link" href={part.href} target="_blank" rel="noopener noreferrer">
        {part.text}
      </a>
    ),
  )
}

export function GuideBlocks({ blocks }: { blocks: GuideBlock[] }) {
  return (
    <>
      {blocks.map((block, i) => {
        switch (block.kind) {
          case 'h3':
            return (
              <h3 key={i} className="engage-section-title">
                {block.text}
              </h3>
            )

          case 'p':
            return (
              <p key={i}>
                <InlineText text={block.text} />
              </p>
            )

          case 'figure': {
            const Drawing = FIGURES[block.name]
            if (!Drawing) return null
            return <Drawing key={i} caption={block.caption} />
          }

          case 'photo':
            /*
             * A plain <img> with its box reserved through `aspect-ratio` in the
             * stylesheet, so the article does not reflow when the photograph
             * arrives. `loading="lazy"` because these sit below the fold by
             * construction — a photo in the first screen would be the hero,
             * which this block is not.
             *
             * `narrow` drops the landscape crop for a portrait shot: the crop is
             * what makes a run of photos feel composed, but it would cut the top
             * and bottom off a close-up, and a close-up's whole job is that
             * detail.
             */
            return (
              <figure
                key={i}
                className={`guide-photo${block.narrow ? ' guide-photo--narrow' : ''}${
                  block.screenshot ? ' guide-photo--screenshot' : ''
                }${block.size ? ' guide-photo--sized' : ''}`}
              >
                <img
                  src={block.src}
                  alt={block.alt}
                  loading="lazy"
                  decoding="async"
                  width={block.size?.[0]}
                  height={block.size?.[1]}
                  style={
                    block.size ? { aspectRatio: `${block.size[0]} / ${block.size[1]}` } : undefined
                  }
                />
                {block.caption ? <figcaption>{block.caption}</figcaption> : null}
              </figure>
            )

          case 'list': {
            const List = block.ordered ? 'ol' : 'ul'
            return (
              <List key={i} className="guide-list">
                {block.items.map((item, j) => (
                  <li key={j}>
                    <InlineText text={item} />
                  </li>
                ))}
              </List>
            )
          }

          case 'table':
            return (
              <div key={i} className="aff-table-wrap">
                <table className="aff-table guide-table">
                  <thead>
                    <tr>
                      {block.head.map((cell, j) => (
                        <th key={j} scope="col">
                          {cell}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {block.rows.map((row, j) => (
                      <tr key={j}>
                        {row.map((cell, k) => (
                          /*
                           * `data-label` carries the column heading onto every
                           * cell. Below 720px the comparison-table styles hide
                           * the `<thead>` and stack the cells as cards; without
                           * this attribute the values would appear with no
                           * indication of which column they came from.
                           */
                          <td key={k} data-label={block.head[k]}>
                            {typeof cell === 'string' ? (
                              cell
                            ) : (
                              /*
                               * An absolute URL to someone else's site, so this
                               * is a plain anchor, not `LocaleLink`: prefixing a
                               * locale onto an external domain would break it.
                               * `nofollow` is deliberately absent — these are
                               * ordinary citations of tools the article is
                               * recommending on merit, not paid placements.
                               */
                              <a
                                href={cell.href}
                                target="_blank"
                                rel="noopener noreferrer"
                              >
                                {cell.text}
                              </a>
                            )}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )

          case 'note':
            return (
              <div
                key={i}
                className={`guide-note${block.warn ? ' guide-note--warn' : ''}`}
              >
                <strong>{block.title}</strong>
                <p>{block.text}</p>
              </div>
            )

          default:
            return null
        }
      })}
    </>
  )
}
