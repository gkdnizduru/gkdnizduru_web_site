import { motion, useReducedMotion } from 'framer-motion'
import { Brain, Cpu, ScanFace, Users } from 'lucide-react'
import { pillars } from '../data/profile'
import { useLang } from '../i18n/LanguageContext'
import { Check, Reveal, SectionHeading } from '../components/primitives'

const icons = { perceive: ScanFace, learn: Brain, build: Cpu, lead: Users } as const

export function Pillars() {
  const { t, u } = useLang()
  const reduce = useReducedMotion()
  return (
    <section id="pillars" className="relative py-[clamp(72px,10vw,140px)]" aria-labelledby="pillars-title">
      <div className="wrap">
        <SectionHeading id="pillars-title" title={u('pillarsEyebrow')} sub={u('pillarsSub')} />

        <div className="relative mt-16">
          {/* glow pooling under the cards, as in the reference */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 left-1/2 h-72 w-[80%] -translate-x-1/2 rounded-[50%] bg-[radial-gradient(closest-side,var(--glow),transparent)] blur-2xl"
          />
          <div className="relative grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {pillars.map((p, i) => {
              const Icon = icons[p.id as keyof typeof icons]
              return (
                <Reveal key={p.id} delay={i * 0.08} className="h-full">
                  <motion.article
                    whileHover={reduce ? undefined : { y: -6 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 24 }}
                    className="group relative flex h-full min-h-[300px] flex-col overflow-hidden rounded-[24px] border border-line bg-surface p-6 shadow-[var(--shadow)]"
                  >
                    <div
                      aria-hidden="true"
                      className="absolute -right-16 -top-16 size-44 rounded-full bg-[radial-gradient(closest-side,rgba(155,92,255,.28),transparent)] opacity-0 transition duration-500 group-hover:opacity-100"
                    />
                    <span className="inline-flex w-fit items-center gap-2 rounded-full border border-line bg-surface-2 px-3 py-1.5 text-[13px] font-medium">
                      <Icon size={14} className="text-violet" />
                      {t(p.tag)}
                    </span>
                    <span className="mono absolute right-6 top-7 text-[11px] text-soft">0{i + 1}</span>
                    <h3 className="mt-auto pt-14 text-[22px] font-medium leading-[1.15]">{t(p.title)}</h3>
                    <ul className="mt-5 space-y-2.5">
                      {p.points.map((pt) => (
                        <li key={pt.en} className="flex items-center gap-2.5 text-[14px] text-mute">
                          <Check />
                          {t(pt)}
                        </li>
                      ))}
                    </ul>
                  </motion.article>
                </Reveal>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
