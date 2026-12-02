import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { useLang } from '../i18n/LanguageContext'

/**
 * Short intro: a lens ring fills while fonts load. Capped at ~1.1s, shown once per session,
 * skipped entirely for reduced motion.
 */
export function Loader() {
  const reduce = useReducedMotion()
  const { u } = useLang()
  const [done, setDone] = useState(() => {
    try {
      return reduce || sessionStorage.getItem('gd-intro') === '1'
    } catch {
      return !!reduce
    }
  })
  const [pct, setPct] = useState(0)

  useEffect(() => {
    if (done) return
    const start = performance.now()
    const D = 1100
    let raf = 0
    let fontsReady = false
    document.fonts?.ready.then(() => (fontsReady = true))
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / D)
      setPct(Math.round((1 - Math.pow(1 - p, 3)) * 100))
      if (p < 1 || (!fontsReady && t - start < 2200)) raf = requestAnimationFrame(tick)
      else {
        try {
          sessionStorage.setItem('gd-intro', '1')
        } catch {
          /* ignore */
        }
        setTimeout(() => setDone(true), 120)
      }
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [done])

  const C = 2 * Math.PI * 26

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[200] grid place-items-center bg-[#0f0c1a] text-white"
          exit={{ opacity: 0, filter: 'blur(8px)' }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          role="status"
          aria-label={u('loading')}
        >
          <div className="flex items-center gap-5">
            <svg width="64" height="64" viewBox="0 0 64 64" aria-hidden="true">
              <defs>
                <linearGradient id="ld" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="#3D8BFF" />
                  <stop offset=".45" stopColor="#9B5CFF" />
                  <stop offset=".75" stopColor="#E64FC4" />
                  <stop offset="1" stopColor="#FF9A3D" />
                </linearGradient>
              </defs>
              <circle cx="32" cy="32" r="26" fill="none" stroke="rgba(255,255,255,.08)" strokeWidth="5" />
              <circle
                cx="32"
                cy="32"
                r="26"
                fill="none"
                stroke="url(#ld)"
                strokeWidth="5"
                strokeLinecap="round"
                strokeDasharray={C}
                strokeDashoffset={C * (1 - pct / 100)}
                transform="rotate(-90 32 32)"
              />
            </svg>
            <div>
              <div className="text-[34px] font-medium tracking-[-0.03em]">Gökdeniz Duru</div>
              <div className="mono mt-0.5 flex justify-between gap-6 text-[12px] text-white/55">
                <span>{u('loading')}</span>
                <span>{String(pct).padStart(3, '0')}%</span>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
