import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from 'framer-motion'
import { MapPin } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { experience, expCategories, type ExpCategory, type Experience } from '../data/experience'
import { useLang } from '../i18n/LanguageContext'
import { durationMonths, fmtMonth, monthIndex, thisMonth } from '../lib/dates'
import { Reveal, SectionHeading, Tag } from '../components/primitives'
import { term } from '../i18n/glossary'

const colorOf = (c: ExpCategory) => expCategories.find((x) => x.id === c)!.color

function useWide() {
  const [wide, setWide] = useState(() => window.matchMedia('(min-width: 1024px)').matches)
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)')
    const f = () => setWide(mq.matches)
    mq.addEventListener('change', f)
    return () => mq.removeEventListener('change', f)
  }, [])
  return wide
}

function Detail({ e }: { e: Experience }) {
  const { t, u, lang } = useLang()
  const months = durationMonths(e.start, e.end)
  return (
    <div>
      <div className="flex flex-wrap items-center gap-2">
        <span className="size-2.5 rounded-full" style={{ background: colorOf(e.category) }} />
        <span className="mono text-[12px] text-mute">
          {fmtMonth(e.start, lang)} — {e.end ? fmtMonth(e.end, lang) : u('present')} · {months} {months === 1 ? u('month') : u('months')}
        </span>
        {!e.end && <span className="rounded-full bg-signal px-2 py-0.5 text-[11px] font-medium text-white">{u('now')}</span>}
      </div>
      <h3 className="mt-3 text-[24px] font-medium leading-tight">{t(e.role)}</h3>
      <p className="mt-1 text-[15px] text-mute">
        {t(e.org)}
        {e.location && (
          <span className="ml-2 inline-flex items-center gap-1 text-soft">
            <MapPin size={13} /> {t(e.location)}
          </span>
        )}
      </p>
      <ul className="mt-5 space-y-3">
        {e.points.map((p) => (
          <li key={p.en} className="relative pl-5 text-[15px] leading-relaxed">
            <span className="absolute left-0 top-[0.6em] size-2 rounded-[2px] border-2" style={{ borderColor: colorOf(e.category) }} />
            {t(p)}
          </li>
        ))}
      </ul>
      <div className="mt-5 flex flex-wrap gap-1.5">
        {e.tags.map((g) => (
          <Tag key={g}>{term(g, lang)}</Tag>
        ))}
      </div>
    </div>
  )
}

