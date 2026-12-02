import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'
import { useEffect, useState } from 'react'

/**
 * A detection reticle that follows the pointer ONLY inside zones marked with
 * `data-cursor="label"` (hero scene, project visuals, certificate gallery).
 * Everywhere else the normal cursor is used alone. Precise pointers only;
 * off for touch and reduced motion.
 */
export function Cursor() {
  const reduce = useReducedMotion()
  const [enabled, setEnabled] = useState(false)
  const [label, setLabel] = useState<string | null>(null)
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const sx = useSpring(x, { stiffness: 500, damping: 40, mass: 0.4 })
  const sy = useSpring(y, { stiffness: 500, damping: 40, mass: 0.4 })

  useEffect(() => {
    const mq = window.matchMedia('(pointer: fine) and (hover: hover)')
    const update = () => setEnabled(mq.matches && !reduce)
    update()
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [reduce])

  useEffect(() => {
    if (!enabled) return
    const move = (e: PointerEvent) => {
      const zone = (e.target as HTMLElement | null)?.closest<HTMLElement>('[data-cursor]')
      if (zone) {
        // jump instantly on entry so the reticle doesn't fly in from elsewhere
        if (label === null) {
          x.jump(e.clientX)
          y.jump(e.clientY)
        }
        x.set(e.clientX)
        y.set(e.clientY)
      }
      setLabel(zone ? zone.dataset.cursor ?? '' : null)
    }
    const leave = () => setLabel(null)
    window.addEventListener('pointermove', move, { passive: true })
    document.documentElement.addEventListener('pointerleave', leave)
    window.addEventListener('scroll', leave, { passive: true })
    return () => {
      window.removeEventListener('pointermove', move)
      document.documentElement.removeEventListener('pointerleave', leave)
      window.removeEventListener('scroll', leave)
    }
  }, [enabled, label, x, y])

  if (!enabled) return null
  return (
    <motion.div aria-hidden="true" className="pointer-events-none fixed left-0 top-0 z-[150]" style={{ x: sx, y: sy }}>
      <AnimatePresence>
        {label !== null && (
          <motion.div
            className="relative -translate-x-1/2 -translate-y-1/2"
            initial={{ opacity: 0, scale: 1.6 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.6 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="size-12 rounded-[6px] border-2 border-[#E64FC4] shadow-[0_0_18px_rgba(230,79,196,.45)]" />
            {label && (
              <span className="mono absolute -left-[2px] bottom-full whitespace-nowrap bg-[#E64FC4] px-1.5 py-0.5 text-[10px] text-white">
                {label}
              </span>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
