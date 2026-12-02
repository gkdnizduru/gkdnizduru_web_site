import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import type { ReactNode } from 'react'
import { projects, type Project } from '../data/projects'
import { useLang } from '../i18n/LanguageContext'
import { useOverlay } from '../lib/overlay'
import { Pipeline } from '../components/Pipeline'
import { Reveal, SectionHeading } from '../components/primitives'
import { ProjectVisual } from '../visuals/ProjectVisuals'
import { term } from '../i18n/glossary'

const byId = (id: string) => projects.find((p) => p.id === id)!

function Chips({ items, dark = false }: { items: string[]; dark?: boolean }) {
  const { lang } = useLang()
  return (
    <ul className="flex flex-wrap gap-1.5">
      {items.map((s) => (
        <li
          key={s}
          className={`mono rounded-full border px-2.5 py-1 text-[11.5px] ${dark ? 'border-white/12 bg-white/[0.04] text-panel-mute' : 'border-line bg-surface-2 text-mute'}`}
        >
          {term(s, lang)}
        </li>
      ))}
    </ul>
  )
}

/** Card with a stretched button: the whole surface opens the case study, content stays semantic. */
function CardShell({ p, children, className = '' }: { p: Project; children: ReactNode; className?: string }) {
  const { openProject } = useOverlay()
  const { t, u } = useLang()
  const reduce = useReducedMotion()
  return (
    <motion.article
      data-cursor={u('cursorOpen')}
      whileHover={reduce ? undefined : { y: -6 }}
      transition={{ type: 'spring', stiffness: 300, damping: 26 }}
      className={`group relative h-full w-full cursor-pointer overflow-hidden rounded-[28px] border border-line bg-surface shadow-[var(--shadow)] transition-colors hover:border-line-2 ${className}`}
    >
      {children}
      <button
        type="button"
        onClick={() => openProject(p.id)}
        aria-label={`${u('openCase')}: ${t(p.title)}`}
        className="absolute inset-0 z-[5] rounded-[28px] focus-visible:outline-offset-[-3px]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-5 top-5 z-10 grid size-10 place-items-center rounded-full bg-white text-navy opacity-0 shadow-lg transition duration-300 group-focus-within:opacity-100 group-hover:opacity-100"
      >
        <ArrowUpRight size={18} />
      </span>
    </motion.article>
  )
}

function Meta({ p }: { p: Project }) {
  const { t } = useLang()
  return (
    <div className="mono flex flex-wrap items-center gap-x-3 gap-y-1 text-[11.5px] text-soft">
      <span className="text-violet">{t(p.kicker)}</span>
      <span aria-hidden="true">·</span>
      <span>{t(p.period)}</span>
    </div>
  )
}

