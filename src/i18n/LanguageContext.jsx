import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { languages, strings } from './strings.js'

const STORAGE_KEY = 'gharkam.lang'
const LanguageContext = createContext(null)

function readInitial() {
  if (typeof window === 'undefined') return 'en'
  const saved = window.localStorage.getItem(STORAGE_KEY)
  if (saved && languages.some((l) => l.code === saved)) return saved
  // Fall back to the browser's language when we support it (hi, mr).
  const browser = navigator.language?.toLowerCase().split('-')[0]
  return languages.some((l) => l.code === browser) ? browser : 'en'
}

function fill(template, vars) {
  if (!vars) return template
  return template.replace(/\{(\w+)\}/g, (m, key) => (key in vars ? String(vars[key]) : m))
}

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(readInitial)

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, lang)
    document.documentElement.lang = lang
  }, [lang])

  /** t('nav.home') — look up a UI label, with optional {placeholder} values. */
  const t = useCallback(
    (key, vars) => {
      const entry = strings[key]
      if (!entry) return key
      return fill(entry[lang] ?? entry.en, vars)
    },
    [lang]
  )

  /** tr({ en, gu }) — resolve a bilingual content value from src/data/site.js. */
  const tr = useCallback(
    (value) => {
      if (value == null) return ''
      if (typeof value === 'string' || typeof value === 'number') return value
      if (Array.isArray(value)) return value.map((v) => (typeof v === 'string' ? v : v[lang] ?? v.en))
      return value[lang] ?? value.en ?? ''
    },
    [lang]
  )

  const value = useMemo(() => ({ lang, setLang, t, tr, languages }), [lang, t, tr])

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useLang() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLang must be used inside <LanguageProvider>')
  return ctx
}
