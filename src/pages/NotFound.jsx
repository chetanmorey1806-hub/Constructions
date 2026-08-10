import { Link } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import { useLang } from '../i18n/LanguageContext.jsx'

export default function NotFound({ title }) {
  const { t } = useLang()

  return (
    <section className="section center">
      <div className="container">
        <span className="eyebrow">{t('nf.eyebrow')}</span>
        <h1>{title || t('nf.title')}</h1>
        <p style={{ color: 'var(--text-muted)', maxWidth: '48ch', margin: '0 auto 26px' }}>
          {t('nf.text')}
        </p>
        <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link className="btn btn--primary" to="/">
            {t('nf.home')}
          </Link>
          <Link className="btn btn--outline" to="/contact">
            {t('nav.contact')}
            <Icon name="arrow" size={18} />
          </Link>
        </div>
      </div>
    </section>
  )
}
