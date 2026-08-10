import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import { company } from '../data/site.js'
import { useLang } from '../i18n/LanguageContext.jsx'
import { seedDatabase } from './db/seed.js'
import './admin.css'

const nav = [
  { to: '/admin', end: true, icon: 'layers', label: 'Dashboard' },
  { to: '/admin/projects', icon: 'building', label: 'Projects' },
  { to: '/admin/customers', icon: 'people', label: 'Customers' },
  { to: '/admin/drawings', icon: 'ruler', label: 'Drawings' },
  { to: '/admin/progress', icon: 'check', label: 'Progress' },
  { to: '/admin/costs', icon: 'rupee', label: 'Costing' },
  { to: '/admin/settings', icon: 'tools', label: 'Settings' },
]

export default function AdminLayout() {
  const { tr } = useLang()
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)

  // Populate demo data the first time the office opens the console.
  useEffect(() => {
    seedDatabase()
  }, [])

  useEffect(() => setOpen(false), [pathname])

  return (
    <div className={`admin${open ? ' is-open' : ''}`}>
      <aside className="asidebar">
        <Link to="/admin" className="asidebar__brand">
          <span className="asidebar__mark">
            <Icon name="home" size={20} strokeWidth={2} />
          </span>
          <span>
            <strong>{tr(company.name)}</strong>
            <small>Site Office</small>
          </span>
        </Link>

        <nav className="asidebar__nav">
          {nav.map((n) => (
            <NavLink
              key={n.to}
              to={n.to}
              end={n.end}
              className={({ isActive }) => `anav${isActive ? ' is-active' : ''}`}
            >
              <Icon name={n.icon} size={18} />
              {n.label}
            </NavLink>
          ))}
        </nav>

        <div className="asidebar__foot">
          <Link to="/" className="anav anav--muted">
            <Icon name="arrow" size={18} style={{ transform: 'rotate(180deg)' }} />
            Back to website
          </Link>
        </div>
      </aside>

      <div className="ashell">
        <header className="atopbar">
          <button
            type="button"
            className="aicon-btn ahamburger"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            <Icon name={open ? 'close' : 'menu'} size={20} strokeWidth={2} />
          </button>
          <span className="atopbar__title">Construction Management</span>
          <span className="atopbar__badge">Local data · this browser only</span>
        </header>

        <main className="amain">
          <Outlet />
        </main>
      </div>

      {open && <div className="ascrim" onClick={() => setOpen(false)} />}
    </div>
  )
}
