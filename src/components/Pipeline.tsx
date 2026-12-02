import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useState } from 'react'
import type { Stage } from '../data/projects'
import { useLang } from '../i18n/LanguageContext'
import { term } from '../i18n/glossary'

/** Clickable architecture flow. Works on dark panels (tone="panel") and on themed surfaces. */
export function Pipeline({ stages, tone = 'panel', idPrefix }: { stages: Stage[]; tone?: 'panel' | 'surface'; idPrefix: string }) {
  const { t, u, lang } = useLang()
  const reduce = useReducedMotion()
  const [i, setI] = useState(0)
  const dark = tone === 'panel'
  const base = dark ? 'border-white/12 bg-white/[0.03] text-panel-ink' : 'border-line bg-surface text-ink'
  const mute = dark ? 'text-panel-mute' : 'text-mute'

  return (
    <div>
      <div role="tablist" aria-label={u('architecture')} className="relative grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
        {stages.map((s, k) => {
          const active = k === i
          return (
            <button
              key={s.name}
              id={`${idPrefix}-tab-${k}`}
              role="tab"
              aria-selected={active}
              aria-controls={`${idPrefix}-panel`}
              tabIndex={active ? 0 : -1}
              onClick={() => setI(k)}
              onKeyDown={(e) => {
                if (e.key === 'ArrowRight') setI((k + 1) % stages.length)
                if (e.key === 'ArrowLeft') setI((k - 1 + stages.length) % stages.length)
              }}
              className={`relative rounded-2xl border p-3 text-left transition ${base} ${active ? '' : 'opacity-75 hover:opacity-100'}`}
            >
              {active && (
                <motion.span
                  layoutId={`${idPrefix}-glow`}
                  className="gradient-border absolute inset-0 rounded-2xl"
                  transition={{ type: 'spring', stiffness: 400, damping: 34 }}
                  aria-hidden="true"
                />
              )}
              <span className={`mono block text-[10.5px] ${mute}`}>
                {u('stage')} {String(k + 1).padStart(2, '0')}
              </span>
              <span className="mt-1 block text-[14.5px] font-medium leading-tight">{term(s.name, lang)}</span>
              {k < stages.length - 1 && (
                <span aria-hidden="true" className="absolute -right-2 top-1/2 z-10 hidden h-px w-2 bg-gradient-to-r from-violet to-magenta lg:block" />
              )}
            </button>
          )
        })}
      </div>
      <div id={`${idPrefix}-panel`} role="tabpanel" aria-labelledby={`${idPrefix}-tab-${i}`} className="mt-3 min-h-[64px]">
        <AnimatePresence mode="wait">
          <motion.p
            key={i + lang}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: reduce ? 0 : 0.25 }}
            className={`text-[15px] leading-relaxed ${mute}`}
          >
            <span className={dark ? 'text-panel-ink' : 'text-ink'}>{term(stages[i].name, lang)} — </span>
            {t(stages[i].detail)}
          </motion.p>
        </AnimatePresence>
      </div>
    </div>
  )
}
