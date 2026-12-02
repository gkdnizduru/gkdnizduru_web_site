import { motion, useReducedMotion, type HTMLMotionProps } from 'framer-motion'
import type { ReactNode } from 'react'

/** Gradient ring mark — the visual signature borrowed from a lens / detection reticle. */
export function Ring({ size = 22, stroke = 3.2, className = '' }: { size?: number; stroke?: number; className?: string }) {
  const r = (size - stroke) / 2
  const id = `rg-${size}-${stroke}`
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className={className} aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#3D8BFF" />
          <stop offset=".45" stopColor="#9B5CFF" />
          <stop offset=".75" stopColor="#E64FC4" />
          <stop offset="1" stopColor="#FF9A3D" />
        </linearGradient>
      </defs>
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={`url(#${id})`} strokeWidth={stroke} />
    </svg>
  )
}

export function Eyebrow({ children, icon }: { children: ReactNode; icon?: ReactNode }) {
  return (
    <span className="eyebrow">
      {icon ?? <Ring size={14} stroke={2.4} />}
      {children}
    </span>
  )
}

/** Section heading: one plain title, an optional short description. */
export function SectionHeading({ title, sub, id, align = 'center' }: { title: string; sub?: string; id?: string; align?: 'center' | 'left' }) {
  const center = align === 'center'
  return (
    <Reveal className={center ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}>
      <span aria-hidden="true" className={`grad-line block h-[3px] w-10 rounded-full ${center ? 'mx-auto' : ''}`} />
      <h2 id={id} className="mt-5 text-[clamp(32px,4.4vw,52px)] font-medium leading-[1.08]">
        {title}
      </h2>
      {sub && <p className={`mt-4 text-[17px] leading-relaxed text-mute ${center ? 'mx-auto max-w-2xl' : 'max-w-2xl'}`}>{sub}</p>}
    </Reveal>
  )
}

/** Scroll-triggered reveal. Collapses to a plain element when the user prefers reduced motion. */
export function Reveal({
  children,
  delay = 0,
  y = 28,
  className,
  as = 'div',
  ...rest
}: { children: ReactNode; delay?: number; y?: number; as?: 'div' | 'li' } & HTMLMotionProps<'div'>) {
  const reduce = useReducedMotion()
  const M = (as === 'li' ? motion.li : motion.div) as typeof motion.div
  return (
    <M
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -12% 0px' }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
      {...rest}
    >
      {children}
    </M>
  )
}

export function Check({ className = '' }: { className?: string }) {
  return (
    <span className={`inline-grid size-[18px] shrink-0 place-items-center rounded-full grad-cta ${className}`} aria-hidden="true">
      <svg width="10" height="10" viewBox="0 0 10 10">
        <path d="M2 5.2 4.1 7.2 8 3" fill="none" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  )
}

export function Tag({ children }: { children: ReactNode }) {
  return <span className="mono inline-flex items-center rounded-full border border-line bg-surface-2 px-2.5 py-1 text-[11.5px] text-mute">{children}</span>
}
