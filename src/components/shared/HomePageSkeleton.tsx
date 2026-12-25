import { HomeMarquee } from "../home/HomeMarquee";
import { HeroBannerSkeleton } from "./HeroBannerSkeleton";

const CATEGORY_COUNT = 9;
const PRODUCT_COUNT = 8;
const FEATURED_TAB_COUNT = 5;
const REVIEW_COUNT = 3;

function SkeletonSectionHeader({
  featured = false,
  action = true,
}: {
  featured?: boolean;
  action?: boolean;
}) {
  return (
    <header className="vt-head vt-head--split vt-skel__head">
      <div>
        <p className="vt-eyebrow vt-skel__eyebrow">
          <span className="vt-skel__mark vt-skel__shine" />
          <span
            className={`vt-skel__shine ${featured ? "vt-skel__eyebrow--featured" : ""}`}
          />
        </p>
        <span
          className={`vt-title vt-skel__title${featured ? " vt-skel__title--featured" : ""}`}
        />
      </div>
      <div className="vt-head__aside vt-skel__aside">
        <span className="vt-head__copy vt-skel__copy">
          <span className="vt-skel__shine" />
          <span className="vt-skel__shine" />
          {featured ? <span className="vt-skel__shine vt-skel__copy-third" /> : null}
        </span>
        {action ? (
          <span className="vt-link vt-skel__action">
            <span className="vt-skel__shine" />
          </span>
        ) : null}
      </div>
    </header>
  );
}

function SkeletonProductCard({ roomyRail = false }: { roomyRail?: boolean }) {
  return (
    <article
      className={`product-card vt-skel__product-card${roomyRail ? " vt-skel__product-card--roomy-rail" : ""}`}
    >
      <div className="image-container">
        <span className="vt-skel__product-media vt-skel__shine" />
      </div>
      <div className="content">
        <span className="category vt-skel__product-category">
          <span className="vt-skel__shine" />
        </span>
        <span className="product-name vt-skel__product-name">
          <span className="vt-skel__shine" />
          <span className="vt-skel__shine" />
        </span>
        <span className="rating vt-skel__rating">
          {Array.from({ length: 5 }, (_, index) => (
            <span key={index} className="vt-skel__rating-star vt-skel__shine" />
          ))}
        </span>
        <span className="price-section vt-skel__price-section">
          <span className="prices">
            <span className="current-price vt-skel__current-price">
              <span className="vt-skel__shine" />
            </span>
            <span className="original-price vt-skel__original-price">
              <span className="vt-skel__shine" />
            </span>
          </span>
          <span className="stock-status vt-skel__stock">
            <span className="vt-skel__shine" />
          </span>
        </span>
      </div>
    </article>
  );
}

function SkeletonRailControls() {
  return (
    <div className="home-section-slider__controls">
      <span className="home-section-slider__arrow vt-skel__rail-arrow vt-skel__shine" />
      <span className="home-section-slider__arrow vt-skel__rail-arrow vt-skel__shine" />
    </div>
  );
}

function SkeletonReviewCard({
  featured = false,
  short = false,
}: {
  featured?: boolean;
  short?: boolean;
}) {
  return (
    <figure
      className={`vt-review${featured ? " vt-review--featured" : ""}${short ? " vt-skel__review--short" : ""}`}
    >
      {featured ? <span className="vt-review__mark vt-skel__review-mark">“</span> : null}
      <span className="vt-stars">
        {Array.from({ length: 5 }, (_, index) => (
          <span key={index} className="vt-skel__review-star vt-skel__shine" />
        ))}
      </span>
      <blockquote className="vt-review__quote">
        <p className="vt-skel__review-copy">
          <span className="vt-skel__shine" />
          <span className="vt-skel__shine" />
          {featured ? <span className="vt-skel__shine" /> : null}
          {!featured ? (
            <span
              className={`vt-skel__shine vt-skel__review-copy-extra${short ? " vt-skel__review-copy-extra--short" : ""}`}
            />
          ) : (
            <span className="vt-skel__shine vt-skel__review-copy-extra" />
          )}
        </p>
      </blockquote>
      <figcaption className="vt-review__meta">
        <span className="vt-review__avatar vt-skel__review-avatar vt-skel__shine" />
        <span className="vt-review__who">
          <strong className="vt-skel__shine" />
          <span className="vt-skel__shine" />
        </span>
      </figcaption>
    </figure>
  );
}

