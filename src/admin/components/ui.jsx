import { useEffect, useRef, useState } from 'react'
import Icon from '../../components/Icon.jsx'

/* ------------------------------------------------------------- fields */
export function Field({ label, id, error, hint, required, children, wide }) {
  return (
    <div className={`afield${wide ? ' afield--wide' : ''}${error ? ' is-invalid' : ''}`}>
      <label htmlFor={id}>
        {label}
        {required && <span className="afield__req"> *</span>}
      </label>
      {children}
      {error ? (
        <span className="afield__error">{error}</span>
      ) : (
        hint && <span className="afield__hint">{hint}</span>
      )}
    </div>
  )
}

export function Text({ id, ...rest }) {
  return <input id={id} name={id} {...rest} />
}

export function Select({ id, options, placeholder, ...rest }) {
  return (
    <select id={id} name={id} {...rest}>
      {placeholder && <option value="">{placeholder}</option>}
      {options.map((o) =>
        typeof o === 'string' ? (
          <option key={o} value={o}>
            {o}
          </option>
        ) : (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        )
      )}
    </select>
  )
}

export function Textarea({ id, ...rest }) {
  return <textarea id={id} name={id} rows={3} {...rest} />
}

/* -------------------------------------------------------------- chrome */
export function PageHead({ title, subtitle, back, children }) {
  return (
    <div className="apagehead">
      <div>
        {back}
        <h1>{title}</h1>
        {subtitle && <p>{subtitle}</p>}
      </div>
      {children && <div className="apagehead__actions">{children}</div>}
    </div>
  )
}

export function Card({ title, action, children, className = '', pad = true }) {
  return (
    <section className={`acard ${className}`}>
      {(title || action) && (
        <header className="acard__head">
          <h2>{title}</h2>
          {action}
        </header>
      )}
      <div className={pad ? 'acard__body' : ''}>{children}</div>
    </section>
  )
}

export function StatusPill({ value, tone = 'grey' }) {
  return <span className={`pill pill--${tone}`}>{value}</span>
}

export function EmptyState({ icon = 'doc', title, text, action }) {
  return (
    <div className="aempty">
      <span className="aempty__icon">
        <Icon name={icon} size={26} />
      </span>
      <h3>{title}</h3>
      {text && <p>{text}</p>}
      {action}
    </div>
  )
}

export function Stat({ icon, label, value, sub, tone }) {
  return (
    <div className={`astat${tone ? ` astat--${tone}` : ''}`}>
      <span className="astat__icon">
        <Icon name={icon} size={20} />
      </span>
      <div>
        <div className="astat__value">{value}</div>
        <div className="astat__label">{label}</div>
        {sub && <div className="astat__sub">{sub}</div>}
      </div>
    </div>
  )
}

/* --------------------------------------------------------------- modal */
export function Modal({ open, title, onClose, children, footer, wide }) {
  const ref = useRef(null)
  // Held in a ref so the effect below runs on open/close only — if it re-ran on
  // every render it would yank focus back on each keystroke.
  const closeRef = useRef(onClose)
  closeRef.current = onClose

  useEffect(() => {
    if (!open) return undefined
    const onKey = (e) => e.key === 'Escape' && closeRef.current()
    document.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    // First form field, never the header's close button.
    ref.current
      ?.querySelector('.amodal__body input, .amodal__body select, .amodal__body textarea')
      ?.focus()
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [open])

  if (!open) return null

  return (
    <div className="amodal" role="dialog" aria-modal="true" aria-label={title} onMouseDown={onClose}>
      <div
        className={`amodal__box${wide ? ' amodal__box--wide' : ''}`}
        ref={ref}
        onMouseDown={(e) => e.stopPropagation()}
      >
        <header className="amodal__head">
          <h2>{title}</h2>
          <button type="button" className="aicon-btn" onClick={onClose} aria-label="Close">
            <Icon name="close" size={18} strokeWidth={2.2} />
          </button>
        </header>
        <div className="amodal__body">{children}</div>
        {footer && <footer className="amodal__foot">{footer}</footer>}
      </div>
    </div>
  )
}

export function ConfirmButton({ onConfirm, label = 'Delete', question = 'Delete this permanently?', className = 'abtn abtn--danger' }) {
  const [open, setOpen] = useState(false)
  return (
    <>
      <button type="button" className={className} onClick={() => setOpen(true)}>
        <Icon name="close" size={15} strokeWidth={2.4} />
        {label}
      </button>
      <Modal
        open={open}
        title="Please confirm"
        onClose={() => setOpen(false)}
        footer={
          <>
            <button type="button" className="abtn abtn--ghost" onClick={() => setOpen(false)}>
              Cancel
            </button>
            <button
              type="button"
              className="abtn abtn--danger"
              onClick={() => {
                setOpen(false)
                onConfirm()
              }}
            >
              {label}
            </button>
          </>
        }
      >
        <p style={{ margin: 0 }}>{question}</p>
      </Modal>
    </>
  )
}

/* ---------------------------------------------------------------- misc */
export function SearchBox({ value, onChange, placeholder = 'Search…' }) {
  return (
    <div className="asearch">
      <Icon name="ruler" size={16} />
      <input value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} />
      {value && (
        <button type="button" onClick={() => onChange('')} aria-label="Clear search">
          <Icon name="close" size={14} strokeWidth={2.4} />
        </button>
      )}
    </div>
  )
}

export function Toolbar({ children }) {
  return <div className="atoolbar">{children}</div>
}

export function Progress({ value, tone = 'amber' }) {
  return (
    <div className="aprogress" title={`${value}%`}>
      <div className={`aprogress__fill aprogress__fill--${tone}`} style={{ width: `${value}%` }} />
    </div>
  )
}
