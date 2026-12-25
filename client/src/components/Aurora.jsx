import { motion } from 'framer-motion'

// Behte hue gradient colors + ghoomti geometric shapes
export function Blobs({ colors }) {
  return colors.map((color, i) => (
    <span key={i} className={`blob blob-${i}`} style={{ background: `radial-gradient(circle, ${color} 0%, transparent 68%)` }} />
  ))
}

const SHAPES = {
  quarter: <path d="M0 0H100A100 100 0 0 1 0 100Z" />,
  half: <path d="M0 50A50 50 0 0 1 100 50Z" />,
  ring: <circle cx="50" cy="50" r="36" fill="none" stroke="currentColor" strokeWidth="24" />,
  diamond: <path d="M50 0C58 32 68 42 100 50C68 58 58 68 50 100C42 68 32 58 0 50C32 42 42 32 50 0Z" />,
  triangle: <path d="M50 8L96 90H4Z" />,
}
const SPOTS = [
  ['quarter', 'left-[4%] top-[14%]', 90], ['ring', 'right-[6%] top-[10%]', 110],
  ['diamond', 'left-[10%] bottom-[10%]', 70], ['half', 'right-[9%] bottom-[14%]', 100],
  ['triangle', 'right-[30%] top-[4%]', 40],
]

export function Shapes({ colors, opacity = 0.85 }) {
  return SPOTS.map(([kind, position, size], i) => (
    <motion.svg key={kind} viewBox="0 0 100 100" width={size} height={size} fill="currentColor"
      className={`absolute hidden md:block ${position}`} style={{ color: colors[i % colors.length], opacity }}
      initial={{ scale: 0 }} animate={{ scale: 1, rotate: i % 2 ? -360 : 360, y: [0, -24, 0] }}
      transition={{
        scale: { type: 'spring', delay: i * 0.1 },
        rotate: { duration: 30 + i * 8, repeat: Infinity, ease: 'linear' },
        y: { duration: 6 + i, repeat: Infinity, ease: 'easeInOut' },
      }}>
      {SHAPES[kind]}
    </motion.svg>
  ))
}
