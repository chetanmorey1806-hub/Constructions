import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import Reveal from '../components/Reveal.jsx'
import Slider from '../components/Slider.jsx'
import SectionHead from '../components/SectionHead.jsx'
import CtaBand from '../components/CtaBand.jsx'
import ProjectCard from '../components/ProjectCard.jsx'
import NotFound from './NotFound.jsx'
import { categories, company, projects, testimonials } from '../data/site.js'
import { useLang } from '../i18n/LanguageContext.jsx'
import usePageMeta from '../hooks/usePageMeta.js'

export default function ProjectDetail() {
  const { slug } = useParams()
  const { t, tr } = useLang()
  const [lightbox, setLightbox] = useState(null)

  // Esc closes the lightbox, and the page behind it stays put while it is open.
  useEffect(() => {
    if (!lightbox) return
    const onKey = (e) => e.key === 'Escape' && setLightbox(null)
    document.addEventListener('keydown', onKey)
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
    }
  }, [lightbox])

  const p = projects.find((x) => x.slug === slug)

  // Called before the early return so the hook order stays stable.
  usePageMeta({
    title: p ? `${tr(p.title)} · ${tr(company.name)}` : t('detail.notFound'),
    description: p ? `${tr(p.scope)} — ${tr(p.location)}. ${tr(p.note)}` : t('meta.projects.desc'),
  })

  if (!p) return <NotFound title={t('detail.notFound')} />

  const quote = testimonials.find((x) => x.project === p.slug)
  const related = projects.filter((x) => x.slug !== p.slug).slice(0, 3)
  const done = p.stages.filter((s) => s.pct === 100).length
  const overall = Math.round(p.stages.reduce((n, s) => n + s.pct, 0) / p.stages.length)

  const facts = [
    { icon: 'people', label: t('detail.client'), value: tr(p.client) },
    { icon: 'pin', label: t('detail.location'), value: tr(p.location) },
    { icon: 'ruler', label: t('detail.area'), value: p.area },
    { icon: 'clock', label: t('detail.duration'), value: tr(p.duration) },
    { icon: 'rupee', label: t('detail.value'), value: p.value },
    { icon: 'calendar', label: t('detail.handover'), value: p.year },
    { icon: 'tools', label: t('detail.team'), value: tr(p.team) },
    { icon: 'doc', label: t('detail.contract'), value: tr(p.contract) },
  ]

  return (
    <>
      {/* ------------------------------------------------------------ hero */}
      <section className="banner banner--photo banner--project">
        <img className="banner__img" src={p.cover} alt="" aria-hidden="true" />
        <div className="container">
          <p className="crumbs">
            <Link to="/">{t('nav.home')}</Link> / <Link to="/projects">{t('detail.crumb')}</Link> /{' '}
            {tr(p.title)}
          </p>
          <span className={`project__badge project__badge--${p.badge.toLowerCase()} is-static`}>
            {t(`status.${p.badge}`)}
          </span>
          <h1>{tr(p.title)}</h1>
          <p>{tr(p.scope)}</p>
          <div className="banner__chips">
            <span>
              <Icon name="pin" size={16} /> {tr(p.location)}
            </span>
            <span>
              <Icon name="tools" size={16} /> {tr(categories[p.category])}
            </span>
            <span>
              <Icon name="calendar" size={16} /> {p.year}
            </span>
            <span>
              <Icon name="layers" size={16} /> {overall}% {t('status.Completed').toLowerCase()}
            </span>
          </div>
        </div>
        <div className="tape banner__tape" />
      </section>

      {/* ----------------------------------------------------------- facts */}
      <section className="section section--tight">
        <div className="container">
          <div className="factgrid">
            {facts.map((f) => (
              <div className="fact" key={f.label}>
                <span className="fact__icon">
                  <Icon name={f.icon} size={19} />
                </span>
                <div>
                  <span className="fact__label">{f.label}</span>
                  <strong className="fact__value">{f.value}</strong>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --------------------------------------------- work done + progress */}
      <section className="section section--paper">
        <div className="container">
          <div className="detail__split">
            <div>
              <SectionHead
                eyebrow={t('detail.facts')}
                title={t('detail.scope')}
                text={t('detail.scope.text')}
              />
              <ul className="worklist">
                {p.workDone.map((w) => (
                  <li key={w.en}>
                    <Icon name="check" size={16} strokeWidth={2.6} />
                    <span>{tr(w)}</span>
                  </li>
                ))}
              </ul>

              <div className="detail__prose">
                <h3>{t('detail.challenge')}</h3>
                <p>{tr(p.challenge)}</p>
                <h3>{t('detail.outcome')}</h3>
                <p>{tr(p.outcome)}</p>
              </div>
            </div>

            <Reveal className="progress-card" delay={80}>
              <div className="progress-card__head">
                <span>{t('detail.progress')}</span>
                <strong>
                  {done}/{p.stages.length}
                </strong>
              </div>
              {p.stages.map((s) => (
                <div className="bar" key={s.name.en}>
                  <div className="bar__top">
                    <span>{tr(s.name)}</span>
                    <span className="bar__pct">{s.pct}%</span>
                  </div>
                  <div className="bar__track">
                    <div
                      className={`bar__fill${s.pct === 100 ? ' is-done' : ''}`}
                      style={{ width: `${s.pct}%` }}
                    />
                  </div>
                </div>
              ))}

              {quote && (
                <blockquote className="progress-card__quote">
                  <div className="stars">★★★★★</div>
                  <p>“{tr(quote.text)}”</p>
                  <footer>
                    <strong>{tr(quote.name)}</strong>
                    <span>{tr(quote.role)}</span>
                  </footer>
                </blockquote>
              )}
            </Reveal>
          </div>
        </div>
      </section>

      {/* --------------------------------------------------------- gallery */}
      <section className="section">
        <div className="container">
          <SectionHead eyebrow={t('nav.projects')} title={t('detail.gallery')} />
          <Slider perView={{ base: 1, sm: 2, lg: 3 }} autoplay={5000} ariaLabel={t('detail.gallery')}>
            {p.gallery.map((src, i) => (
              <button
                type="button"
                className="gallery__item"
                key={src + i}
                onClick={() => setLightbox(src)}
              >
                <img src={src} alt={`${tr(p.title)} — ${i + 1}`} loading="lazy" />
                <span className="gallery__zoom">
                  <Icon name="expand" size={18} strokeWidth={2} />
                </span>
              </button>
            ))}
          </Slider>
        </div>
      </section>

      {lightbox && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={t('detail.gallery')}
          onClick={() => setLightbox(null)}
        >
          <button
            type="button"
            className="lightbox__close"
            aria-label={t('nav.closeMenu')}
            onClick={() => setLightbox(null)}
          >
            <Icon name="close" size={24} strokeWidth={2.2} />
          </button>
          {/* Clicking the photo itself keeps it open; the backdrop and Esc close. */}
          <img src={lightbox} alt={tr(p.title)} onClick={(e) => e.stopPropagation()} />
        </div>
      )}

      {/* --------------------------------------------------------- related */}
      <section className="section section--paper">
        <div className="container">
          <SectionHead eyebrow={t('detail.enquire')} title={t('detail.related')} />
          <div className="grid grid--3">
            {related.map((r) => (
              <ProjectCard key={r.slug} project={r} />
            ))}
          </div>
          <div className="center" style={{ marginTop: 30 }}>
            <Link className="btn btn--outline" to="/projects">
              <Icon name="arrow" size={18} style={{ transform: 'rotate(180deg)' }} />
              {t('detail.back')}
            </Link>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
