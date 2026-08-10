import { Link } from 'react-router-dom'
import Icon from './Icon.jsx'
import LangSwitch from './LangSwitch.jsx'
import { company, services } from '../data/site.js'
import { useLang } from '../i18n/LanguageContext.jsx'

export default function Footer() {
  const { t, tr } = useLang()

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div>
            <div className="logo" style={{ marginBottom: 14 }}>
              <span className="logo__mark">
                <Icon name="home" size={24} strokeWidth={2} />
              </span>
              <span>
                <span className="logo__name" style={{ color: '#fff' }}>
                  {tr(company.name)}
                </span>
                <span className="logo__sub">Construction</span>
              </span>
            </div>
            <p style={{ fontSize: '0.92rem', maxWidth: '34ch' }}>{tr(company.strapline)}</p>
            <p style={{ fontSize: '0.85rem' }}>GST: {company.gst}</p>
            <LangSwitch />
          </div>

          <div>
            <h4>{t('footer.company')}</h4>
            <ul>
              <li>
                <Link to="/">{t('nav.home')}</Link>
              </li>
              <li>
                <Link to="/about">{t('nav.about')}</Link>
              </li>
              <li>
                <Link to="/projects">{t('nav.projects')}</Link>
              </li>
              <li>
                <Link to="/contact">{t('footer.quote')}</Link>
              </li>
            </ul>
          </div>

          <div>
            <h4>{t('footer.work')}</h4>
            <ul>
              {services.slice(0, 6).map((s) => (
                <li key={s.id}>
                  <Link to={`/services#${s.id}`}>{tr(s.title)}</Link>
                </li>
              ))}
              <li>
                <Link to="/services">{t('footer.allServices')} →</Link>
              </li>
            </ul>
          </div>

          <div>
            <h4>{t('footer.reach')}</h4>
            <ul>
              <li>
                <a href={`tel:${company.phone.replace(/\s/g, '')}`}>{company.phone}</a>
              </li>
              <li>
                <a href={`tel:${company.altPhone.replace(/\s/g, '')}`}>{company.altPhone}</a>
              </li>
              <li>
                <a href={`mailto:${company.email}`}>{company.email}</a>
              </li>
              <li style={{ lineHeight: 1.5 }}>{tr(company.address)}</li>
              <li>{tr(company.hours)}</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="tape" />
      <div className="container">
        <div className="footer__bottom">
          <span>
            © {new Date().getFullYear()} {tr(company.name)}. {t('footer.rights')}
          </span>
          <span>{t('footer.note')}</span>
        </div>
      </div>
    </footer>
  )
}
