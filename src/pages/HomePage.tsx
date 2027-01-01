import { useMemo } from 'react'
import { Seo } from '../seo/Seo'
import { websiteJsonLd } from '../seo/jsonLd'
import { LocaleLink } from '../ui/LocaleLink'
import { Card, Grid, Page } from '../ui'
import {
  FooterColumnIcon,
  FooterCornerArt,
  FooterMark,
  FooterPeek,
  HeroScene,
  PlayBenefitIcon,
  guideScene,
  postScene,
  reviewCategoryScene,
} from '../ui/playful'
import { useI18n } from '../i18n/I18nProvider'
import { FooterDivider } from '../ui/FooterDivider'
import { lastReviewed, populatedCategories, reviewsByScore } from '../data/reviews'
import { blogPostsWithIds, guidesWithIds } from '../blog/posts'
import { GUIDE_CATEGORY_BY_SLUG, categoryForGuide } from '../data/guideCategories'

/**
 * Home page.
 *
 * Infovinci first: we review products and write guides. Then the reviews,
 * then the guides.
 */

export function HomePage() {
  const { t } = useI18n()

  return (
    <Page>
      <Seo
        title={t('home.title')}
        description={t('home.heroLead')}
        path="/"
        jsonLd={websiteJsonLd()}
      />

      <div className="play-home">
        <Hero />
        <Benefits />
        <FeaturedReviews />
        <FeaturedGuides />
        <FeaturedBlog />
      </div>
    </Page>
  )
}

function Hero() {
  const { t } = useI18n()

  return (
    <section className="play-hero" aria-labelledby="home-verdict">
      <figure className="play-hero__art" aria-label={t('home.heroPhotoAlt')}>
        <HeroScene className="play-art play-art--hero" />
      </figure>
      <div className="play-hero__copy">
        <p className="play-hero__eyebrow">{t('home.kicker')}</p>
        <h1 className="play-hero__title" id="home-verdict">
          {t('home.heroTitle')}
        </h1>
        <p className="play-hero__lead">{t('home.heroLead')}</p>
        <div className="play-hero__actions">
          <LocaleLink className="aff-cta" to="/reviews">
            {t('home.ctaReviews')}
          </LocaleLink>
          <LocaleLink className="aff-cta aff-cta--ghost" to="/posts">
            {t('home.ctaGuides')}
          </LocaleLink>
        </div>
      </div>
    </section>
  )
}

