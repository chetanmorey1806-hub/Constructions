import { Link } from 'react-router-dom'
import Icon from './Icon.jsx'
import { categories } from '../data/site.js'
import { useLang } from '../i18n/LanguageContext.jsx'

export default function ProjectCard({ project: p, showNote = false }) {
  const { t, tr } = useLang()

  return (
    <Link to={`/projects/${p.slug}`} className="project">
      <div className="project__thumb">
        <span className={`project__badge project__badge--${p.badge.toLowerCase()}`}>
          {t(`status.${p.badge}`)}
        </span>
        <img src={p.cover} alt={tr(p.title)} loading="lazy" />
        <span className="project__zoom">
          <Icon name="expand" size={18} strokeWidth={2} />
        </span>
      </div>
      <div className="project__body">
        <h3>{tr(p.title)}</h3>
        <p className="project__scope">{tr(p.scope)}</p>
        {showNote && <p className="project__note">{tr(p.note)}</p>}
        <div className="project__meta">
          <span>
            <Icon name="pin" size={15} /> {tr(p.location)}
          </span>
          <span>
            <Icon name="calendar" size={15} /> {p.year}
          </span>
          <span>
            <Icon name="tools" size={15} /> {tr(categories[p.category])}
          </span>
        </div>
      </div>
    </Link>
  )
}
