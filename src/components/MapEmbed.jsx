import { useState } from 'react'
import Icon from './Icon.jsx'
import { company } from '../data/site.js'
import { useLang } from '../i18n/LanguageContext.jsx'

/**
 * Google Maps embed behind a click-to-load poster: no third-party request is
 * made until the visitor taps, which keeps the page fast and avoids loading
 * Google on every visit. The plain `output=embed` URL needs no API key.
 */
export default function MapEmbed({ poster = '/images/excavation-aerial.jpg' }) {
  const { t, tr } = useLang()
  const [loaded, setLoaded] = useState(false)

  const query = encodeURIComponent(tr(company.address))
  const embedSrc = `https://www.google.com/maps?q=${query}&output=embed`
  const openSrc = `https://www.google.com/maps/search/?api=1&query=${query}`

  if (loaded) {
    return (
      <div className="mapslot mapslot--live">
        <iframe
          src={embedSrc}
          title={t('map.title')}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      </div>
    )
  }

  return (
    <div className="mapslot">
      <img src={poster} alt="" aria-hidden="true" />
      <div className="mapslot__body">
        <Icon name="pin" size={34} />
        <p>{tr(company.address)}</p>
        <div className="mapslot__actions">
          <button type="button" className="btn btn--primary" onClick={() => setLoaded(true)}>
            <Icon name="expand" size={17} />
            {t('map.load')}
          </button>
          <a className="btn btn--ghost" href={openSrc} target="_blank" rel="noreferrer">
            {t('map.open')}
            <Icon name="arrow" size={17} />
          </a>
        </div>
        <small>{t('map.note')}</small>
      </div>
    </div>
  )
}
