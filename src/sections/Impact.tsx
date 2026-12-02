import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { useState } from 'react'
import { impactTabs } from '../data/impact'
import { useLang } from '../i18n/LanguageContext'
import { useOverlay } from '../lib/overlay'
import { Reveal } from '../components/primitives'

/** r = ring diameter as % of the square */
const ORBITS = [
  { r: 44, labels: ['T3', 'GSB'], dur: 38 },
  { r: 66, labels: ['TEKNOFEST', 'TÜBİTAK', 'İKA'], dur: 56 },
  { r: 88, labels: ['Vizyon', 'Şirvanşahlar', 'Çelikkubbe', 'Roketsan'], dur: 80 },
]

/** People network: rings of communities orbiting a shared centre. */
function Constellation({ active }: { active: number }) {
  const reduce = useReducedMotion()
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[460px]" aria-hidden="true">
      <div className="absolute inset-[18%] rounded-full bg-[radial-gradient(closest-side,rgba(123,61,255,.45),transparent)] blur-xl" />
      {ORBITS.map((o, k) => (
        <div
          key={k}
          className={`absolute rounded-full border transition-colors duration-500 ${k === active ? 'border-white/30' : 'border-white/10'}`}
          style={{ inset: `${50 - o.r / 2}%` }}
        >
          <div className="absolute inset-0" style={{ animation: reduce ? undefined : `spin-slow ${o.dur}s linear infinite ${k % 2 ? 'reverse' : ''}` }}>
            {o.labels.map((l, i) => {
              const a = (i / o.labels.length) * Math.PI * 2 + k
              return (
                <span key={l} className="absolute" style={{ left: `${50 + Math.cos(a) * 50}%`, top: `${50 + Math.sin(a) * 50}%` }}>
                  <span
                    className="block -translate-x-1/2 -translate-y-1/2"
                    style={{ animation: reduce ? undefined : `spin-slow ${o.dur}s linear infinite ${k % 2 ? '' : 'reverse'}` }}
                  >
                    <span
                      className={`mono flex items-center gap-1.5 whitespace-nowrap rounded-full border px-2 py-1 text-[10.5px] backdrop-blur transition duration-500 ${
                        k === active ? 'border-white/25 bg-white/15 text-white' : 'border-white/10 bg-white/[0.04] text-white/45'
                      }`}
                    >
                      <span className={`size-1.5 rounded-full ${k === active ? 'bg-amber' : 'bg-white/40'}`} />
                      {l}
                    </span>
                  </span>
                </span>
              )
            })}
          </div>
        </div>
      ))}
      <div className="absolute left-1/2 top-1/2 grid size-[68px] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-[18px] font-semibold text-navy shadow-[0_0_60px_10px_rgba(155,92,255,.45)]">
        GD
      </div>
    </div>
  )
}

export function Impact() {
  const { t, u, lang } = useLang()
  const { openCert } = useOverlay()
  const reduce = useReducedMotion()
  const [tab, setTab] = useState(0)
  const current = impactTabs[tab]

  return (
    <section id="impact" className="relative py-[clamp(40px,6vw,80px)]" aria-labelledby="impact-title">
      <div className="wrap">
        <Reveal>
          <div className="noise relative overflow-hidden rounded-[32px] bg-panel p-6 text-panel-ink sm:p-10 lg:p-14">
            <div aria-hidden="true" className="pointer-events-none absolute -bottom-40 -left-20 size-[520px] rounded-full bg-[radial-gradient(closest-side,rgba(230,79,196,.22),transparent)]" />
            <div className="relative grid gap-12 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-center">
              <div>
                <span aria-hidden="true" className="grad-line block h-[3px] w-10 rounded-full" />
                <h2 id="impact-title" className="mt-5 text-[clamp(30px,4vw,48px)] font-medium leading-[1.08]">
                  {u('impactEyebrow')}
                </h2>
                <p className="mt-4 max-w-lg text-[16px] leading-relaxed text-panel-mute">{u('impactSub')}</p>

                <div
                  role="tablist"
                  aria-label={u('impactEyebrow')}
                  className="gradient-border mt-8 inline-flex max-w-full overflow-x-auto rounded-[16px] bg-black/30 p-1.5 no-scrollbar"
                >
                  {impactTabs.map((tb, i) => (
                    <button
                      key={tb.id}
                      role="tab"
                      id={`impact-tab-${i}`}
                      aria-selected={i === tab}
                      aria-controls="impact-panel"
                      tabIndex={i === tab ? 0 : -1}
                      onClick={() => setTab(i)}
                      onKeyDown={(e) => {
                        if (e.key === 'ArrowRight') setTab((i + 1) % impactTabs.length)
                        if (e.key === 'ArrowLeft') setTab((i - 1 + impactTabs.length) % impactTabs.length)
                      }}
                      className={`relative shrink-0 rounded-[11px] px-4 py-2.5 text-[14px] transition ${i === tab ? 'text-white' : 'text-panel-mute hover:text-white'}`}
                    >
                      {i === tab && <motion.span layoutId="impact-pill" className="absolute inset-0 rounded-[11px] bg-[#0f0c1a] ring-1 ring-white/10" />}
                      <span className="relative">{t(tb.label)}</span>
                    </button>
                  ))}
                </div>

                <div id="impact-panel" role="tabpanel" aria-labelledby={`impact-tab-${tab}`} className="mt-8 min-h-[320px]">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={current.id + lang}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -12 }}
                      transition={{ duration: reduce ? 0 : 0.3 }}
                    >
                      <p className="text-[19px] leading-snug">{t(current.statement)}</p>
                      <ul className="mt-6 space-y-5 border-l border-white/12">
                        {current.items.map((it) => (
                          <li key={it.title.en} className="relative pl-6">
                            <span className="absolute -left-[4.5px] top-2 size-2 rounded-full bg-gradient-to-br from-violet to-magenta" />
                            <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                              <h3 className="text-[16.5px] font-medium">{t(it.title)}</h3>
                              <span className="mono text-[11.5px] text-panel-mute">{t(it.period)}</span>
                            </div>
                            <div className="text-[14px] text-[#c8b6ff]">{t(it.org)}</div>
                            <p className="mt-1 text-[14.5px] leading-relaxed text-panel-mute">{t(it.text)}</p>
                            {it.certId && (
                              <button
                                type="button"
                                onClick={() => openCert(it.certId!)}
                                className="mt-2 inline-flex items-center gap-1 text-[13px] text-white underline decoration-white/30 underline-offset-4 transition hover:decoration-white"
                              >
                                {u('viewCertificate')} <ArrowUpRight size={13} />
                              </button>
                            )}
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
              <div className="rounded-[24px] bg-black/25 p-4 sm:p-8">
                <Constellation active={tab} />
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
