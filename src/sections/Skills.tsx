import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Award, Briefcase, FolderGit2 } from 'lucide-react'
import { useState } from 'react'
import { certificates } from '../data/certificates'
import { experience } from '../data/experience'
import { projects } from '../data/projects'
import { skillGroups, softSkills } from '../data/skills'
import { useLang, type L } from '../i18n/LanguageContext'
import { useOverlay } from '../lib/overlay'
import { Reveal, SectionHeading } from '../components/primitives'
import { term } from '../i18n/glossary'

type Ev = { kind: 'p' | 'e' | 'c'; id: string; label: L; sub: L }

function resolve(ref: string): Ev | null {
  const [kind, id] = ref.split(':') as ['p' | 'e' | 'c', string]
  if (kind === 'p') {
    const p = projects.find((x) => x.id === id)
    return p ? { kind, id, label: p.title, sub: p.kicker } : null
  }
  if (kind === 'e') {
    const e = experience.find((x) => x.id === id)
    return e ? { kind, id, label: e.role, sub: e.org } : null
  }
  const c = certificates.find((x) => x.id === id)
  return c ? { kind, id, label: c.title, sub: c.issuer } : null
}

/** Layered sine lines, a calm echo of the reference's ribbon. */
function Ribbon() {
  const reduce = useReducedMotion()
  const lines = Array.from({ length: 22 }, (_, i) => i)
  return (
    <svg viewBox="0 0 1200 140" preserveAspectRatio="none" className="h-[110px] w-full" aria-hidden="true">
      <defs>
        <linearGradient id="rib" x1="0" x2="1">
          <stop offset="0" stopColor="#3D8BFF" />
          <stop offset=".4" stopColor="#9B5CFF" />
          <stop offset=".7" stopColor="#E64FC4" />
          <stop offset="1" stopColor="#FF9A3D" />
        </linearGradient>
      </defs>
      {lines.map((i) => (
        <motion.path
          key={i}
          d={`M0 ${80 + i * 0.8} C 200 ${20 + i * 2.2}, 380 ${130 - i}, 600 ${70 + i * 0.6} S 1000 ${10 + i * 2.4}, 1200 ${60 + i}`}
          fill="none"
          stroke="url(#rib)"
          strokeWidth="0.8"
          strokeOpacity={0.25 + (i / lines.length) * 0.5}
          initial={reduce ? false : { pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.8, delay: i * 0.03, ease: [0.22, 1, 0.36, 1] }}
        />
      ))}
    </svg>
  )
}

export function Skills() {
  const { t, u, lang } = useLang()
  const { openProject, openCert } = useOverlay()
  const reduce = useReducedMotion()
  const [skill, setSkill] = useState<string>('YOLO')

  const current = skillGroups.flatMap((g) => g.skills).find((s) => s.name === skill)
  const evidence = (current?.evidence.map(resolve).filter(Boolean) ?? []) as Ev[]

  const go = (e: Ev) => {
    if (e.kind === 'p') openProject(e.id)
    else if (e.kind === 'c') openCert(e.id)
    else document.getElementById('journey')?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' })
  }
  const Icon = { p: FolderGit2, e: Briefcase, c: Award }

  return (
    <section id="skills" className="relative overflow-hidden bg-bg-2 py-[clamp(72px,10vw,140px)]" aria-labelledby="skills-title">
      <div className="wrap">
        <SectionHeading id="skills-title" title={u('skillsEyebrow')} sub={u('skillsSub')} />

        <div className="mt-14 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 xl:grid-cols-6">
          {skillGroups.map((g, gi) => (
            <Reveal key={g.id} delay={gi * 0.05} className={`relative ${['xl:mt-0', 'xl:mt-7', 'xl:mt-2', 'xl:mt-9', 'xl:mt-3.5', 'xl:mt-6'][gi]}`}>
              <h3 className="relative z-10 inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1.5 text-[13.5px] font-medium shadow-[var(--shadow)]">
                <span className="size-2 rounded-full grad-ring" />
                {t(g.title)}
              </h3>
              <div className="absolute bottom-0 left-[18px] top-8 w-px bg-gradient-to-b from-violet/70 via-magenta/40 to-transparent" aria-hidden="true" />
              <ul className="mt-3 space-y-1 pl-8">
                {g.skills.map((s) => {
                  const active = s.name === skill
                  return (
                    <li key={s.name}>
                      <button
                        type="button"
                        aria-pressed={active}
                        onClick={() => setSkill(s.name)}
                        className={`relative w-full rounded-lg px-2 py-1.5 text-left text-[14.5px] transition ${
                          active ? 'text-ink' : 'text-mute hover:text-ink'
                        }`}
                      >
                        {active && <motion.span layoutId="skill-pill" className="absolute inset-0 rounded-lg bg-surface shadow-[var(--shadow)] ring-1 ring-line-2" />}
                        <span className="relative flex items-center justify-between gap-2">
                          {term(s.name, lang)}
                          {s.evidence.length > 0 && <span className="mono text-[10.5px] text-soft">{s.evidence.length}</span>}
                        </span>
                      </button>
                    </li>
                  )
                })}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>

      <Ribbon />

      <div className="wrap">
        <Reveal className="card mx-auto -mt-6 max-w-4xl p-6 sm:p-8" aria-live="polite">
          <div className="mono text-[11px] uppercase tracking-[0.14em] text-soft">{u('evidence')}</div>
          <AnimatePresence mode="wait">
            <motion.div
              key={skill + lang}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: reduce ? 0 : 0.25 }}
            >
              <div className="mt-2 text-[28px] font-medium tracking-[-0.03em]">
                <span className="grad-text">{term(skill, lang)}</span>
              </div>
              {evidence.length ? (
                <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                  {evidence.map((e) => {
                    const I = Icon[e.kind]
                    return (
                      <li key={e.kind + e.id}>
                        <button
                          type="button"
                          onClick={() => go(e)}
                          className="flex w-full items-start gap-3 rounded-xl border border-line bg-surface-2 p-3 text-left transition hover:border-line-2 hover:bg-surface"
                        >
                          <I size={16} className="mt-0.5 shrink-0 text-violet" />
                          <span className="min-w-0">
                            <span className="block text-[14.5px] leading-snug">{t(e.label)}</span>
                            <span className="block truncate text-[12.5px] text-soft">{t(e.sub)}</span>
                          </span>
                        </button>
                      </li>
                    )
                  })}
                </ul>
              ) : (
                <p className="mt-3 text-[15px] text-mute">{u('evidenceEmpty')}</p>
              )}
            </motion.div>
          </AnimatePresence>
        </Reveal>

        <Reveal className="mt-14">
          <h3 className="mono text-center text-[11px] uppercase tracking-[0.14em] text-soft">{u('softSkills')}</h3>
          <ul className="mx-auto mt-4 flex max-w-4xl flex-wrap justify-center gap-2">
            {softSkills.map((s) => (
              <li key={s.en} className="rounded-full border border-line bg-surface px-3.5 py-1.5 text-[14px] text-mute">
                {t(s)}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
