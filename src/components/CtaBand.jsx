import { Link } from 'react-router-dom'
import Icon from './Icon.jsx'
import { company } from '../data/site.js'
import { useLang } from '../i18n/LanguageContext.jsx'

export default function CtaBand() {
  const { t } = useLang()

  return (
    <section className="section section--tight">
      <div className="container">
        <div className="cta">
          <div>
            <h2>{t('cta.title')}</h2>
            <p>{t('cta.text')}</p>
          </div>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <Link className="btn btn--primary" to="/contact">
              <Icon name="ruler" size={18} />
              {t('hero.cta.estimate')}
            </Link>
            <a
              className="btn btn--outline"
              style={{ borderColor: 'rgba(0,0,0,0.25)' }}
              href={`tel:${company.phone.replace(/\s/g, '')}`}
            >
              <Icon name="phone" size={18} />
              {company.phone}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
