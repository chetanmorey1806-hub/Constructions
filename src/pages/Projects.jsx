import { useMemo, useState } from 'react'
import Reveal from '../components/Reveal.jsx'
import PageBanner from '../components/PageBanner.jsx'
import CtaBand from '../components/CtaBand.jsx'
import ProjectCard from '../components/ProjectCard.jsx'
import Icon from '../components/Icon.jsx'
import { categories, company, delivered, projects } from '../data/site.js'
import { useLang } from '../i18n/LanguageContext.jsx'
import usePageMeta from '../hooks/usePageMeta.js'

export default function Projects() {
  const { t, tr } = useLang()
  const [active, setActive] = useState('All')

  usePageMeta({
    title: `${t('projects.title')} · ${tr(company.name)}`,
    description: t('meta.projects.desc'),
  })

  const filters = useMemo(() => ['All', ...new Set(projects.map((p) => p.category))], [])
  const shown = useMemo(
    () => (active === 'All' ? projects : projects.filter((p) => p.category === active)),
    [active]
  )

  return (
    <>
      <PageBanner
        title={t('projects.title')}
        crumb={t('nav.projects')}
        image="/images/tower-cranes.jpg"
        text={t('projects.banner')}
      />

      {/* Delivered-work numbers */}
      <section className="section section--tight section--paper">
        <div className="container">
          <div className="grid grid--wide">
            {delivered.map((d) => (
              <div key={d.label.en} className="deliver deliver--light">
                <span className="deliver__icon">
                  <Icon name={d.icon} size={22} />
                </span>
                <div>
                  <div className="deliver__num">{d.num}</div>
                  <div className="deliver__label">{tr(d.label)}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="filters" role="tablist" aria-label={t('projects.title')}>
            {filters.map((c) => (
              <button
                key={c}
                type="button"
                role="tab"
                aria-selected={active === c}
                className={`filter${active === c ? ' is-active' : ''}`}
                onClick={() => setActive(c)}
              >
                {c === 'All' ? t('projects.filter.all') : tr(categories[c])}
                <span className="filter__count">
                  {c === 'All'
                    ? projects.length
                    : projects.filter((p) => p.category === c).length}
                </span>
              </button>
            ))}
          </div>

          <p className="filters__note">
            {t('projects.showing', { n: shown.length, total: projects.length })}
          </p>

          <div className="grid grid--3">
            {shown.map((p, i) => (
              <Reveal key={p.slug} delay={(i % 3) * 60}>
                <ProjectCard project={p} showNote />
              </Reveal>
            ))}
          </div>

          {shown.length === 0 && (
            <p className="center" style={{ color: 'var(--text-muted)' }}>
              {t('projects.empty')}
            </p>
          )}
        </div>
      </section>

      <CtaBand />
    </>
  )
}
