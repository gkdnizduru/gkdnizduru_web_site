import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowDown, ArrowRight, Download } from 'lucide-react'
import { useRef } from 'react'
import { profile } from '../data/profile'
import { useLang } from '../i18n/LanguageContext'
import { VisionField } from '../visuals/VisionField'

export function Hero() {
  const { u } = useLang()
  const reduce = useReducedMotion()
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const fieldY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -120])
  const textY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 80])
  const textOpacity = useTransform(scrollYProgress, [0, 0.55], [1, reduce ? 1 : 0])

  const ease = [0.22, 1, 0.36, 1] as const
  const item = (d: number) => ({
    initial: reduce ? false : { opacity: 0, y: 24, filter: 'blur(6px)' },
    animate: { opacity: 1, y: 0, filter: 'blur(0px)' },
    transition: { duration: 0.9, delay: d, ease },
  })

  return (
    <section ref={ref} id="top" className="noise relative isolate overflow-hidden pt-[120px] sm:pt-[150px]" aria-labelledby="hero-title">
      <div className="beam beam-l" aria-hidden="true" />
      <div className="beam beam-r" aria-hidden="true" />

      <motion.div style={{ y: textY, opacity: textOpacity }} className="wrap relative z-10 text-center">
        <motion.div {...item(0.2)} className="flex justify-center">
          <span className="eyebrow !py-1.5 !pl-1.5">
            <img src={profile.portrait} alt="" width={26} height={26} className="size-[26px] rounded-full object-cover object-[50%_45%]" />
            <span className="grad-text font-medium">{u('heroEyebrow')}</span>
          </span>
        </motion.div>

        <h1 id="hero-title" className="mx-auto mt-7 max-w-[1180px] text-[clamp(42px,6.6vw,92px)] font-medium leading-[1]">
          <motion.span {...item(0.32)} className="block">
            Gökdeniz Duru
          </motion.span>
        </h1>

        <motion.p {...item(0.58)} className="mx-auto mt-7 max-w-[640px] text-[clamp(16px,1.6vw,18px)] leading-relaxed text-mute">
          {u('heroIntro')}
        </motion.p>

        <motion.div {...item(0.7)} className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <a
            href="#work"
            className="grad-cta group inline-flex h-[52px] items-center gap-2 rounded-[14px] px-7 text-[15px] font-medium text-white shadow-[0_14px_40px_-12px_rgba(90,60,255,.8)] transition hover:brightness-110"
          >
            {u('exploreWork')}
            <ArrowRight size={17} className="transition group-hover:translate-x-1" />
          </a>
          <a
            href={profile.cv}
            download="Gokdeniz_Duru_CV.pdf"
            className="gradient-border inline-flex h-[52px] items-center gap-2 rounded-[14px] bg-surface/60 px-6 text-[15px] font-medium text-ink backdrop-blur transition hover:bg-surface"
          >
            <Download size={17} />
            {u('downloadCv')}
            <span className="mono text-[11px] text-soft">PDF</span>
          </a>
        </motion.div>
      </motion.div>

      <motion.div
        style={{ y: fieldY }}
        initial={reduce ? false : { opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.4, delay: 0.5, ease }}
        className="relative mt-2 sm:mt-0"
      >
        <div data-cursor={u('cursorScan')}>
          <VisionField className="mx-auto h-[min(64vw,640px)] min-h-[360px] w-full max-w-[1500px]" />
        </div>
      </motion.div>

      <a
        href="#pillars"
        className="mono absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-soft md:flex"
      >
        {u('scrollHint')}
        <ArrowDown size={14} className={reduce ? '' : 'animate-bounce'} />
      </a>
    </section>
  )
}
