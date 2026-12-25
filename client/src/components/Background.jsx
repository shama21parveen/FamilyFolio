import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'

// Har page ka apna finance-inspired animation
const THEMES = {
  '/': { bg: '#0B1F33', ink: '201,164,92', kind: 'trend' },
  '/guide': { bg: '#F5F7FA', ink: '11,31,51', kind: 'trend' },
  '/login': { bg: '#0B1F33', ink: '201,164,92', kind: 'horizon' },
  '/signup': { bg: '#10283F', ink: '143,184,220', kind: 'horizon' },
  '/dashboard': { bg: '#F5F7FA', ink: '21,127,91', kind: 'trend' },
  '/investments': { bg: '#F4F6FB', ink: '47,102,144', kind: 'candles' },
  '/members': { bg: '#F8F6F1', ink: '138,109,47', kind: 'network' },
}

const DRAW = {
  trend(c, w, h, t, ink) {
    for (let k = 0; k < 3; k++) {
      const y = (x) => h * (0.78 - k * 0.11) - (x / w) * h * 0.2 + Math.sin(x / 140 + t * 0.35 + k * 2) * 22 + Math.sin(x / 47 - t * 0.5 + k) * 7
      c.beginPath(); c.moveTo(0, y(0))
      for (let x = 8; x <= w + 8; x += 8) c.lineTo(x, y(x))
      c.strokeStyle = `rgba(${ink},${0.3 - k * 0.07})`; c.stroke()
      if (k === 0) {
        c.lineTo(w, h); c.lineTo(0, h)
        const g = c.createLinearGradient(0, h * 0.5, 0, h)
        g.addColorStop(0, `rgba(${ink},0.12)`); g.addColorStop(1, `rgba(${ink},0)`)
        c.fillStyle = g; c.fill()
      }
    }
  },
  horizon(c, w, h, t, ink) {
    const top = h * 0.55
    for (let i = 0; i < 14; i++) {
      const p = ((i + t * 0.25) % 14) / 14
      const y = top + p * p * (h - top)
      c.strokeStyle = `rgba(${ink},${p * 0.4})`
      c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke()
    }
    c.strokeStyle = `rgba(${ink},0.16)`
    for (let i = -12; i <= 12; i++) {
      c.beginPath(); c.moveTo(w / 2 + i * 36, top); c.lineTo(w / 2 + i * w * 0.16, h); c.stroke()
    }
  },
  candles(c, w, h, t, ink) {
    const gap = 34, shift = (t * 14) % gap
    for (let i = -1; i < w / gap + 1; i++) {
      const n = i + Math.floor((t * 14) / gap)
      const mid = h * 0.8 + Math.sin(n * 0.45) * h * 0.07 + Math.sin(n * 1.7) * 18
      const size = 18 + Math.abs(Math.sin(n * 2.3)) * 46
      const x = i * gap - shift
      c.fillStyle = `rgba(${ink},${Math.sin(n * 3.1) > 0 ? 0.16 : 0.08})`
      c.fillRect(x, mid - size / 2, 12, size)
      c.fillRect(x + 5, mid - size / 2 - 14, 2, size + 28)
    }
  },
  network(c, w, h, t, ink, dots) {
    const p = dots.map((d) => [d.x * w + Math.sin(t * 0.2 + d.y * 9) * 30, d.y * h + Math.cos(t * 0.18 + d.x * 9) * 30])
    p.forEach(([x, y], i) => {
      c.fillStyle = `rgba(${ink},0.35)`
      c.beginPath(); c.arc(x, y, 2.5, 0, 7); c.fill()
      for (let j = i + 1; j < p.length; j++) {
        const d = Math.hypot(x - p[j][0], y - p[j][1])
        if (d < 180) {
          c.strokeStyle = `rgba(${ink},${0.22 * (1 - d / 180)})`
          c.beginPath(); c.moveTo(x, y); c.lineTo(p[j][0], p[j][1]); c.stroke()
        }
      }
    })
  },
}

function Scene({ theme }) {
  const ref = useRef(null)
  useEffect(() => {
    const canvas = ref.current
    const c = canvas.getContext('2d')
    const dots = Array.from({ length: 38 }, () => ({ x: Math.random(), y: Math.random() }))
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    let frame
    const paint = (ms = 0) => {
      const w = window.innerWidth, h = window.innerHeight
      if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h }
      c.clearRect(0, 0, w, h)
      c.lineWidth = 1.4
      DRAW[theme.kind](c, w, h, still ? 4 : ms / 1000, theme.ink, dots)
    }
    const loop = (ms) => { paint(ms); if (!still) frame = requestAnimationFrame(loop) }
    frame = requestAnimationFrame(loop)
    const resize = () => still && paint()
    window.addEventListener('resize', resize)
    return () => { cancelAnimationFrame(frame); window.removeEventListener('resize', resize) }
  }, [theme])
  return (
    <motion.canvas ref={ref} className="absolute inset-0" initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -40 }} transition={{ duration: 0.7 }} />
  )
}

export default function Background() {
  const { pathname } = useLocation()
  const theme = THEMES[pathname] || THEMES['/']
  return (
    <motion.div aria-hidden="true" className="no-print pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      initial={false} animate={{ backgroundColor: theme.bg }} transition={{ duration: 0.6 }}>
      <AnimatePresence initial={false}><Scene key={pathname} theme={theme} /></AnimatePresence>
    </motion.div>
  )
}
