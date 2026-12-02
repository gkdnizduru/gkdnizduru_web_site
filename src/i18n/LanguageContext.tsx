import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { ui, type UIKey } from './ui'

export type Lang = 'en' | 'tr'
/** A bilingual string. Every piece of visible content is authored in both languages. */
export type L = { en: string; tr: string }

type Ctx = {
  lang: Lang
  setLang: (l: Lang) => void
  /** translate a bilingual content value */
  t: (v: L) => string
  /** translate an interface string by key */
  u: (k: UIKey) => string
}

const LanguageContext = createContext<Ctx | null>(null)

function initialLang(): Lang {
  try {
    const s = localStorage.getItem('gd-lang')
    if (s === 'en' || s === 'tr') return s
  } catch {
    /* storage unavailable */
  }
  return 'tr'
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(initialLang)

  useEffect(() => {
    document.documentElement.lang = lang
    document.title =
      lang === 'tr'
        ? 'Gökdeniz Duru — Bilgisayar Mühendisi · Yapay Zekâ & Bilgisayarlı Görü'
        : 'Gökdeniz Duru — Computer Engineer · AI & Computer Vision'
    const meta = document.querySelector('meta[name="description"]')
    meta?.setAttribute('content', ui.metaDescription[lang])
  }, [lang])

  const setLang = useCallback((l: Lang) => {
    setLangState(l)
    try {
      localStorage.setItem('gd-lang', l)
    } catch {
      /* ignore */
    }
  }, [])

  const value = useMemo<Ctx>(
    () => ({
      lang,
      setLang,
      t: (v) => v[lang],
      u: (k) => ui[k][lang],
    }),
    [lang, setLang],
  )

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useLang() {
  const c = useContext(LanguageContext)
  if (!c) throw new Error('useLang must be used inside LanguageProvider')
  return c
}
