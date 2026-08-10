import { Link } from 'react-router-dom'
import Icon from './Icon.jsx'
import Slider from './Slider.jsx'
import { company, heroSlides, stats } from '../data/site.js'
import { useLang } from '../i18n/LanguageContext.jsx'

/**
 * Full-bleed photo carousel at the top of the home page.
 * The headline highlights `slide.highlight` inside `slide.title` in brand colour.
 */
export default function HeroSlider() {
  const { t, tr } = useLang()

  return (
    <section className="hero">
      <Slider
        autoplay={6500}
        perView={{ base: 1 }}
        gap={0}
        className="slider--hero"
        ariaLabel={tr(company.tagline)}
      >
        {heroSlides.map((s, i) => {
          const title = tr(s.title)
          const hl = tr(s.highlight)
          const at = title.indexOf(hl)
          const before = at >= 0 ? title.slice(0, at) : title
          const after = at >= 0 ? title.slice(at + hl.length) : ''

          return (
            <div className="hero__slide" key={i}>
              <img
                className="hero__img"
                src={s.image}
                alt=""
                aria-hidden="true"
                loading={i === 0 ? 'eager' : 'lazy'}
                fetchPriority={i === 0 ? 'high' : 'low'}
              />
              <div className="hero__scrim" />
              <div className="container">
                <div className="hero__content">
                  <span className="eyebrow">
                    <Icon name="badge" size={14} strokeWidth={2} />
                    {tr(s.tag)}
                  </span>
                  <h1>
                    {before}
                    {at >= 0 && <span>{hl}</span>}
                    {after}
                  </h1>
                  <p className="hero__lead">{tr(s.text)}</p>
                  <div className="hero__actions">
                    <Link className="btn btn--primary" to="/contact">
                      <Icon name="ruler" size={18} />
                      {t('hero.cta.estimate')}
                    </Link>
                    <Link className="btn btn--ghost" to="/services">
                      {t('hero.cta.work')}
                      <Icon name="arrow" size={18} />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          )
        })}
      </Slider>

      <div className="hero__statsbar">
        <div className="container">
          <div className="hero__stats">
            {stats.map((s) => (
              <div key={s.label.en}>
                <div className="stat__num">{s.num}</div>
                <div className="stat__label">{tr(s.label)}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
