import { Children, useCallback, useEffect, useRef, useState } from 'react'
import Icon from './Icon.jsx'
import { useLang } from '../i18n/LanguageContext.jsx'

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

/**
 * Generic carousel used for the hero, testimonials and project galleries.
 *
 * perView: { base, sm, md, lg } — how many slides are visible at each width.
 * autoplay: ms between advances (0 = off). Pauses on hover, focus and when the
 * tab is hidden, and never runs for visitors who ask for reduced motion.
 */
export default function Slider({
  children,
  perView = { base: 1 },
  autoplay = 0,
  loop = true,
  arrows = true,
  dots = true,
  gap = 20,
  className = '',
  ariaLabel,
}) {
  const { t } = useLang()
  const slides = Children.toArray(children)
  const count = slides.length

  const [visible, setVisible] = useState(perView.base ?? 1)
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const trackRef = useRef(null)
  const drag = useRef(null)

  /* ---------------------------------------------- responsive slides-per-view */
  useEffect(() => {
    const compute = () => {
      const w = window.innerWidth
      const next =
        (w >= 1100 && perView.lg) ||
        (w >= 820 && (perView.md ?? perView.lg)) ||
        (w >= 560 && (perView.sm ?? perView.md ?? perView.lg)) ||
        perView.base ||
        1
      setVisible(Math.min(next, count || 1))
    }
    compute()
    window.addEventListener('resize', compute)
    return () => window.removeEventListener('resize', compute)
  }, [perView.base, perView.sm, perView.md, perView.lg, count])

  const maxIndex = Math.max(0, count - visible)
  useEffect(() => {
    setIndex((i) => Math.min(i, maxIndex))
  }, [maxIndex])

  const go = useCallback(
    (next) => {
      if (next < 0) setIndex(loop ? maxIndex : 0)
      else if (next > maxIndex) setIndex(loop ? 0 : maxIndex)
      else setIndex(next)
    },
    [loop, maxIndex]
  )

  const prev = useCallback(() => go(index - 1), [go, index])
  const next = useCallback(() => go(index + 1), [go, index])

  /* -------------------------------------------------------------- autoplay */
  useEffect(() => {
    if (!autoplay || paused || maxIndex === 0 || prefersReducedMotion()) return
    const id = setInterval(() => setIndex((i) => (i >= maxIndex ? 0 : i + 1)), autoplay)
    return () => clearInterval(id)
  }, [autoplay, paused, maxIndex])

  useEffect(() => {
    const onVisibility = () => setPaused(document.hidden)
    document.addEventListener('visibilitychange', onVisibility)
    return () => document.removeEventListener('visibilitychange', onVisibility)
  }, [])

  /* ------------------------------------------------------- pointer dragging */
  const onPointerDown = (e) => {
    drag.current = { x: e.clientX, moved: false }
    setPaused(true)
  }
  const onPointerMove = (e) => {
    if (!drag.current) return
    if (Math.abs(e.clientX - drag.current.x) > 8) drag.current.moved = true
  }
  const onPointerUp = (e) => {
    if (!drag.current) return
    const dx = e.clientX - drag.current.x
    if (dx < -45) next()
    else if (dx > 45) prev()
    drag.current = null
    setPaused(false)
  }

  const onKeyDown = (e) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault()
      next()
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault()
      prev()
    }
  }

  if (!count) return null

  const showControls = maxIndex > 0
  const slideBasis = `calc(${100 / visible}% - ${((visible - 1) * gap) / visible}px)`

  return (
    <div
      className={`slider${className ? ` ${className}` : ''}`}
      role="group"
      aria-roledescription="carousel"
      aria-label={ariaLabel}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onKeyDown={onKeyDown}
      tabIndex={-1}
    >
      <div
        className="slider__viewport"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={() => (drag.current = null)}
      >
        <div
          ref={trackRef}
          className="slider__track"
          style={{
            gap: `${gap}px`,
            transform: `translate3d(calc(${-index} * (${slideBasis} + ${gap}px)), 0, 0)`,
          }}
        >
          {slides.map((slide, i) => (
            <div
              className="slider__slide"
              key={i}
              style={{ flex: `0 0 ${slideBasis}` }}
              aria-hidden={i < index || i >= index + visible}
            >
              {slide}
            </div>
          ))}
        </div>
      </div>

      {showControls && arrows && (
        <>
          <button
            type="button"
            className="slider__arrow slider__arrow--prev"
            onClick={prev}
            aria-label={t('slider.prev')}
          >
            <Icon name="arrow" size={20} strokeWidth={2.2} style={{ transform: 'rotate(180deg)' }} />
          </button>
          <button
            type="button"
            className="slider__arrow slider__arrow--next"
            onClick={next}
            aria-label={t('slider.next')}
          >
            <Icon name="arrow" size={20} strokeWidth={2.2} />
          </button>
        </>
      )}

      {showControls && dots && (
        <div className="slider__dots">
          {Array.from({ length: maxIndex + 1 }, (_, i) => (
            <button
              type="button"
              key={i}
              className={`slider__dot${i === index ? ' is-active' : ''}`}
              onClick={() => setIndex(i)}
              aria-label={t('slider.goto', { n: i + 1 })}
              aria-current={i === index}
            />
          ))}
        </div>
      )}
    </div>
  )
}