function Benefits() {
  const { t } = useI18n()
  const items = [
    { id: 'dated', title: t('home.benefit.dated'), body: t('home.benefit.datedBody') },
    { id: 'tested', title: t('home.benefit.tested'), body: t('home.benefit.testedBody') },
    { id: 'catch', title: t('home.benefit.catch'), body: t('home.benefit.catchBody') },
    { id: 'score', title: t('home.benefit.score'), body: t('home.benefit.scoreBody') },
  ] as const

  return (
    <section className="play-benefits" aria-labelledby="home-benefits">
      <h2 className="play-section-title" id="home-benefits">
        {t('home.benefitsTitle')}
      </h2>
      <ul className="play-benefits__list">
        {items.map((item) => (
          <li key={item.id} className="play-benefit">
            <span className={`play-benefit__icon play-benefit__icon--${item.id}`} aria-hidden>
              <PlayBenefitIcon id={item.id} />
            </span>
            <h3>{item.title}</h3>
            <p>{item.body}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}

function FeaturedReviews() {
  const { t } = useI18n()
  const reviews = useMemo(() => reviewsByScore(), [])

  return (
    <section className="play-reviews" aria-labelledby="home-reviews">
      <h2 className="play-section-title" id="home-reviews">
        {t('home.featuredReviews')}
      </h2>
      <p className="play-section-lead">{t('home.reviewsLead')}</p>
      <Grid min="16rem">
        {reviews.map((review) => (
          <Card key={review.slug} as="section" accent={false} className="play-review">
            <div className={`play-review__art play-review__art--${review.category}`}>
              {(() => {
                const Scene = reviewCategoryScene(review.category)
                return <Scene className="play-art play-art--review" />
              })()}
            </div>
            <p className="play-review__nick">{review.nickname}</p>
            <h3 className="aff-card__title">
              <LocaleLink to={`/review/${review.slug}`}>
                {review.headline ?? review.subject}
              </LocaleLink>
            </h3>
            <p className="play-review__score">
              {review.score.toFixed(1)}
              <em>/5</em>
            </p>
            <p className="aff-card__verdict">{review.summary}</p>
            <LocaleLink
              to={`/review/${review.slug}`}
              className="aff-cta aff-cta--ghost"
            >
              {t('review.readFull')}
            </LocaleLink>
          </Card>
        ))}
      </Grid>
      <div className="play-section-more">
        <LocaleLink className="aff-cta aff-cta--ghost" to="/reviews">
          {t('home.allReviews')}
        </LocaleLink>
      </div>
    </section>
  )
}

function FeaturedGuides() {
  const { t } = useI18n()
  const posts = useMemo(() => guidesWithIds().slice(0, 6), [])

  return (
    <section className="play-guides" aria-labelledby="home-guides">
      <h2 className="play-section-title" id="home-guides">
        {t('home.featuredGuides')}
      </h2>
      <p className="play-section-lead">{t('home.guidesLead')}</p>
      <Grid min="15rem">
        {posts.map((post) => {
          const catId = GUIDE_CATEGORY_BY_SLUG[post.slug]
          const Scene = guideScene(catId)
          const cat = categoryForGuide(post.slug)
          return (
            <Card key={post.slug} as="section" accent={false} className="play-guide">
              <div className={`play-guide__art play-guide__art--${catId ?? 'guide'}`}>
                <Scene className="play-art play-art--guide" />
              </div>
              <span className="aff-card__kind">{cat?.label ?? post.category}</span>
              <h3 className="aff-card__title">
                <LocaleLink to={`/post/${post.slug}`}>{post.title}</LocaleLink>
              </h3>
              <p className="aff-card__verdict">{post.summary}</p>
              <LocaleLink to={`/post/${post.slug}`} className="aff-cta aff-cta--ghost">
                {t('guides.readFull')}
              </LocaleLink>
            </Card>
          )
        })}
      </Grid>
      <div className="play-section-more">
        <LocaleLink className="aff-cta aff-cta--ghost" to="/posts">
          {t('home.allGuides')}
        </LocaleLink>
      </div>
    </section>
  )
}

function FeaturedBlog() {
  const { t } = useI18n()
  const posts = useMemo(() => blogPostsWithIds().slice(0, 6), [])

  return (
    <section className="play-blog" aria-labelledby="home-blog">
      <h2 className="play-section-title" id="home-blog">
        {t('home.featuredBlog')}
      </h2>
      <p className="play-section-lead">{t('home.blogLead')}</p>
      <Grid min="15rem">
        {posts.map((post) => {
          const catId = GUIDE_CATEGORY_BY_SLUG[post.slug]
          const Scene = postScene(post.slug, catId)
          const cat = categoryForGuide(post.slug)
          return (
            <Card key={post.slug} as="section" accent={false} className="play-guide">
              <div className={`play-guide__art play-guide__art--${catId ?? 'guide'}`}>
                <Scene className="play-art play-art--guide" />
              </div>
              <span className="aff-card__kind">{cat?.label ?? post.category}</span>
              <h3 className="aff-card__title">
                <LocaleLink to={`/post/${post.slug}`}>{post.title}</LocaleLink>
              </h3>
              <p className="aff-card__verdict">{post.summary}</p>
              <LocaleLink to={`/post/${post.slug}`} className="aff-cta aff-cta--ghost">
                {t('blog.readFull')}
              </LocaleLink>
            </Card>
          )
        })}
      </Grid>
      <div className="play-section-more">
        <LocaleLink className="aff-cta aff-cta--ghost" to="/blog">
          {t('home.allBlog')}
        </LocaleLink>
      </div>
    </section>
  )
}

export function SiteFooter() {
  const { t } = useI18n()
  return (
    <footer className="landing-footer">
      <div className="landing-footer__inner">
        {/*
          One row: the brand block on the left, the three link columns beside it.
          The brand used to sit above the columns, which cost a full extra block
          of height — 243px on a desktop — for a logo, one sentence, and an
          address. Sharing the row halves the footer without shrinking the type
          or dropping anything.

          The sign-off drawing stays a separate row at the bottom, cut by the
          footer's own edge.
        */}
        <div className="landing-footer__main">
          <div className="landing-footer__brand">
            <LocaleLink className="landing-footer__logo" to="/" aria-label="Infovinci home">
              <FooterMark className="landing-footer__mark" />
              <span>Infovinci</span>
            </LocaleLink>
            <p className="landing-footer__tagline">{t('footer.blurb')}</p>
            <a className="landing-footer__email" href="mailto:shiv.orian@gmail.com">
              shiv.orian@gmail.com
            </a>
          </div>

          {/*
            The corner drawing fills the gap above the link columns on a wide
            screen. Hidden below 860px, where the columns take the full width
            and there is no gap left to fill.
          */}
          <div className="landing-footer__corner" aria-hidden>
            <FooterCornerArt className="play-art play-art--footer-corner" />
          </div>

          <div className="landing-footer__cols">
            <div className="landing-footer__col">
              <nav aria-label={t('footer.reviews')}>
                <p className="landing-footer__col-title">
                  <FooterColumnIcon id="reviews" />
                  {t('footer.reviews')}
                </p>
                <ul className="landing-footer__links">
                  <li>
                    <LocaleLink to="/reviews">{t('review.allReviews')}</LocaleLink>
                  </li>
                  {populatedCategories().map((category) => (
                    <li key={category.id}>
                      <LocaleLink to={`/reviews/${category.id}`}>{category.label}</LocaleLink>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>

            <div className="landing-footer__col">
              <nav aria-label={t('footer.learn')}>
                <p className="landing-footer__col-title">
                  <FooterColumnIcon id="guides" />
                  {t('footer.learn')}
                </p>
                <ul className="landing-footer__links">
                  <li>
                    <LocaleLink to="/posts">{t('nav.learn')}</LocaleLink>
                  </li>
                  <li>
                    <LocaleLink to="/blog">{t('nav.blog')}</LocaleLink>
                  </li>
                  <li>
                    <LocaleLink to="/p/how-we-review">{t('about.method')}</LocaleLink>
                  </li>
                </ul>
              </nav>
            </div>

            <div className="landing-footer__col">
              <nav aria-label={t('footer.about')}>
                <p className="landing-footer__col-title">
                  <FooterColumnIcon id="about" />
                  {t('footer.about')}
                </p>
                <ul className="landing-footer__links">
                  <li>
                    <LocaleLink to="/about">{t('nav.about')}</LocaleLink>
                  </li>
                  {/*
                    The three compliance pages are always listed. Affiliate
                    networks check the footer for them, and a link that appears
                    only after a program is joined is a link they never see.
                  */}
                  <li>
                    <LocaleLink to="/contact">{t('footer.contact')}</LocaleLink>
                  </li>
                  <li>
                    <LocaleLink to="/disclosure">{t('disclosure.title')}</LocaleLink>
                  </li>
                  <li>
                    <LocaleLink to="/privacy-policy">{t('footer.privacy')}</LocaleLink>
                  </li>
                </ul>
              </nav>
            </div>
          </div>
        </div>

        {/*
          The divider is a row of small drawings threaded on a hairline, not a
          plain rule. It sits exactly where the border-bottom used to, so the
          footer's height and rhythm are unchanged.
        */}
        <FooterDivider />

        <div className="landing-footer__copy">
          <span>© {new Date().getFullYear()} Infovinci</span>
          <span className="landing-footer__copy-note">
            {t('footer.updated', { date: lastReviewed() })}
          </span>
        </div>
      </div>

      {/*
        The sign-off drawing sits centred on the footer's bottom edge. It is
        wider than it is tall and the footer's `overflow: hidden` cuts its base,
        which is what produces the "rising over the edge" effect.
      */}
      <div className="landing-footer__peek" aria-hidden>
        <FooterPeek className="play-art play-art--footer" />
      </div>
    </footer>
  )
}
