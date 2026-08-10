/** Eyebrow + heading + lead paragraph. Callers pass already-translated strings. */
export default function SectionHead({ eyebrow, title, text, center = false, children }) {
  return (
    <div className={`sec-head${center ? ' center' : ''}`}>
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      {title && <h2>{title}</h2>}
      {text && <p>{text}</p>}
      {children}
    </div>
  )
}
