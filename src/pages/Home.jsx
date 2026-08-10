import { Link } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import Reveal from '../components/Reveal.jsx'
import SectionHead from '../components/SectionHead.jsx'
import CtaBand from '../components/CtaBand.jsx'
import HeroSlider from '../components/HeroSlider.jsx'
import Slider from '../components/Slider.jsx'
import ProjectCard from '../components/ProjectCard.jsx'
import {
  delivered,
  heroScope,
  process,
  projects,
  reasons,
  services,
  testimonials,
} from '../data/site.js'
import { useLang } from '../i18n/LanguageContext.jsx'
import usePageMeta from '../hooks/usePageMeta.js'

export default function Home() {
  const { t, tr } = useLang()
  const allWork = services.flatMap((s) => s.items)

  usePageMeta({ title: t('meta.home.title'), description: t('meta.home.desc') })

  return (
    <>
      <HeroSlider />

      {/* -------------------------------------------------- Scope of work */}
      <section className="section section--tight">
        <div className="container">
          <div className="scopebar">
            <div className="scopebar__head">
              <span className="eyebrow">{t('hero.scope')}</span>
              <h2>{t('home.services.title')}</h2>
            </div>
            <ul className="scopebar__list">
              {heroScope.map((line) => (
                <li key={line.en}>
                  <Icon name="check" size={17} strokeWidth={2.5} />
                  <span>{tr(line)}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------ Services */}
      <section className="section section--paper">
        <div className="container">
          <SectionHead
            center
            eyebrow={t('home.services.eyebrow')}
            title={t('home.services.title')}
            text={t('home.services.text')}
          />
          <div className="grid grid--3">
            {services.slice(0, 6).map((s, i) => (
              <Reveal key={s.id} delay={i * 60}>
                <Link to={`/services#${s.id}`} className="card card--photo">
                  <div className="card__media">
                    <img src={s.image} alt={tr(s.title)} loading="lazy" />
                  </div>
                  <div className="card__body">
                    <span className="card__icon card__icon--float">
                      <Icon name={s.icon} size={22} />
                    </span>
                    <h3>{tr(s.title)}</h3>
                    <p>{tr(s.blurb)}</p>
                    <ul className="card__tags">
                      {s.items.slice(0, 3).map((it) => (
                        <li key={it.en}>{tr(it)}</li>
                      ))}
                      <li>{t('common.more', { n: s.items.length - 3 })}</li>
                    </ul>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
          <div className="center" style={{ marginTop: 34 }}>
            <Link className="btn btn--outline" to="/services">
              {t('common.viewAllServices', { n: services.length })}
              <Icon name="arrow" size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* ------------------------------------------ Work actually delivered */}
      <section className="section section--dark">
        <div className="container">
          <SectionHead
            center
            eyebrow={t('home.done.eyebrow')}
            title={t('home.done.title')}
            text={t('home.done.text')}
          />
          <div className="grid grid--wide">
            {delivered.map((d, i) => (
              <Reveal key={d.label.en} delay={i * 50}>
                <div className="deliver">
                  <span className="deliver__icon">
                    <Icon name={d.icon} size={22} />
                  </span>
                  <div>
                    <div className="deliver__num">{d.num}</div>
                    <div className="deliver__label">{tr(d.label)}</div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------- Projects */}
      <section className="section">
        <div className="container">
          <SectionHead
            eyebrow={t('home.projects.eyebrow')}
            title={t('home.projects.title')}
            text={t('home.projects.text')}
          />
          <Slider
            perView={{ base: 1, sm: 2, lg: 3 }}
            autoplay={5200}
            ariaLabel={t('home.projects.title')}
          >
            {projects.map((p) => (
              <ProjectCard key={p.slug} project={p} showNote />
            ))}
          </Slider>
          <div className="center" style={{ marginTop: 34 }}>
            <Link className="btn btn--outline" to="/projects">
              {t('common.seeAllProjects')}
              <Icon name="arrow" size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* --------------------------------------------- All work-type strip */}
      <section className="section section--paper">
        <div className="container">
          <SectionHead
            eyebrow={t('home.work.eyebrow')}
            title={t('home.work.title')}
            text={t('home.work.text', { n: allWork.length })}
          />
          <ul className="pills">
            {allWork.map((w) => (
              <li key={w.en}>{tr(w)}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* --------------------------------------------------------- Why us */}
      <section className="section">
        <div className="container">
          <SectionHead
            center
            eyebrow={t('home.why.eyebrow')}
            title={t('home.why.title')}
            text={t('home.why.text')}
          />
          <div className="grid grid--3">
            {reasons.map((r, i) => (
              <Reveal key={r.title.en} delay={i * 60}>
                <div className="card">
                  <span className="card__icon">
                    <Icon name={r.icon} size={24} />
                  </span>
                  <h3>{tr(r.title)}</h3>
                  <p>{tr(r.text)}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* -------------------------------------------------------- Process */}
      <section className="section section--paper">
        <div className="container">
          <SectionHead
            center
            eyebrow={t('home.process.eyebrow')}
            title={t('home.process.title')}
            text={t('home.process.text')}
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

      {/* --------------------------------------------------- Testimonials */}
      <section className="section">
        <div className="container">
          <SectionHead center eyebrow={t('home.testi.eyebrow')} title={t('home.testi.title')} />
          <Slider
            perView={{ base: 1, sm: 2, lg: 3 }}
            autoplay={7000}
            ariaLabel={t('home.testi.title')}
          >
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
                {tm.project && (
                  <Link className="quote__link" to={`/projects/${tm.project}`}>
                    {t('common.viewDetails')}
                    <Icon name="arrow" size={15} />
                  </Link>
                )}
              </div>
            ))}
          </Slider>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
