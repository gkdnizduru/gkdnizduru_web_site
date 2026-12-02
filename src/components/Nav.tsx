import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Menu, Moon, Sun, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useLang } from '../i18n/LanguageContext'
import type { UIKey } from '../i18n/ui'
import { useTheme } from '../lib/theme'
import { Ring } from './primitives'

const NAV: { id: string; key: UIKey }[] = [
  { id: 'about', key: 'navAbout' },
  { id: 'journey', key: 'navJourney' },
  { id: 'work', key: 'navWork' },
  { id: 'skills', key: 'navSkills' },
  { id: 'certificates', key: 'navCerts' },
]

function useActiveSection(ids: string[]) {
  const [active, setActive] = useState('')
  useEffect(() => {
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[]
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id))
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [ids])
  return active
}

const ids = [...NAV.map((n) => n.id), 'contact']

export function Nav() {
  const { u, lang, setLang } = useLang()
  const { theme, toggle } = useTheme()
  const reduce = useReducedMotion()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const active = useActiveSection(ids)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open])

  const iconBtn =
    'grid size-9 shrink-0 place-items-center rounded-xl text-navy min-[360px]:size-10 transition hover:bg-[#f1eefb] focus-visible:outline-2 focus-visible:outline-violet'

  return (
    <>
      <a
        href="#main"
        className="fixed left-4 top-4 z-[100] -translate-y-24 rounded-xl bg-white px-4 py-3 text-navy shadow-lg transition focus:translate-y-0"
      >
        {u('skip')}
      </a>
      <motion.header
        className="fixed inset-x-0 top-3 z-50 px-3 sm:top-4"
        initial={reduce ? false : { y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
      >
        <nav
          aria-label="Primary"
          className={`mx-auto flex h-[56px] max-w-[1120px] items-center gap-1 rounded-[18px] bg-white pl-3 pr-1.5 sm:h-[58px] sm:gap-2 sm:pl-4 sm:pr-2 text-navy transition-shadow duration-500 ${
            scrolled ? 'shadow-[0_18px_50px_-20px_rgba(20,8,70,.45)] ring-1 ring-black/5' : 'shadow-[0_10px_40px_-24px_rgba(20,8,70,.4)]'
          }`}
        >
          <a href="#top" className="mr-auto flex min-w-0 items-center gap-2 rounded-lg py-1 pr-1 text-[15px] font-medium min-[360px]:text-[16px] sm:gap-2.5 sm:pr-2 sm:text-[17px]" aria-label={u('home')}>
            <Ring size={24} stroke={3.4} className="shrink-0" />
            <span className="truncate whitespace-nowrap tracking-[-0.02em]">Gökdeniz Duru</span>
          </a>

          <ul className="hidden items-center gap-0.5 lg:flex">
            {NAV.map((n) => (
              <li key={n.id}>
                <a
                  href={`#${n.id}`}
                  aria-current={active === n.id ? 'true' : undefined}
                  className="relative rounded-lg px-3 py-2 text-[14px] text-navy/80 transition hover:text-navy"
                >
                  {active === n.id && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 rounded-lg bg-[#f1eefb]"
                      transition={{ type: 'spring', stiffness: 400, damping: 34 }}
                    />
                  )}
                  <span className="relative">{u(n.key)}</span>
                </a>
              </li>
            ))}
          </ul>

          <div className="flex shrink-0 items-center gap-0.5 sm:ml-1 sm:gap-1">
            <button
              type="button"
              className="mono flex h-10 items-center whitespace-nowrap rounded-xl px-1.5 text-[12px] min-[360px]:px-2.5 min-[360px]:text-[12.5px] font-medium text-navy transition hover:bg-[#f1eefb]"
              onClick={() => setLang(lang === 'en' ? 'tr' : 'en')}
              aria-label={u('langSwitch')}
              title={u('langSwitch')}
            >
              <span className={lang === 'en' ? 'text-navy' : 'text-navy/35'}>EN</span>
              <span className="mx-1 text-navy/25">/</span>
              <span className={lang === 'tr' ? 'text-navy' : 'text-navy/35'}>TR</span>
            </button>
            <button
              type="button"
              className={iconBtn}
              onClick={toggle}
              aria-label={theme === 'dark' ? u('themeToLight') : u('themeToDark')}
              title={theme === 'dark' ? u('themeToLight') : u('themeToDark')}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={theme}
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.25 }}
                >
                  {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
                </motion.span>
              </AnimatePresence>
            </button>
            <a
              href="#contact"
              className="grad-cta ml-1 hidden h-[42px] items-center rounded-[12px] px-6 text-[14px] font-medium text-white shadow-[0_8px_24px_-8px_rgba(80,60,255,.7)] transition hover:brightness-110 sm:inline-flex"
            >
              {u('navContact')}
            </a>
            <button
              type="button"
              className={`${iconBtn} lg:hidden`}
              onClick={() => setOpen(true)}
              aria-label={u('openMenu')}
              aria-expanded={open}
              aria-controls="mobile-menu"
            >
              <Menu size={20} />
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label={u('menu')}
            className="fixed inset-0 z-[90] flex flex-col overflow-y-auto overscroll-contain bg-[#0f0c1a] px-6 pb-10 pt-5 text-white lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <div className="beam beam-l opacity-60" aria-hidden="true" />
            <div className="relative flex items-center justify-between">
              <span className="flex items-center gap-2.5 text-[17px] font-medium">
                <Ring size={24} stroke={3.4} /> Gökdeniz Duru
              </span>
              <button
                type="button"
                className="grid size-11 place-items-center rounded-xl border border-white/15"
                onClick={() => setOpen(false)}
                aria-label={u('closeMenu')}
                autoFocus
              >
                <X size={20} />
              </button>
            </div>
            <ul className="relative mt-12 flex flex-col gap-1">
              {[...NAV, { id: 'contact', key: 'navContact' as UIKey }].map((n, i) => (
                <motion.li
                  key={n.id}
                  initial={reduce ? false : { opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.04 * i + 0.05 }}
                >
                  <a
                    href={`#${n.id}`}
                    onClick={(e) => {
                      e.preventDefault()
                      setOpen(false)
                      // wait for the scroll lock to be released before jumping
                      requestAnimationFrame(() =>
                        requestAnimationFrame(() => {
                          document.getElementById(n.id)?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' })
                          history.replaceState(null, '', `#${n.id}`)
                        }),
                      )
                    }}
                    className="flex items-baseline gap-4 border-b border-white/10 py-4 text-[30px] font-medium tracking-[-0.03em] [@media(max-height:500px)]:py-2.5 [@media(max-height:500px)]:text-[24px]"
                  >
                    <span className="mono text-[12px] text-white/40">0{i + 1}</span>
                    <span className={active === n.id ? 'grad-text' : ''}>{u(n.key)}</span>
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
