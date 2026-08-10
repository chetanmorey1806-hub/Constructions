import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import Icon from './Icon.jsx'
import LangSwitch from './LangSwitch.jsx'
import { company } from '../data/site.js'
import { useLang } from '../i18n/LanguageContext.jsx'

const links = [
  { to: '/', key: 'nav.home' },
  { to: '/services', key: 'nav.services' },
  { to: '/projects', key: 'nav.projects' },
  { to: '/about', key: 'nav.about' },
  { to: '/contact', key: 'nav.contact' },
]

export default function Header() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  const { t, tr } = useLang()

  // Close the mobile drawer whenever the route changes.
  useEffect(() => setOpen(false), [pathname])

  return (
    <header className="header">
      <div className="header__topbar">
        <div className="container">
          <span>
            <strong>{t('nav.since', { y: company.since })}</strong> · {tr(company.strapline)}
          </span>
          <span className="header__topbar-right">
            {tr(company.hours)} · <strong>{company.phone}</strong>
          </span>
        </div>
      </div>

      <div className="container" style={{ position: 'relative' }}>
        <nav className="nav" aria-label="Main">
          <Link to="/" className="logo">
            <span className="logo__mark">
              <Icon name="home" size={24} strokeWidth={2} />
            </span>
            <span>
              <span className="logo__name">{tr(company.name)}</span>
              <span className="logo__sub">Construction</span>
            </span>
          </Link>

          <div className={`nav__links${open ? ' is-open' : ''}`}>
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.to === '/'}
                className={({ isActive }) => `nav__link${isActive ? ' is-active' : ''}`}
              >
                {t(l.key)}
              </NavLink>
            ))}
            <div className="nav__links-lang">
              <LangSwitch />
            </div>
          </div>

          <div className="nav__cta">
            <div className="nav__lang">
              <LangSwitch compact />
            </div>
            <a className="btn btn--primary" href={`tel:${company.phone.replace(/\s/g, '')}`}>
              <Icon name="phone" size={18} />
              {t('nav.call')}
            </a>
            <button
              type="button"
              className="nav__burger"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? t('nav.closeMenu') : t('nav.openMenu')}
              aria-expanded={open}
            >
              <Icon name={open ? 'close' : 'menu'} size={22} strokeWidth={2} />
            </button>
          </div>
        </nav>
      </div>
      <div className="tape" />
    </header>
  )
}
