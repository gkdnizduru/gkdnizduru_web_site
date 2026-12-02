import { motion, useReducedMotion } from 'framer-motion'
import { useMemo } from 'react'
import type { Visual } from '../data/projects'
import { profile } from '../data/profile'
import { useLang } from '../i18n/LanguageContext'

/**
 * Each project gets a purpose-made illustration of what the system does,
 * drawn in SVG/CSS — no stock imagery. The face pipeline uses Gökdeniz's own portrait.
 */
export function ProjectVisual({ kind, className = '' }: { kind: Visual; className?: string }) {
  switch (kind) {
    case 'face':
      return <FaceScan className={className} />
    case 'ugv':
      return <CameraFeed className={className} />
    case 'radar':
      return <Radar className={className} />
    case 'risk':
      return <RiskGrid className={className} />
    case 'shop':
      return <ShopMock className={className} />
    case 'blog':
      return <BlogMock className={className} />
  }
}

function seeded(n: number, seed = 11) {
  let s = seed
  return Array.from({ length: n }, () => {
    s = (s * 9301 + 49297) % 233280
    return s / 233280
  })
}

/* ---------- Face recognition: portrait + detection + embedding ---------- */
export function FaceScan({ className = '' }: { className?: string }) {
  const reduce = useReducedMotion()
  const { lang } = useLang()
  const bars = useMemo(() => seeded(64, 5), [])
  return (
    <div className={`relative overflow-hidden rounded-[22px] bg-[#9aa0aa] ${className}`}>
      <img src={profile.portrait} alt="" className="absolute inset-0 h-full w-full object-cover" loading="lazy" decoding="async" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0c0918]/90 via-transparent to-[#0c0918]/30" />
      {/* scan line */}
      {!reduce && (
        <motion.div
          className="absolute inset-x-0 h-24 bg-gradient-to-b from-transparent via-[#9B5CFF]/25 to-transparent"
          initial={{ top: '-20%' }}
          animate={{ top: ['-20%', '100%'] }}
          transition={{ duration: 3.2, repeat: Infinity, ease: 'linear' }}
        />
      )}
      {/* detection box locks onto the face */}
      <motion.div
        className="absolute left-[32%] top-[26%] h-[44%] w-[37%] border-2 border-[#E64FC4]"
        initial={reduce ? false : { opacity: 0, scale: 1.4 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
      >
        <span className="mono absolute -left-[2px] bottom-full whitespace-nowrap bg-[#E64FC4] px-2 py-1 text-[11px] text-white">
          gokdeniz_duru · 0.98
        </span>
        {[
          [40, 41],
          [78, 41],
          [59, 60],
          [42, 73],
          [73, 73],
        ].map(([x, y], i) => (
          <span key={i} className="absolute size-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow-[0_0_8px_#fff]" style={{ left: `${x}%`, top: `${y}%` }} />
        ))}
      </motion.div>
      <div className="mono absolute left-4 top-4 flex items-center gap-2 text-[11px] text-white/85">
        <span className="size-2 animate-[pulse-dot_1.6s_ease-in-out_infinite] rounded-full bg-signal" />
        CAM 01 · {lang === 'tr' ? 'canlı' : 'live'}
      </div>
      <div className="absolute inset-x-0 bottom-0 p-4 text-white">
        <div className="mono flex justify-between text-[11px] text-white/75">
          <span>FaceNet512 · 512-d embedding</span>
          <span>cos ↔ 0.12</span>
        </div>
        <div className="mt-2 flex h-9 items-end gap-[2px]" aria-hidden="true">
          {bars.map((b, i) => (
            <motion.i
              key={i}
              className="flex-1 rounded-[1px] grad-line"
              style={{ height: `${18 + b * 82}%`, opacity: 0.85 }}
              initial={reduce ? false : { scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 + i * 0.012, duration: 0.5 }}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

/* ---------- UGV: onboard camera feed with perspective road and detections ---------- */
function CameraFeed({ className = '' }: { className?: string }) {
  const reduce = useReducedMotion()
  return (
    <div className={`relative overflow-hidden rounded-[22px] bg-[#0c0918] ${className}`}>
      <svg viewBox="0 0 400 260" className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#1d1536" />
            <stop offset="1" stopColor="#0c0918" />
          </linearGradient>
          <linearGradient id="road" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#9B5CFF" stopOpacity=".05" />
            <stop offset="1" stopColor="#9B5CFF" stopOpacity=".35" />
          </linearGradient>
        </defs>
        <rect width="400" height="260" fill="url(#sky)" />
        <path d="M170 110 L230 110 L400 260 L0 260 Z" fill="url(#road)" />
        {Array.from({ length: 9 }).map((_, i) => (
          <line key={`h${i}`} x1="0" x2="400" y1={110 + i * i * 2} y2={110 + i * i * 2} stroke="#9B5CFF" strokeOpacity=".12" />
        ))}
        {Array.from({ length: 13 }).map((_, i) => (
          <line key={`v${i}`} x1={200} y1={110} x2={-200 + i * 66} y2={260} stroke="#9B5CFF" strokeOpacity=".12" />
        ))}
        <path d="M200 112 L200 260" stroke="#FF9A3D" strokeWidth="2" strokeDasharray="8 10" opacity=".7">
          {!reduce && <animate attributeName="stroke-dashoffset" from="0" to="-36" dur="0.9s" repeatCount="indefinite" />}
        </path>
        {/* obstacles */}
        <rect x="88" y="150" width="54" height="46" rx="3" fill="#2a2342" />
        <rect x="262" y="132" width="34" height="30" rx="3" fill="#2a2342" />
        <circle cx="214" cy="140" r="9" fill="#3a2f5e" />
        <rect x="208" y="148" width="12" height="22" rx="4" fill="#3a2f5e" />
      </svg>
      <Detection x="20%" y="55%" w="17%" h="22%" color="#3D8BFF" label="obstacle 0.91" delay={0.2} />
      <Detection x="64%" y="48%" w="11%" h="16%" color="#3D8BFF" label="obstacle 0.87" delay={0.4} />
      <Detection x="50.5%" y="50%" w="7%" h="17%" color="#E64FC4" label="target 0.95" delay={0.6} />
      <div className="mono absolute left-4 top-4 flex items-center gap-2 text-[11px] text-white/80">
        <span className="size-2 animate-[pulse-dot_1.6s_ease-in-out_infinite] rounded-full bg-signal" /> JETSON NANO · YOLO
      </div>
      <div className="mono absolute bottom-3 left-4 right-4 flex justify-between text-[10.5px] text-white/55">
        <span>OpenCV · PyQt5</span>
        <span>REC ●</span>
      </div>
    </div>
  )
}

function Detection({ x, y, w, h, color, label, delay }: { x: string; y: string; w: string; h: string; color: string; label: string; delay: number }) {
  const reduce = useReducedMotion()
  return (
    <motion.div
      className="absolute border-2"
      style={{ left: x, top: y, width: w, height: h, borderColor: color }}
      initial={reduce ? false : { opacity: 0, scale: 1.3 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      <span className="mono absolute -left-[2px] bottom-full whitespace-nowrap px-1.5 py-0.5 text-[10px] text-white" style={{ background: color }}>
        {label}
      </span>
    </motion.div>
  )
}

/* ---------- Air defense: radar sweep (also echoes the reference's radar panel) ---------- */
function Radar({ className = '' }: { className?: string }) {
  const reduce = useReducedMotion()
  const dots = useMemo(() => seeded(14, 3).map((v, i) => ({ a: v * Math.PI * 2, r: 18 + ((i * 37) % 70) })), [])
  return (
    <div className={`relative grid place-items-center overflow-hidden rounded-[22px] bg-[#120e22] ${className}`}>
      <div className="relative aspect-square w-[78%] max-w-[340px]">
        {[1, 0.75, 0.5, 0.25].map((s) => (
          <div key={s} className="absolute rounded-full border border-white/10 bg-white/[0.015]" style={{ inset: `${(1 - s) * 50}%` }} />
        ))}
        <div className="absolute inset-0 grid place-items-center">
          <div className="h-full w-px bg-white/8" />
        </div>
        <div className="absolute inset-0 grid place-items-center">
          <div className="h-px w-full bg-white/8" />
        </div>
        <div
          className="absolute inset-0 rounded-full"
          style={{
            background: 'conic-gradient(from 0deg, transparent 0deg, rgba(155,92,255,.0) 270deg, rgba(155,92,255,.45) 355deg, rgba(230,79,196,.7) 360deg)',
            animation: reduce ? undefined : 'sweep 4s linear infinite',
          }}
        />
        {dots.map((d, i) => (
          <span
            key={i}
            className="absolute size-1.5 rounded-full bg-white/80"
            style={{
              left: `${50 + Math.cos(d.a) * d.r * 0.5}%`,
              top: `${50 + Math.sin(d.a) * d.r * 0.5}%`,
              animation: reduce ? undefined : `pulse-dot ${2 + (i % 4)}s ease-in-out infinite`,
            }}
          />
        ))}
        <span className="absolute left-1/2 top-1/2 size-5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow-[0_0_30px_8px_rgba(155,92,255,.6)]" />
        <span className="absolute left-[68%] top-[26%] size-6 -translate-x-1/2 -translate-y-1/2 border-2 border-amber">
          <span className="mono absolute left-full top-0 ml-1 whitespace-nowrap text-[10px] text-amber">TRK-02</span>
        </span>
      </div>
    </div>
  )
}

/* ---------- Forest fire risk: a predicted risk heat grid ---------- */
function RiskGrid({ className = '' }: { className?: string }) {
  const reduce = useReducedMotion()
  const { lang } = useLang()
  const cells = useMemo(() => {
    const r = seeded(16 * 10, 9)
    return r.map((v, k) => {
      const x = k % 16
      const y = Math.floor(k / 16)
      const d = Math.hypot(x - 11, y - 3) / 10
      return Math.max(0, Math.min(1, 1 - d + (v - 0.5) * 0.45))
    })
  }, [])
  const color = (v: number) =>
    v > 0.78 ? '#FF5A3C' : v > 0.6 ? '#FF9A3D' : v > 0.42 ? '#E64FC4' : v > 0.25 ? '#9B5CFF' : 'rgba(155,92,255,.22)'
  return (
    <div className={`relative overflow-hidden rounded-[22px] bg-[#120e22] p-5 ${className}`}>
      <div className="mono flex justify-between text-[11px] text-white/60">
        <span>{lang === 'tr' ? 'yangın riski · tahmin' : 'fire risk · prediction'}</span>
        <span>model.predict()</span>
      </div>
      <div className="mt-4 grid grid-cols-16 gap-[3px]" style={{ gridTemplateColumns: 'repeat(16,minmax(0,1fr))' }} aria-hidden="true">
        {cells.map((v, i) => (
          <motion.span
            key={i}
            className="aspect-square rounded-[3px]"
            style={{ background: color(v) }}
            initial={reduce ? false : { opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: (i % 16) * 0.03 + Math.floor(i / 16) * 0.02, duration: 0.4 }}
          />
        ))}
      </div>
      <div className="mono mt-4 flex items-center gap-2 text-[10.5px] text-white/55">
        <span>{lang === 'tr' ? 'düşük' : 'low'}</span>
        <span className="h-1.5 flex-1 rounded-full" style={{ background: 'linear-gradient(90deg,#9B5CFF,#E64FC4,#FF9A3D,#FF5A3C)' }} />
        <span>{lang === 'tr' ? 'yüksek' : 'high'}</span>
      </div>
    </div>
  )
}

/* ---------- Web projects: abstract browser frames ---------- */
function Browser({ children, url, className = '' }: { children: React.ReactNode; url: string; className?: string }) {
  return (
    <div className={`relative overflow-hidden rounded-[22px] bg-[#120e22] p-4 ${className}`}>
      <div className="h-full overflow-hidden rounded-xl bg-white shadow-2xl">
        <div className="flex items-center gap-1.5 border-b border-black/5 px-3 py-2">
          <i className="size-2 rounded-full bg-[#ff5f57]" />
          <i className="size-2 rounded-full bg-[#febc2e]" />
          <i className="size-2 rounded-full bg-[#28c840]" />
          <span className="mono ml-2 truncate rounded bg-black/5 px-2 py-0.5 text-[9.5px] text-black/45">{url}</span>
        </div>
        <div className="p-3">{children}</div>
      </div>
    </div>
  )
}

function ShopMock({ className = '' }: { className?: string }) {
  const { lang } = useLang()
  return (
    <Browser url="parts.shop / filter?brand=all" className={className}>
      <div className="flex gap-3" aria-hidden="true">
        <div className="w-1/4 space-y-1.5">
          {['Brake', 'Filter', 'Engine', 'Light'].map((f, i) => (
            <div key={f} className="flex items-center gap-1.5">
              <span className={`size-2.5 rounded-sm border ${i < 2 ? 'border-[#7b3dff] bg-[#7b3dff]' : 'border-black/20'}`} />
              <span className="h-1.5 flex-1 rounded bg-black/10" />
            </div>
          ))}
        </div>
        <div className="grid flex-1 grid-cols-3 gap-2">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="rounded-lg border border-black/5 p-1.5">
              <div className="aspect-square rounded-md" style={{ background: `linear-gradient(135deg, #ece8fb, ${['#d8cffb', '#fbd6ee', '#ffe2c7'][i % 3]})` }} />
              <div className="mt-1 h-1 w-3/4 rounded bg-black/10" />
              <div className="mt-1 h-1 w-1/3 rounded bg-[#7b3dff]/50" />
            </div>
          ))}
        </div>
      </div>
      <div className="mt-3 flex items-center justify-between rounded-lg bg-[#f4f1fd] px-2.5 py-1.5">
        <span className="mono text-[9.5px] text-[#1a0b54]">{lang === 'tr' ? 'Sepet · 3 ürün' : 'Cart · 3 items'}</span>
        <span className="grad-cta rounded-md px-2 py-0.5 text-[9.5px] text-white">{lang === 'tr' ? 'Öde' : 'Checkout'}</span>
      </div>
    </Browser>
  )
}

function BlogMock({ className = '' }: { className?: string }) {
  const { lang } = useLang()
  return (
    <Browser url="law-consultancy / blog" className={className}>
      <div aria-hidden="true">
        <div className="h-2.5 w-1/2 rounded bg-[#1a0b54]/80" />
        <div className="mt-1.5 h-1.5 w-2/3 rounded bg-black/10" />
        <div className="mt-3 grid grid-cols-3 gap-2">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="space-y-1 rounded-lg border border-black/5 p-1.5">
              <div className="h-8 rounded-md bg-[#efeafc]" />
              <div className="h-1 rounded bg-black/15" />
              <div className="h-1 w-2/3 rounded bg-black/10" />
            </div>
          ))}
        </div>
        <div className="mt-3 flex gap-2">
          <div className="h-5 flex-1 rounded-md border border-black/10" />
          <div className="h-5 flex-1 rounded-md border border-black/10" />
          <span className="grad-cta grid place-items-center rounded-md px-2 text-[9px] text-white">{lang === 'tr' ? 'Randevu' : 'Book'}</span>
        </div>
        <div className="mono mt-2 text-[9px] text-black/40">SEO · meta · schema</div>
      </div>
    </Browser>
  )
}
