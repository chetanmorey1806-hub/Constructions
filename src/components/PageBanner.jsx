import { Link } from 'react-router-dom'
import { useLang } from '../i18n/LanguageContext.jsx'

/** Inner-page hero. Pass `image` for a photo backdrop. */
export default function PageBanner({ title, text, crumb, image, children }) {
  const { t } = useLang()

  return (
    <section className={`banner${image ? ' banner--photo' : ''}`}>
      {image && (
        <img className="banner__img" src={image} alt="" loading="eager" aria-hidden="true" />
      )}
      <div className="container">
        <p className="crumbs">
          <Link to="/">{t('nav.home')}</Link> / {crumb || title}
        </p>
        <h1>{title}</h1>
        {text && <p>{text}</p>}
        {children}
      </div>
      <div className="tape banner__tape" />
    </section>
  )
}
