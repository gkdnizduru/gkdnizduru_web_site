import { motion, useReducedMotion } from 'framer-motion'
import { GraduationCap, Sparkles } from 'lucide-react'
import { about, profile } from '../data/profile'
import { useLang } from '../i18n/LanguageContext'
import { Check, Reveal, SectionHeading } from '../components/primitives'

/** Spirograph lens around the portrait — a nod to the reference's central orb, drawn as an optical reticle. */
function Lens() {
  const reduce = useReducedMotion()
  const rings = Array.from({ length: 18 }, (_, i) => i * 10)
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[420px]">
      <div className="absolute inset-[6%] rounded-full bg-[radial-gradient(closest-side,var(--glow),transparent_75%)] blur-2xl" aria-hidden="true" />
      <svg
        viewBox="0 0 200 200"
        className="absolute inset-0 h-full w-full"
        style={{ animation: reduce ? undefined : 'spin-slow 60s linear infinite' }}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="lensg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#FF9A3D" />
            <stop offset=".35" stopColor="#E64FC4" />
            <stop offset=".65" stopColor="#9B5CFF" />
            <stop offset="1" stopColor="#3D8BFF" />
          </linearGradient>
        </defs>
        {rings.map((r) => (
          <ellipse key={r} cx="100" cy="100" rx="70" ry="34" fill="none" stroke="var(--line-2)" strokeWidth=".5" transform={`rotate(${r} 100 100)`} />
        ))}
        <circle cx="100" cy="100" r="94" fill="none" stroke="url(#lensg)" strokeWidth="3.5" />
        {[20, 95, 160, 250, 310].map((a) => (
          <circle key={a} cx={100 + 94 * Math.cos((a * Math.PI) / 180)} cy={100 + 94 * Math.sin((a * Math.PI) / 180)} r="2.2" fill="#fff" />
        ))}
      </svg>
      <div className="absolute inset-[23%] overflow-hidden rounded-full border-4 border-bg shadow-[0_20px_60px_-10px_rgba(80,40,200,.55)]">
        <img src={profile.portrait} alt="Gökdeniz Duru" className="h-full w-full scale-[1.2] object-cover object-[50%_46%]" loading="lazy" decoding="async" />
      </div>
      <motion.div
        className="absolute left-[35%] top-[33%] h-[28%] w-[30%] border-2 border-[#E64FC4]"
        initial={reduce ? false : { opacity: 0, scale: 1.5 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
        aria-hidden="true"
      >
        <span className="mono absolute -left-[2px] bottom-full whitespace-nowrap bg-[#E64FC4] px-1.5 py-0.5 text-[10px] text-white">engineer · 0.99</span>
      </motion.div>
    </div>
  )
}

export function About() {
  const { t, u } = useLang()
  return (
    <section id="about" className="relative overflow-x-clip bg-bg-2 py-[clamp(72px,10vw,140px)]" aria-labelledby="about-title">
      <div className="wrap">
        <SectionHeading id="about-title" title={u('aboutEyebrow')} sub={t(about.lead)} />

        <div className="mt-16 grid items-start gap-10 md:grid-cols-2 md:gap-6 lg:grid-cols-[1fr_minmax(0,420px)_1fr] lg:items-center lg:gap-8">
          <div className="order-2 lg:order-1">
            <h3 className="mono mb-4 flex items-center gap-2 text-[12px] uppercase tracking-[0.14em] text-soft">
              <GraduationCap size={14} /> {u('aboutBackground')}
            </h3>
            <ul className="space-y-3">
              {about.facts.map((f, i) => (
                <Reveal as="li" key={f.k.en} delay={i * 0.06} className="rounded-2xl border border-line bg-surface p-4 shadow-[var(--shadow)]">
                  <div className="mono text-[11px] uppercase tracking-[0.12em] text-soft">{t(f.k)}</div>
                  <div className="mt-1 text-[15.5px] leading-snug">{t(f.v)}</div>
                </Reveal>
              ))}
            </ul>
          </div>

          <Reveal className="order-1 md:col-span-2 lg:order-2 lg:col-span-1">
            <Lens />
          </Reveal>

          <div className="order-3">
            <h3 className="mono mb-4 flex items-center gap-2 text-[12px] uppercase tracking-[0.14em] text-soft">
              <Sparkles size={14} /> {u('aboutApproach')}
            </h3>
            <ul className="space-y-3">
              {about.approach.map((a, i) => (
                <Reveal as="li" key={a.en} delay={i * 0.06} className="flex gap-3 rounded-2xl border border-line bg-surface p-4 text-[15px] leading-snug shadow-[var(--shadow)]">
                  <Check className="mt-0.5" />
                  <span>{t(a)}</span>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>

        <div className="mx-auto mt-16 grid max-w-5xl gap-8 md:grid-cols-[1fr_1fr_auto]">
          {about.paragraphs.map((p, i) => (
            <Reveal key={i} delay={i * 0.08}>
              <p className="text-[16px] leading-relaxed text-mute">
                <span className="mono mr-2 text-[11px] text-violet">0{i + 1}</span>
                {t(p)}
              </p>
            </Reveal>
          ))}
          <Reveal delay={0.16}>
            <div className="rounded-2xl border border-line bg-surface p-4 md:w-44">
              <div className="mono text-[11px] uppercase tracking-[0.12em] text-soft">{u('languages')}</div>
              <ul className="mt-2 space-y-1.5">
                {profile.languages.map((l) => (
                  <li key={l.name.en} className="flex justify-between gap-3 text-[15px]">
                    <span>{t(l.name)}</span>
                    <span className="mono text-[12px] text-violet">{t(l.level)}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
