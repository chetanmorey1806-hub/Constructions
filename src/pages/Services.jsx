import { Link } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import Reveal from '../components/Reveal.jsx'
import PageBanner from '../components/PageBanner.jsx'
import SectionHead from '../components/SectionHead.jsx'
import CtaBand from '../components/CtaBand.jsx'
import { company, contractTypes, faqs, services } from '../data/site.js'
import { useLang } from '../i18n/LanguageContext.jsx'
import usePageMeta from '../hooks/usePageMeta.js'

export default function Services() {
  const { t, tr } = useLang()
  const totalItems = services.reduce((n, s) => n + s.items.length, 0)

  usePageMeta({
    title: `${t('services.title')} · ${tr(company.name)}`,
    description: t('meta.services.desc'),
  })

  return (
    <>
      <PageBanner
        title={t('services.title')}
        crumb={t('nav.services')}
        image="/images/rebar-site.jpg"
        text={t('services.banner', { g: services.length, n: totalItems })}
      />

      {/* Quick jump index */}
      <section className="section section--tight section--paper">
        <div className="container">
          <ul className="pills">
            {services.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`}>{tr(s.title)}</a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Full service cards */}
      <section className="section">
        <div className="container">
          <div className="grid grid--2">
            {services.map((s, i) => (
              <Reveal key={s.id} delay={(i % 2) * 70} id={s.id}>
                <div className="card card--photo">
                  <div className="card__media card__media--tall">
                    <img src={s.image} alt={tr(s.title)} loading="lazy" />
                  </div>
                  <div className="card__body">
                    <span className="card__icon card__icon--float">
                      <Icon name={s.icon} size={22} />
                    </span>
                    <h3>{tr(s.title)}</h3>
                    <p>{tr(s.blurb)}</p>
                    <ul className="card__tags" style={{ marginTop: 16 }}>
                      {s.items.map((it) => (
                        <li key={it.en}>{tr(it)}</li>
                      ))}
                    </ul>
                    <Link
                      to="/contact"
                      className="btn btn--outline"
                      style={{ marginTop: 20, padding: '10px 18px' }}
                    >
                      {t('common.askRate')}
                      <Icon name="arrow" size={17} />
                    </Link>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Contract options */}
      <section className="section section--dark">
        <div className="container">
          <SectionHead
            center
            eyebrow={t('services.contract.eyebrow')}
            title={t('services.contract.title')}
            text={t('services.contract.text')}
          />
          <div className="grid grid--3">
            {contractTypes.map((c, i) => (
              <Reveal key={c.title.en} delay={i * 70}>
                <div className="card card--dark">
                  <span className="card__icon">
                    <Icon name={c.icon} size={24} />
                  </span>
                  <h3>{tr(c.title)}</h3>
                  <p>{tr(c.text)}</p>
                  <ul className="blueprint__list" style={{ marginTop: 16 }}>
                    {c.points.map((p) => (
                      <li key={p.en}>
                        <Icon name="check" size={16} strokeWidth={2.4} />
                        <span>{tr(p)}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section section--paper">
        <div className="container">
          <SectionHead center eyebrow={t('services.faq.eyebrow')} title={t('services.faq.title')} />
          <div className="grid grid--2">
            {faqs.map((f, i) => (
              <Reveal key={f.q.en} delay={(i % 2) * 60}>
                <details className="card faq">
                  <summary>{tr(f.q)}</summary>
                  <p style={{ marginTop: 12 }}>{tr(f.a)}</p>
                </details>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