function SkeletonJournalCard() {
  return (
    <li className="vt-article">
      <div className="vt-article__link">
        <span className="vt-article__media">
          <span className="vt-skel__journal-media vt-skel__shine" />
        </span>
        <span className="vt-article__meta vt-skel__journal-meta">
          <span className="vt-skel__shine" />
          <span className="vt-skel__shine" />
        </span>
        <span className="vt-article__title vt-skel__journal-title">
          <span className="vt-skel__shine" />
          <span className="vt-skel__shine" />
        </span>
        <span className="vt-article__read">
          <span className="vt-article__read-label vt-skel__journal-read vt-skel__shine" />
        </span>
      </div>
    </li>
  );
}

export function HomePageSkeleton() {
  return (
    <div className="vt-home vt-skel" aria-busy="true">
      <span className="vt-skel__sr" role="status">
        Loading homepage
      </span>

      <div aria-hidden="true">
        <HeroBannerSkeleton />

        <section className="vt-home-categories">
          <div className="container">
            <SkeletonSectionHeader />
            <div className="home-section-slider vt-category-slider">
              <div className="home-section-slider__track">
                {Array.from({ length: CATEGORY_COUNT }, (_, index) => (
                  <div className="home-section-slider__slide" key={index}>
                    <div className="vt-category">
                      <span className="vt-category__arch vt-skel__category-arch vt-skel__shine" />
                      <span className="vt-category__footer">
                        <span className="vt-category__name vt-skel__category-name">
                          <span className="vt-skel__shine" />
                          {index > 0 ? <span className="vt-skel__shine" /> : null}
                        </span>
                        <span className="vt-category__arrow vt-skel__category-arrow vt-skel__shine" />
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="vt-category-products">
          <div className="container">
            <div className="home-section-slider vt-rail vt-category-products__slider">
              <SkeletonRailControls />
              <div className="home-section-slider__track">
                {Array.from({ length: PRODUCT_COUNT }, (_, index) => (
                  <div className="home-section-slider__slide" key={index}>
                    <SkeletonProductCard roomyRail={index === PRODUCT_COUNT - 1} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <HomeMarquee />

        <section className="vt-section vt-featured-section">
          <div className="container">
            <SkeletonSectionHeader featured />
            <div className="vt-tabs">
              {Array.from({ length: FEATURED_TAB_COUNT }, (_, index) => (
                <span
                  key={index}
                  className="vt-tabs__tab vt-skel__tab vt-skel__shine"
                />
              ))}
            </div>
            <div className="vt-grid">
              {Array.from({ length: PRODUCT_COUNT }, (_, index) => (
                <SkeletonProductCard key={index} />
              ))}
            </div>
          </div>
        </section>

        <section className="vt-section vt-promos" aria-label="Promotions">
          <div className="container vt-promos__grid">
            <div className="vt-deal vt-skel__deal">
              <span className="vt-deal__icon vt-skel__deal-icon vt-skel__shine" />
              <span className="vt-deal__kicker vt-skel__deal-kicker vt-skel__shine" />
              <span className="vt-deal__figure">
                <span className="vt-skel__deal-figure vt-skel__shine" />
              </span>
              <span className="vt-deal__copy vt-skel__deal-copy">
                <span className="vt-skel__shine" />
                <span className="vt-skel__shine" />
                <span className="vt-skel__shine" />
                <span className="vt-skel__shine vt-skel__deal-copy-extra" />
              </span>
              <span className="vt-deal__cta vt-skel__deal-cta">
                <span className="vt-skel__shine" />
              </span>
            </div>
            {Array.from({ length: 2 }, (_, index) => (
              <div className="vt-promo vt-skel__promo" key={index}>
                <span className="vt-promo__media">
                  <span className="vt-skel__shine" />
                </span>
                <span className="vt-promo__body">
                  <span className="vt-promo__text">
                    <span className="vt-promo__name vt-skel__shine" />
                    <span className="vt-promo__copy">
                      <span className="vt-skel__shine" />
                      <span className="vt-skel__shine" />
                    </span>
                  </span>
                  <span className="vt-promo__arrow vt-skel__promo-arrow vt-skel__shine" />
                </span>
              </div>
            ))}
          </div>
        </section>

        <section className="vt-section">
          <div className="container vt-bestsellers__layout">
            <div className="vt-bestsellers__lead vt-skel__bestsellers-lead">
              <p className="vt-eyebrow vt-eyebrow--on-dark vt-skel__eyebrow">
                <span className="vt-skel__mark vt-skel__shine" />
                <span className="vt-skel__shine vt-skel__eyebrow--featured" />
              </p>
              <span className="vt-title vt-skel__title vt-skel__bestsellers-title" />
              <span className="vt-bestsellers__copy vt-skel__bestsellers-copy">
                <span className="vt-skel__shine" />
                <span className="vt-skel__shine" />
                <span className="vt-skel__shine vt-skel__bestsellers-copy-extra" />
                <span className="vt-skel__shine vt-skel__bestsellers-copy-extra" />
              </span>
              <ul className="vt-bestsellers__tags" aria-hidden="true">
                {Array.from({ length: 4 }, (_, index) => (
                  <li className="vt-skel__tag vt-skel__shine" key={index} />
                ))}
              </ul>
              <span className="vt-button vt-button--gold vt-skel__bestsellers-button">
                <span className="vt-skel__shine" />
              </span>
            </div>
            <div className="vt-bestsellers__rail">
              <div className="home-section-slider vt-rail">
                <SkeletonRailControls />
                <div className="home-section-slider__track">
                  {Array.from({ length: PRODUCT_COUNT }, (_, index) => (
                    <div className="home-section-slider__slide" key={index}>
                      <SkeletonProductCard />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="vt-hero">
          <div className="container">
            <ul className="vt-promises">
              {Array.from({ length: 4 }, (_, index) => (
                <li className="vt-promises__item" key={index}>
                  <span className="vt-promises__inner">
                    <span className="vt-promises__icon vt-skel__promise-icon">
                      <span className="vt-skel__shine" />
                    </span>
                    <span className="vt-promises__text vt-skel__promise-text">
                      <span className="vt-skel__shine" />
                      <span className="vt-skel__shine vt-skel__promise-line-extra" />
                      <span className="vt-skel__shine" />
                      <span className="vt-skel__shine vt-skel__promise-line-extra" />
                      <span className="vt-skel__shine vt-skel__promise-line-extra" />
                    </span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <section className="vt-section vt-story">
          <div className="container">
            <div className="vt-story__head">
              <div>
                <p className="vt-eyebrow vt-eyebrow--on-dark vt-skel__eyebrow">
                  <span className="vt-skel__mark vt-skel__shine" />
                  <span className="vt-skel__shine vt-skel__eyebrow--featured" />
                </p>
                <span className="vt-title vt-title--on-dark vt-story__title vt-skel__story-title">
                  <span className="vt-skel__shine" />
                  <span className="vt-skel__shine" />
                  <span className="vt-skel__shine" />
                </span>
              </div>
              <div className="vt-story__copy vt-skel__story-copy">
                <span className="vt-story__lede">
                  <span className="vt-skel__shine" />
                  <span className="vt-skel__shine" />
                </span>
                <span className="vt-story__body">
                  <span className="vt-skel__shine" />
                  <span className="vt-skel__shine" />
                  <span className="vt-skel__shine" />
                </span>
                <span className="vt-button vt-button--light vt-skel__story-button">
                  <span className="vt-skel__shine" />
                </span>
              </div>
            </div>
            <figure className="vt-story__film">
              <span className="vt-skel__story-film vt-skel__shine" />
              <figcaption className="vt-story__caption">
                <span className="vt-skel__shine" />
              </figcaption>
            </figure>
            <ul className="vt-story__pillars">
              {Array.from({ length: 4 }, (_, index) => (
                <li key={index}>
                  <span className="vt-story__pillar-icon vt-skel__pillar-icon">
                    <span className="vt-skel__shine" />
                  </span>
                  <span className="vt-skel__pillar-copy">
                    <strong className="vt-skel__shine" />
                    <span className="vt-skel__shine" />
                    {index === 1 || index === 3 ? (
                      <span className="vt-skel__shine vt-skel__pillar-copy-extra" />
                    ) : null}
                    <span className="vt-skel__shine vt-skel__pillar-copy-extra--tablet" />
                    <span className="vt-skel__shine vt-skel__pillar-copy-extra--tablet" />
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="vt-section">
          <div className="container">
            <SkeletonSectionHeader action={false} />
            <div className="vt-reviews__layout">
              <SkeletonReviewCard featured />
              <div className="vt-reviews__list">
                {Array.from({ length: REVIEW_COUNT }, (_, index) => (
                  <SkeletonReviewCard key={index} short={index === REVIEW_COUNT - 1} />
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="vt-section vt-journal">
          <div className="container">
            <header className="vt-journal__head">
              <div>
                <p className="vt-journal__kicker vt-skel__journal-kicker vt-skel__shine" />
                <span className="vt-journal__title vt-skel__journal-heading vt-skel__shine" />
              </div>
              <span className="vt-journal__all vt-skel__journal-all">
                <span className="vt-skel__shine" />
              </span>
            </header>
            <ul className="vt-journal__grid">
              {Array.from({ length: 4 }, (_, index) => (
                <SkeletonJournalCard key={index} />
              ))}
            </ul>
          </div>
        </section>
      </div>
    </div>
  );
}
