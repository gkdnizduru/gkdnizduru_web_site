import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from 'framer-motion'
import { GraduationCap, Maximize2 } from 'lucide-react'
import { useMemo, useState } from 'react'
import { badges, certCategories, certificates, education, type CertCategory } from '../data/certificates'
import { useLang } from '../i18n/LanguageContext'
import { useOverlay } from '../lib/overlay'
import { Reveal, SectionHeading } from '../components/primitives'

export function Certificates() {
  const { t, u } = useLang()
  const { openCert } = useOverlay()
  const reduce = useReducedMotion()
  const [cat, setCat] = useState<CertCategory | 'all'>('all')

  const list = useMemo(
    () => certificates.filter((c) => cat === 'all' || c.category === cat).sort((a, b) => Number(b.category === 'research') - Number(a.category === 'research') || b.sort.localeCompare(a.sort)),
    [cat],
  )
  const ids = list.map((c) => c.id)
  const count = (id: CertCategory | 'all') => (id === 'all' ? certificates.length : certificates.filter((c) => c.category === id).length)

  return (
    <section id="certificates" className="relative py-[clamp(72px,10vw,140px)]" aria-labelledby="certs-title">
      <div className="wrap">
        <SectionHeading id="certs-title" title={u('certsEyebrow')} sub={u('certsSub')} />

        <Reveal className="no-scrollbar -mx-4 mt-10 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:flex-wrap sm:justify-center sm:px-0" role="group" aria-label={u('category')}>
          <LayoutGroup id="cert-filter">
            {certCategories.map((c) => (
              <button
                key={c.id}
                type="button"
                aria-pressed={cat === c.id}
                onClick={() => setCat(c.id)}
                className={`relative inline-flex h-10 shrink-0 items-center gap-2 rounded-full border px-4 text-[14px] transition ${
                  cat === c.id ? 'border-transparent text-white' : 'border-line bg-surface text-mute hover:text-ink'
                }`}
              >
                {cat === c.id && <motion.span layoutId="cert-chip" className="grad-cta absolute inset-0 rounded-full" transition={{ type: 'spring', stiffness: 400, damping: 34 }} />}
                <span className="relative">{t(c.label)}</span>
                <span className={`mono relative text-[11px] ${cat === c.id ? 'text-white/70' : 'text-soft'}`}>{count(c.id)}</span>
              </button>
            ))}
          </LayoutGroup>
        </Reveal>

        <motion.ul layout={!reduce} className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3 xl:grid-cols-4">
          <AnimatePresence initial={false} mode="popLayout">
            {list.map((c) => (
              <motion.li
                key={c.id}
                layout={!reduce}
                initial={reduce ? false : { opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              >
                <button
                  type="button"
                  onClick={() => openCert(c.id, ids)}
                  data-cursor={u('cursorView')}
                  className="group flex h-full w-full flex-col overflow-hidden rounded-[16px] border sm:rounded-[22px] border-line bg-surface text-left transition hover:-translate-y-1 hover:border-line-2 hover:shadow-[var(--shadow)]"
                  aria-label={`${u('viewCertificate')}: ${t(c.title)}`}
                >
                  <span className="relative block aspect-[4/3] overflow-hidden bg-surface-2">
                    <img
                      src={c.thumb}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      className={`absolute inset-0 h-full w-full transition duration-700 group-hover:scale-[1.04] ${c.portrait ? 'object-contain p-2 sm:p-3' : 'object-cover'}`}
                    />
                    <span className="absolute inset-0 bg-gradient-to-t from-black/35 to-transparent opacity-0 transition group-hover:opacity-100" />
                    <span className="absolute bottom-3 right-3 grid size-9 place-items-center rounded-full bg-white text-navy opacity-0 shadow transition group-hover:opacity-100">
                      <Maximize2 size={15} />
                    </span>
                  </span>
                  <span className="flex flex-1 flex-col p-3 sm:p-4">
                    <span className="mono text-[10.5px] text-violet sm:text-[11px]">{t(c.date)}</span>
                    <span className="mt-1.5 line-clamp-3 text-[13.5px] font-medium leading-snug sm:text-[15.5px]">{t(c.title)}</span>
                    <span className="mt-auto line-clamp-2 pt-2 text-[12px] text-soft sm:text-[13px]">{t(c.issuer)}</span>
                  </span>
                </button>
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>

        <Reveal className="mt-8 flex flex-wrap items-center justify-center gap-4">
          {badges.map((b) => (
            <img key={b.src} src={b.src} alt={t(b.alt)} width={72} height={72} loading="lazy" className="size-[72px] rounded-2xl border border-line object-cover" />
          ))}
        </Reveal>

        {/* Education */}
        <div className="mt-24" aria-labelledby="edu-title">
          <Reveal className="flex items-center gap-3">
            <GraduationCap size={20} className="text-violet" />
            <h3 id="edu-title" className="text-[clamp(26px,3vw,36px)] font-medium">
              {u('education')}
            </h3>
          </Reveal>
          <div className="relative mt-8">
          <div aria-hidden="true" className="grad-line absolute left-0 right-0 top-[26px] hidden h-px opacity-50 md:block" />
          <ol className="relative grid gap-4 md:grid-cols-3">
            {education.map((e, i) => (
              <Reveal as="li" key={e.id} delay={i * 0.08} className="relative">
                <span className="relative z-10 grid size-[52px] place-items-center rounded-full border border-line bg-surface">
                  <span className={`size-3 rounded-full ${e.current ? 'grad-ring animate-[pulse-dot_1.8s_ease-in-out_infinite]' : 'bg-soft'}`} />
                </span>
                <div className="card mt-4 p-6">
                  <div className="mono text-[12px] text-violet">{t(e.period)}</div>
                  <div className="mt-2 text-[21px] font-medium leading-tight">{t(e.program)}</div>
                  <div className="mt-1 text-[15px] text-mute">
                    {t(e.school)} · {t(e.place)}
                  </div>
                </div>
              </Reveal>
            ))}
          </ol>
          </div>
        </div>
      </div>
    </section>
  )
}
