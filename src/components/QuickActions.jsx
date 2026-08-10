import { Link, useLocation } from 'react-router-dom'
import Icon from './Icon.jsx'
import { company, waLink } from '../data/site.js'
import { useLang } from '../i18n/LanguageContext.jsx'

/**
 * Sticky call / WhatsApp / estimate bar. Shown on small screens only, where the
 * header's "Call now" button is hidden behind the burger menu.
 */
export default function QuickActions() {
  const { t } = useLang()
  const { pathname } = useLocation()

  return (
    <div className="quick" role="group" aria-label={t('nav.contact')}>
      <a className="quick__btn" href={`tel:${company.phone.replace(/\s/g, '')}`}>
        <Icon name="phone" size={19} />
        {t('quick.call')}
      </a>
      <a className="quick__btn quick__btn--wa" href={waLink()} target="_blank" rel="noreferrer">
        <Icon name="whatsapp" size={19} />
        {t('quick.whatsapp')}
      </a>
      <Link
        className={`quick__btn quick__btn--cta${pathname === '/contact' ? ' is-current' : ''}`}
        to="/contact"
      >
        <Icon name="ruler" size={19} />
        {t('quick.quote')}
      </Link>
    </div>
  )
}