export function Journey() {
  const { t, u, lang } = useLang()
  const reduce = useReducedMotion()
  const wide = useWide()
  const [filter, setFilter] = useState<ExpCategory | 'all'>('all')
  const [picked, setSelected] = useState<string>(experience[0].id)

  const list = useMemo(() => experience.filter((e) => filter === 'all' || e.category === filter), [filter])
  // if the filter hides the picked role, fall back to the first visible one
  const selected = list.some((e) => e.id === picked) ? picked : (list[0]?.id ?? picked)

  const start = monthIndex('2024-06')
  const end = monthIndex(thisMonth()) + 1
  const span = end - start
  const years = [2025, 2026].map((y) => ({ y, left: ((monthIndex(`${y}-01`) - start) / span) * 100 }))
  const pos = (e: Experience) => {
    const s = monthIndex(e.start) - start
    const f = monthIndex(e.end ?? thisMonth()) - start + 1
    return { left: `${(s / span) * 100}%`, width: `${((f - s) / span) * 100}%` }
  }
  const current = experience.find((e) => e.id === selected)

  return (
    <section id="journey" className="relative py-[clamp(72px,10vw,140px)]" aria-labelledby="journey-title">
      <div className="wrap">
        <SectionHeading id="journey-title" title={u('journeyEyebrow')} sub={u('journeySub')} />

        <Reveal className="mt-10 flex flex-wrap justify-center gap-2" role="group" aria-label={u('journeyEyebrow')}>
          <LayoutGroup id="exp-filter">
            {expCategories.map((c) => (
              <button
                key={c.id}
                type="button"
                aria-pressed={filter === c.id}
                onClick={() => setFilter(c.id)}
                className={`relative inline-flex h-10 items-center gap-2 rounded-full border px-4 text-[14px] transition ${
                  filter === c.id ? 'border-transparent text-white' : 'border-line bg-surface text-mute hover:text-ink'
                }`}
              >
                {filter === c.id && <motion.span layoutId="exp-chip" className="grad-cta absolute inset-0 rounded-full" transition={{ type: 'spring', stiffness: 400, damping: 34 }} />}
                {c.id !== 'all' && <span className="relative size-2 rounded-full" style={{ background: c.color }} />}
                <span className="relative">{t(c.label)}</span>
              </button>
            ))}
          </LayoutGroup>
        </Reveal>

        <div className="mt-10 grid gap-6 lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)]">
          <Reveal className="card relative overflow-hidden p-4 sm:p-6">
            {/* axis */}
            <div className="relative mx-2 mb-3 h-6 lg:ml-[244px]" aria-hidden="true">
              <span className="mono absolute left-0 hidden text-[11px] text-soft sm:inline">{fmtMonth('2024-06', lang)}</span>
              {years.map((y) => (
                <span key={y.y} className="mono absolute -translate-x-1/2 text-[11px] text-soft" style={{ left: `${y.left}%` }}>
                  {y.y}
                </span>
              ))}
              <span className="mono absolute right-0 text-[11px] text-violet">{u('now')}</span>
            </div>
            <div className="relative">
              {/* year gridlines */}
              <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-2 hidden lg:left-[244px] lg:block">
                {years.map((y) => (
                  <span key={y.y} className="absolute inset-y-0 w-px bg-line" style={{ left: `${y.left}%` }} />
                ))}
              </div>
            <ul className="relative">
              <AnimatePresence initial={false}>
                {list.map((e) => {
                  const active = e.id === selected
                  const p = pos(e)
                  return (
                    <motion.li
                      key={e.id}
                      layout={!reduce}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <button
                        type="button"
                        onClick={() => setSelected(e.id)}
                        aria-expanded={!wide ? active : undefined}
                        aria-pressed={wide ? active : undefined}
                        className={`group relative grid w-full items-center gap-1.5 rounded-xl px-2 py-2.5 text-left transition lg:grid-cols-[228px_1fr] lg:gap-2 ${
                          active ? 'bg-surface-2' : 'hover:bg-surface-2/60'
                        }`}
                      >
                        <span className="min-w-0">
                          <span className="block truncate text-[14.5px] font-medium">{t(e.role)}</span>
                          <span className="block truncate text-[12.5px] text-soft">{t(e.org)}</span>
                        </span>
                        <span className="relative block h-7">
                          <motion.span
                            className="absolute top-1/2 h-[10px] -translate-y-1/2 rounded-full"
                            style={{ ...p, background: colorOf(e.category), boxShadow: active ? `0 0 0 3px var(--surface-2), 0 0 22px ${colorOf(e.category)}` : undefined }}
                            initial={reduce ? false : { scaleX: 0, originX: 0 }}
                            whileInView={{ scaleX: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                          />
                          {!e.end && (
                            <span
                              className="absolute top-1/2 size-2.5 -translate-y-1/2 animate-[pulse-dot_1.6s_ease-in-out_infinite] rounded-full bg-white"
                              style={{ left: `calc(${p.left} + ${p.width} - 6px)` }}
                            />
                          )}
                        </span>
                      </button>
                      <AnimatePresence initial={false}>
                        {!wide && active && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: reduce ? 0 : 0.35 }}
                            className="overflow-hidden"
                          >
                            <div className="px-2 pb-5 pt-3">
                              <Detail e={e} />
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.li>
                  )
                })}
              </AnimatePresence>
            </ul>
            </div>
          </Reveal>

          {wide && current && (
            <Reveal delay={0.1}>
              <div className="card sticky top-28 overflow-hidden p-7" aria-live="polite">
                <div className="grad-line absolute inset-x-0 top-0 h-[3px]" aria-hidden="true" />
                <div className="mono mb-4 text-[11px] uppercase tracking-[0.14em] text-soft">{u('selectedRole')}</div>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={current.id + lang}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: reduce ? 0 : 0.3 }}
                  >
                    <Detail e={current} />
                  </motion.div>
                </AnimatePresence>
              </div>
            </Reveal>
          )}
        </div>
      </div>
    </section>
  )
}
