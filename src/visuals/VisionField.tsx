import { useReducedMotion } from 'framer-motion'
import { Pause, Play } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { useLang } from '../i18n/LanguageContext'
import { useTheme } from '../lib/theme'

/**
 * Isometric "vision field": a procedurally generated block city (servers, lockers, obstacles)
 * that an unmanned ground vehicle drives through, tracked live by a detection box.
 * Drawn on canvas; paused off-screen; static for reduced motion.
 */

type Block = { i: number; j: number; s: number; h: number; led: number; ledColor: string }
type Pt = { x: number; y: number }

const COLS = 26
const ROWS = 18
const LEDS = ['#9B5CFF', '#E64FC4', '#FF9A3D', '#3D8BFF']

function rng(seed: number) {
  return () => {
    seed = (seed * 16807) % 2147483647
    return (seed - 1) / 2147483646
  }
}

function buildCity() {
  const r = rng(7)
  const blocks: Block[] = []
  const isRoadI = (i: number) => i % 6 === 2
  const isRoadJ = (j: number) => j % 5 === 1
  for (let j = 0; j < ROWS; j++) {
    for (let i = 0; i < COLS; i++) {
      if (isRoadI(i) || isRoadJ(j)) continue
      if (r() < 0.16) continue
      const tall = r() < 0.12
      blocks.push({
        i,
        j,
        s: 0.62 + r() * 0.26,
        h: tall ? 1.4 + r() * 0.9 : 0.35 + r() * 0.75,
        led: r() < 0.32 ? r() : -1,
        ledColor: LEDS[Math.floor(r() * LEDS.length)],
      })
    }
  }
  // rover route: a loop along roads
  const route: Pt[] = [
    { x: 2, y: 1 },
    { x: 20, y: 1 },
    { x: 20, y: 11 },
    { x: 14, y: 11 },
    { x: 14, y: 6 },
    { x: 8, y: 6 },
    { x: 8, y: 16 },
    { x: 2, y: 16 },
  ]
  return { blocks, route }
}

const CITY = buildCity()

function routeLength(route: Pt[]) {
  let L = 0
  for (let k = 0; k < route.length; k++) {
    const a = route[k]
    const b = route[(k + 1) % route.length]
    L += Math.abs(b.x - a.x) + Math.abs(b.y - a.y)
  }
  return L
}
const ROUTE_LEN = routeLength(CITY.route)

function pointOnRoute(d: number): Pt {
  const route = CITY.route
  d = ((d % ROUTE_LEN) + ROUTE_LEN) % ROUTE_LEN
  for (let k = 0; k < route.length; k++) {
    const a = route[k]
    const b = route[(k + 1) % route.length]
    const seg = Math.abs(b.x - a.x) + Math.abs(b.y - a.y)
    if (d <= seg) {
      const t = d / seg
      return { x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t }
    }
    d -= seg
  }
  return route[0]
}