export function Projects() {
  const { t, u } = useLang()
  const { openProject } = useOverlay()
  const face = byId('face-attendance')
  const ugv = byId('ugv')
  const radar = byId('celikkubbe')
  const fire = byId('forest-fire')
  const shop = byId('ecommerce')
  const blog = byId('law-blog')

  return (
    <section id="work" className="relative py-[clamp(72px,10vw,140px)]" aria-labelledby="work-title">
      <div className="wrap">
        <SectionHeading id="work-title" title={u('workEyebrow')} sub={u('workSub')} />

        {/* Featured: dark panel with the face pipeline, like the reference's dark explainer block */}
        <Reveal className="mt-16">
          <article className="noise relative overflow-hidden rounded-[32px] bg-panel p-5 text-panel-ink sm:p-8 lg:p-10" aria-labelledby="feat-title">
            <div aria-hidden="true" className="pointer-events-none absolute -left-40 -top-40 size-[520px] rounded-full bg-[radial-gradient(closest-side,rgba(123,61,255,.35),transparent)]" />
            <div className="relative grid gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-12">
              <div className="flex flex-col">
                <span className="inline-flex w-fit items-center gap-2 rounded-full border border-white/12 bg-white/[0.05] px-3 py-1.5 text-[13px]">
                  <span className="size-1.5 rounded-full bg-signal" /> {u('featured')}
                </span>
                <div className="mono mt-6 text-[12px] text-[#c8b6ff]">{t(face.kicker)}</div>
                <h3 id="feat-title" className="mt-2 text-[clamp(28px,3.4vw,44px)] font-medium leading-[1.05]">
                  {t(face.title)}
                </h3>
                <p className="mt-4 max-w-xl text-[16.5px] leading-relaxed text-panel-mute">{t(face.summary)}</p>
                <ul className="mt-6 space-y-3 border-l border-white/12 pl-5">
                  {face.badges.map((b) => (
                    <li key={b.en} className="text-[15px]">
                      {t(b)}
                    </li>
                  ))}
                </ul>
                <div className="mt-6">
                  <Chips items={face.stack} dark />
                </div>
                <div className="mt-8 flex flex-wrap gap-3 lg:mt-auto lg:pt-8">
                  <button
                    type="button"
                    onClick={() => openProject(face.id)}
                    className="grad-cta inline-flex h-12 items-center gap-2 rounded-[14px] px-6 text-[15px] font-medium text-white transition hover:brightness-110"
                  >
                    {u('openCase')} <ArrowUpRight size={17} />
                  </button>
                </div>
              </div>
              <div data-cursor={u('cursorDetect')} className="flex">
                <ProjectVisual kind="face" className="aspect-[4/5] w-full lg:aspect-auto lg:min-h-[520px]" />
              </div>
            </div>
            <div className="relative mt-10 border-t border-white/10 pt-8">
              <div className="mono mb-4 flex flex-wrap items-baseline justify-between gap-2 text-[12px] text-panel-mute">
                <span className="uppercase tracking-[0.14em]">{u('architecture')}</span>
                <span>{u('pipelineHint')}</span>
              </div>
              <Pipeline stages={face.architecture!} idPrefix="feat" />
            </div>
          </article>
        </Reveal>

        {/* Row 2: asymmetric pair */}
        <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <CardShell p={ugv}>
              <ProjectVisual kind="ugv" className="m-3 aspect-[16/9] !rounded-[20px]" />
              <div className="p-6 pt-3 sm:p-8 sm:pt-4">
                <Meta p={ugv} />
                <h3 className="mt-2 text-[clamp(24px,2.6vw,32px)] font-medium leading-tight">{t(ugv.title)}</h3>
                <p className="mt-3 max-w-xl text-[15.5px] leading-relaxed text-mute">{t(ugv.summary)}</p>
                <div className="mt-5">
                  <Chips items={ugv.stack} />
                </div>
              </div>
            </CardShell>
          </Reveal>
          <Reveal className="lg:col-span-5" delay={0.08}>
            <CardShell p={radar} className="flex flex-col">
              <div className="p-6 sm:p-8">
                <Meta p={radar} />
                <h3 className="mt-2 text-[clamp(24px,2.6vw,32px)] font-medium leading-tight">{t(radar.title)}</h3>
                <p className="mt-3 text-[15.5px] leading-relaxed text-mute">{t(radar.summary)}</p>
              </div>
              <ProjectVisual kind="radar" className="m-3 mt-auto aspect-[4/3] !rounded-[20px] sm:aspect-square lg:aspect-[5/4]" />
            </CardShell>
          </Reveal>
        </div>

        {/* Row 3: one split card + two compact */}
        <div className="mt-6 grid gap-6 md:grid-cols-2 xl:grid-cols-12">
          <Reveal className="md:col-span-2 xl:col-span-6">
            <CardShell p={fire}>
              <div className="grid h-full sm:grid-cols-2">
                <div className="flex flex-col p-6 sm:p-8">
                  <Meta p={fire} />
                  <h3 className="mt-2 text-[26px] font-medium leading-tight">{t(fire.title)}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-mute">{t(fire.summary)}</p>
                  <div className="mt-auto pt-5">
                    <Chips items={fire.stack.slice(0, 3)} />
                  </div>
                </div>
                <ProjectVisual kind="risk" className="m-3 !rounded-[20px]" />
              </div>
            </CardShell>
          </Reveal>
          {[shop, blog].map((p, i) => (
            <Reveal key={p.id} className="xl:col-span-3" delay={0.08 * (i + 1)}>
              <CardShell p={p}>
                <ProjectVisual kind={p.visual} className="m-3 aspect-[4/3] !rounded-[20px]" />
                <div className="p-6 pt-2">
                  <Meta p={p} />
                  <h3 className="mt-2 text-[20px] font-medium leading-tight">{t(p.title)}</h3>
                  <p className="mt-2 text-[14.5px] leading-relaxed text-mute">{t(p.summary)}</p>
                  <div className="mt-4">
                    <Chips items={p.stack} />
                  </div>
                </div>
              </CardShell>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
