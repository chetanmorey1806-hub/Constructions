import { useLang } from '../i18n/LanguageContext.jsx'
import Icon from './Icon.jsx'

/** EN / ગુજ segmented toggle shown in the header and footer. */
export default function LangSwitch({ compact = false }) {
  const { lang, setLang, languages, t } = useLang()

  return (
    <div className="langswitch" role="group" aria-label={t('lang.switch')}>
      {!compact && <Icon name="globe" size={17} aria-hidden="true" />}
      {languages.map((l) => (
        <button
          key={l.code}
          type="button"
          className={`langswitch__btn${lang === l.code ? ' is-active' : ''}`}
          onClick={() => setLang(l.code)}
          aria-pressed={lang === l.code}
          lang={l.code}
          title={l.label}
        >
          {compact ? l.short : l.label}
        </button>
      ))}
    </div>
  )
}