export function VisionField({ className = '' }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null)
  const wrap = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { theme } = useTheme()
  const { u } = useLang()
  const [paused, setPaused] = useState(false)
  const pausedRef = useRef(paused)
  useEffect(() => {
    pausedRef.current = paused
  }, [paused])

  useEffect(() => {
    const canvas = ref.current
    const box = wrap.current
    if (!canvas || !box) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    // Palette comes from the theme value itself (not computed CSS), because child effects
    // run before the provider writes data-theme to <html>.
    const C =
      theme === 'dark'
        ? { top: '#2a2342', left: '#1b1630', right: '#231c3a', edge: 'rgba(190,160,255,0.18)', floor: 'rgba(155,92,255,0.10)' }
        : { top: '#ffffff', left: '#d9d2f1', right: '#ebe7f8', edge: 'rgba(26,11,84,0.14)', floor: 'rgba(123,61,255,0.10)' }

    let W = 0
    let H = 0
    let TW = 60
    let ox = 0
    let oy = 0
    const dpr = Math.min(window.devicePixelRatio || 1, 2)

    const resize = () => {
      const r = box.getBoundingClientRect()
      W = r.width
      H = r.height
      canvas.width = Math.round(W * dpr)
      canvas.height = Math.round(H * dpr)
      canvas.style.width = `${W}px`
      canvas.style.height = `${H}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      TW = Math.max(38, Math.min(84, W / 15))
      ox = W / 2 - ((COLS - ROWS) * TW) / 4
      oy = H * 0.5 - ((COLS + ROWS) * TW) / 8 + TW * 0.6
    }

    const P = (i: number, j: number, z = 0): Pt => ({
      x: ox + ((i - j) * TW) / 2,
      y: oy + ((i + j) * TW) / 4 - z * TW * 0.5,
    })

    const poly = (pts: Pt[], fill: string, stroke?: string) => {
      ctx.beginPath()
      ctx.moveTo(pts[0].x, pts[0].y)
      for (let k = 1; k < pts.length; k++) ctx.lineTo(pts[k].x, pts[k].y)
      ctx.closePath()
      ctx.fillStyle = fill
      ctx.fill()
      if (stroke) {
        ctx.strokeStyle = stroke
        ctx.lineWidth = 1
        ctx.stroke()
      }
    }

    const drawBox = (ci: number, cj: number, s: number, h: number, top = C.top, left = C.left, right = C.right) => {
      const m = (1 - s) / 2
      const a = ci + m
      const b = cj + m
      const e = ci + 1 - m
      const f = cj + 1 - m
      // ground corners
      const g1 = P(e, b) // right
      const g2 = P(e, f) // front
      const g3 = P(a, f) // left
      const t0 = P(a, b, h)
      const t1 = P(e, b, h)
      const t2 = P(e, f, h)
      const t3 = P(a, f, h)
      poly([t3, t2, g2, g3], left, C.edge)
      poly([t2, t1, g1, g2], right, C.edge)
      poly([t0, t1, t2, t3], top, C.edge)
      return { t0, t1, t2, t3, g2 }
    }

    const sorted = [...CITY.blocks].sort((p, q) => p.i + p.j - (q.i + q.j))

    let raf = 0
    let last = performance.now()
    let dist = 3
    let conf = 0.94
    let scanTarget = 0
    let scanT = 0
    let visible = true

    const draw = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      const moving = !reduce && !pausedRef.current
      if (moving) {
        dist += dt * 1.6
        scanT += dt
        if (Math.random() < dt * 3) conf = Math.min(0.99, Math.max(0.88, conf + (Math.random() - 0.5) * 0.03))
        if (scanT > 2.4) {
          scanT = 0
          scanTarget = Math.floor(Math.random() * sorted.length)
        }
      }

      ctx.clearRect(0, 0, W, H)

      // floor grid
      ctx.strokeStyle = C.floor
      ctx.lineWidth = 1
      for (let i = 0; i <= COLS; i++) {
        const a = P(i, 0)
        const b = P(i, ROWS)
        ctx.beginPath()
        ctx.moveTo(a.x, a.y)
        ctx.lineTo(b.x, b.y)
        ctx.stroke()
      }
      for (let j = 0; j <= ROWS; j++) {
        const a = P(0, j)
        const b = P(COLS, j)
        ctx.beginPath()
        ctx.moveTo(a.x, a.y)
        ctx.lineTo(b.x, b.y)
        ctx.stroke()
      }

      // glowing road traces (circuit-like, as in the reference)
      ctx.save()
      ctx.lineWidth = 1.4
      const route = CITY.route
      const grad = ctx.createLinearGradient(0, 0, W, H)
      grad.addColorStop(0, 'rgba(61,139,255,.55)')
      grad.addColorStop(0.5, 'rgba(155,92,255,.55)')
      grad.addColorStop(1, 'rgba(255,154,61,.55)')
      ctx.strokeStyle = grad
      ctx.setLineDash([6, 6])
      ctx.lineDashOffset = -dist * 12
      ctx.beginPath()
      route.forEach((p, k) => {
        const q = P(p.x + 0.5, p.y + 0.5)
        if (k === 0) ctx.moveTo(q.x, q.y)
        else ctx.lineTo(q.x, q.y)
      })
      ctx.closePath()
      ctx.stroke()
      ctx.restore()

      const rover = pointOnRoute(dist)
      const roverDepth = rover.x + rover.y + 1
      let roverDrawn = false
      let roverBox: { minx: number; maxx: number; miny: number; maxy: number } | null = null
      let scanBox: { minx: number; maxx: number; miny: number; maxy: number } | null = null

      const drawRover = () => {
        const ahead = pointOnRoute(dist + 0.2)
        const tilt = ahead.x !== rover.x
        const s = 0.55
        const base = drawBox(
          rover.x + (tilt ? 0 : 0.05),
          rover.y + (tilt ? 0.05 : 0),
          s,
          0.32,
          '#ffffff',
          '#7b3dff',
          '#9b5cff',
        )
        // head light
        ctx.beginPath()
        const hl = P(rover.x + 0.5, rover.y + 0.5, 0.42)
        ctx.arc(hl.x, hl.y, 3, 0, Math.PI * 2)
        ctx.fillStyle = '#FF9A3D'
        ctx.shadowColor = '#FF9A3D'
        ctx.shadowBlur = 12
        ctx.fill()
        ctx.shadowBlur = 0
        const xs = [base.t0.x, base.t1.x, base.t2.x, base.t3.x, base.g2.x]
        const ys = [base.t0.y, base.t1.y, base.t2.y, base.t3.y, base.g2.y]
        roverBox = { minx: Math.min(...xs), maxx: Math.max(...xs), miny: Math.min(...ys), maxy: Math.max(...ys) }
      }

      sorted.forEach((b, idx) => {
        if (!roverDrawn && b.i + b.j > roverDepth) {
          drawRover()
          roverDrawn = true
        }
        const res = drawBox(b.i, b.j, b.s, b.h)
        if (b.led >= 0) {
          const phase = moving ? 0.55 + 0.45 * Math.sin(now / 600 + b.led * 12) : 1
          const c = P(b.i + 0.5, b.j + 0.5, b.h)
          ctx.save()
          ctx.globalAlpha = phase
          ctx.fillStyle = b.ledColor
          ctx.shadowColor = b.ledColor
          ctx.shadowBlur = 14
          ctx.beginPath()
          ctx.ellipse(c.x, c.y, TW * 0.1, TW * 0.05, 0, 0, Math.PI * 2)
          ctx.fill()
          ctx.restore()
        }
        if (idx === scanTarget) {
          const xs = [res.t0.x, res.t1.x, res.t2.x, res.t3.x, res.g2.x]
          const ys = [res.t0.y, res.t1.y, res.t2.y, res.t3.y, res.g2.y]
          scanBox = { minx: Math.min(...xs), maxx: Math.max(...xs), miny: Math.min(...ys), maxy: Math.max(...ys) }
        }
      })
      if (!roverDrawn) drawRover()

      // detection overlays
      const bracket = (bx: { minx: number; maxx: number; miny: number; maxy: number }, color: string, label: string, pad: number, alpha = 1) => {
        const x0 = bx.minx - pad
        const y0 = bx.miny - pad
        const x1 = bx.maxx + pad
        const y1 = bx.maxy + pad
        const k = Math.min(12, (x1 - x0) / 3)
        ctx.save()
        ctx.globalAlpha = alpha
        ctx.strokeStyle = color
        ctx.lineWidth = 2
        ctx.beginPath()
        ctx.moveTo(x0, y0 + k)
        ctx.lineTo(x0, y0)
        ctx.lineTo(x0 + k, y0)
        ctx.moveTo(x1 - k, y0)
        ctx.lineTo(x1, y0)
        ctx.lineTo(x1, y0 + k)
        ctx.moveTo(x1, y1 - k)
        ctx.lineTo(x1, y1)
        ctx.lineTo(x1 - k, y1)
        ctx.moveTo(x0 + k, y1)
        ctx.lineTo(x0, y1)
        ctx.lineTo(x0, y1 - k)
        ctx.stroke()
        ctx.lineWidth = 1
        ctx.globalAlpha = alpha * 0.35
        ctx.strokeRect(x0, y0, x1 - x0, y1 - y0)
        ctx.globalAlpha = alpha
        ctx.font = '500 11px "JetBrains Mono", monospace'
        const tw = ctx.measureText(label).width + 12
        ctx.fillStyle = color
        ctx.fillRect(x0 - 1, y0 - 20, tw, 18)
        ctx.fillStyle = '#fff'
        ctx.fillText(label, x0 + 5, y0 - 7)
        ctx.restore()
      }

      if (scanBox && !reduce) {
        const a = Math.sin(Math.min(1, scanT / 2.4) * Math.PI)
        bracket(scanBox, '#3D8BFF', `obstacle ${(0.8 + (scanTarget % 17) / 100).toFixed(2)}`, 4, a)
      }
      if (roverBox) bracket(roverBox, '#E64FC4', `ugv_01  ${conf.toFixed(2)}`, 8)

      if (visible && !reduce && !pausedRef.current) raf = requestAnimationFrame(draw)
    }

    resize()
    const kick = () => {
      cancelAnimationFrame(raf)
      last = performance.now()
      raf = requestAnimationFrame(draw)
    }
    kick()

    const ro = new ResizeObserver(() => {
      resize()
      kick()
    })
    ro.observe(box)
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      if (visible) kick()
    })
    io.observe(box)
    document.fonts?.ready.then(kick)

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
    }
  }, [theme, reduce, paused])

  return (
    <div ref={wrap} className={`relative ${className}`}>
      <canvas
        ref={ref}
        role="img"
        aria-label={u('visionLabel')}
        className="absolute inset-0 [mask-image:radial-gradient(ellipse_62%_70%_at_50%_45%,#000_45%,transparent_100%)]"
      />
      {!reduce && (
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          className="absolute bottom-4 right-4 grid size-9 place-items-center rounded-full border border-line bg-surface/70 text-mute backdrop-blur transition hover:text-ink"
          aria-label={paused ? u('playAnim') : u('pauseAnim')}
          title={paused ? u('playAnim') : u('pauseAnim')}
        >
          {paused ? <Play size={14} /> : <Pause size={14} />}
        </button>
      )}
    </div>
  )
}
