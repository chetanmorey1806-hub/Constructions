import Icon from '../components/Icon.jsx'
import Reveal from '../components/Reveal.jsx'
import PageBanner from '../components/PageBanner.jsx'
import SectionHead from '../components/SectionHead.jsx'
import CtaBand from '../components/CtaBand.jsx'
import Slider from '../components/Slider.jsx'
import {
  aboutFacts,
  aboutStory,
  company,
  milestones,
  process,
  stats,
  team,
  testimonials,
} from '../data/site.js'
import { useLang } from '../i18n/LanguageContext.jsx'
import usePageMeta from '../hooks/usePageMeta.js'

export default function About() {
  const { t, tr } = useLang()

  // about.title already carries the company name, so no suffix here.
  usePageMeta({ title: t('about.title'), description: t('meta.about.desc') })

  return (
    <>
      <PageBanner
        title={t('about.title')}
        crumb={t('nav.about')}
        image="/images/team-ladder.jpg"
        text={t('about.banner', { y: company.since })}
      />

      <section className="section">
        <div className="container">
          <div className="grid grid--2" style={{ alignItems: 'center', gap: 44 }}>
            <div>
              <SectionHead eyebrow={t('about.who.eyebrow')} title={t('about.who.title')} />
              {aboutStory.map((para) => (
                <p key={para.en}>{tr(para)}</p>
              ))}
            </div>

            <Reveal delay={100}>
              <div className="aboutcard">
                <img src="/images/consult-drawing.jpg" alt="" aria-hidden="true" />
                <div className="aboutcard__body">
                  <div className="blueprint__title">
                    <span>{t('about.glance')}</span>
                    <Icon name="doc" size={16} />
                  </div>
                  <ul className="blueprint__list">
                    {aboutFacts.map((f) => (
                      <li key={f.en}>
                        <Icon name="check" size={17} strokeWidth={2.4} />
                        <span>{tr(f)}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section section--dark section--tight">
        <div className="container">
          <div className="grid grid--4">
            {stats.map((s) => (
              <div key={s.label.en} className="center">
                <div className="stat__num">{s.num}</div>
                <div className="stat__label">{tr(s.label)}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--paper">
        <div className="container">
          <SectionHead
            center
            eyebrow={t('about.journey.eyebrow')}
            title={t('about.journey.title')}
          />
          <div className="grid grid--3">
            {milestones.map((m, i) => (
              <Reveal key={m.year} delay={i * 60}>
                <div className="card">
                  <div className="stat__num" style={{ color: 'var(--brand-dark)', fontSize: '1.6rem' }}>
                    {m.year}
                  </div>
                  <p>{tr(m.text)}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead center eyebrow={t('about.team.eyebrow')} title={t('about.team.title')} />
          <div className="grid grid--4">
            {team.map((tm, i) => (
              <Reveal key={tm.initials} delay={i * 60}>
                <div className="card center">
                  <span
                    className="quote__avatar"
                    style={{ width: 62, height: 62, fontSize: '1.2rem', margin: '0 auto 14px' }}
                  >
                    {tm.initials}
                  </span>
                  <h3 style={{ fontSize: '1.02rem' }}>{tr(tm.name)}</h3>
                  <p style={{ color: 'var(--brand-dark)', fontWeight: 700, fontSize: '0.88rem' }}>
                    {tr(tm.role)}
                  </p>
                  <p>{tr(tm.exp)}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--paper">
        <div className="container">
          <SectionHead
            center
            eyebrow={t('about.process.eyebrow')}
            title={t('about.process.title')}
          />
          <div className="grid grid--3">
            {process.map((p, i) => (
              <Reveal key={p.title.en} delay={(i % 3) * 60}>
                <div className="step step--photo">
                  <div className="step__media">
                    <img src={p.image} alt={tr(p.title)} loading="lazy" />
                    <span className="step__num">{String(i + 1).padStart(2, '0')}</span>
                  </div>
                  <div className="step__body">
                    <h3>{tr(p.title)}</h3>
                    <p>{tr(p.text)}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead center eyebrow={t('about.testi.eyebrow')} title={t('about.testi.title')} />
          <Slider perView={{ base: 1, sm: 2, lg: 3 }} autoplay={7000} ariaLabel={t('about.testi.title')}>
            {testimonials.map((tm) => (
              <div className="quote" key={tm.initials}>
                <div className="stars">★★★★★</div>
                <p>“{tr(tm.text)}”</p>
                <div className="quote__who">
                  <span className="quote__avatar">{tm.initials}</span>
                  <span>
                    <span className="quote__name">{tr(tm.name)}</span>
                    <span className="quote__role">{tr(tm.role)}</span>
                  </span>
                </div>
              </div>
            ))}
          </Slider>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
