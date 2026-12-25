import { motion } from 'framer-motion'

// Har tile mein us investment ka chhota chalta hua chitra
const once = { once: true, amount: 0.4 }
const draw = { initial: { pathLength: 0 }, whileInView: { pathLength: 1 }, viewport: once, transition: { duration: 1.8, ease: 'easeInOut' } }
const loop = (duration, delay = 0) => ({ duration, delay, repeat: Infinity, ease: 'easeInOut' })

const Growth = () => (
  <svg viewBox="0 0 300 110" className="w-full" fill="none">
    <motion.path {...draw} d="M0 100C40 96 55 70 90 74S140 52 170 56S230 20 300 8" stroke="#C9A45C" strokeWidth="3" />
    {[[90, 74], [170, 56], [296, 9]].map(([x, y], i) => (
      <motion.circle key={x} cx={x} cy={y} r="5" fill="#fff" animate={{ r: [4, 7, 4] }} transition={loop(2, i * 0.4)} />
    ))}
  </svg>
)
const Candles = () => (
  <div className="flex h-24 items-end gap-2">
    {[45, 70, 38, 85, 60, 95, 72].map((h, i) => (
      <motion.span key={i} className={`flex-1 rounded-sm ${i % 3 === 2 ? 'bg-red-400' : 'bg-emerald-400'}`}
        animate={{ height: [`${h}%`, `${Math.max(h - 25, 20)}%`, `${h}%`] }} transition={loop(3, i * 0.2)} />
    ))}
  </div>
)
const Ring = () => (
  <svg viewBox="0 0 120 120" className="mx-auto h-28 -rotate-90" fill="none" strokeWidth="10">
    <circle cx="60" cy="60" r="48" stroke="rgba(255,255,255,.12)" />
    <motion.circle cx="60" cy="60" r="48" stroke="#C9A45C" strokeLinecap="round" initial={{ pathLength: 0 }} whileInView={{ pathLength: 0.75 }} viewport={once} transition={{ duration: 1.8 }} />
  </svg>
)
const Gold = () => (
  <div className="flex h-24 flex-col items-center justify-end gap-1">
    {[1, 2, 3].map((n) => (
      <motion.div key={n} initial={{ y: -40, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={once} transition={{ delay: (3 - n) * 0.25, type: 'spring' }}
        className="relative h-7 overflow-hidden rounded-t-md bg-gold" style={{ width: `${n * 30}%` }}>
        <motion.span className="absolute inset-y-0 w-6 -skew-x-12 bg-white/50" animate={{ left: ['-20%', '120%'] }} transition={{ ...loop(2.4, n * 0.2), repeatDelay: 1.5 }} />
      </motion.div>
    ))}
  </div>
)
const Coupons = () => (
  <div className="relative flex h-24 items-center justify-between">
    <span className="absolute inset-x-0 h-px bg-white/25" />
    {[0, 1, 2, 3, 4].map((i) => (
      <motion.span key={i} className="relative h-4 w-4 rounded-full border-2 border-gold bg-navy"
        animate={{ backgroundColor: ['#0B1F33', '#C9A45C', '#0B1F33'] }} transition={loop(2.5, i * 0.4)} />
    ))}
  </div>
)
const Tree = () => (
  <svg viewBox="0 0 300 120" className="w-full" fill="none" stroke="#C9A45C" strokeWidth="2">
    <motion.path {...draw} d="M150 24V60M50 96V60H250V96M150 60V96" />
    {[[150, 20], [50, 98], [150, 98], [250, 98]].map(([x, y], i) => (
      <motion.circle key={i} cx={x} cy={y} r="15" fill="#0B1F33" initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={once} transition={{ delay: 0.3 + i * 0.25, type: 'spring' }} />
    ))}
  </svg>
)

const TILES = [
  ['Mutual funds', 'Record SIPs and lump sums and watch their value.', Growth, 'lg:col-span-4'],
  ['Fixed deposits', 'See which maturity is coming next.', Ring, 'lg:col-span-2'],
  ['Shares', 'Keep the value of what you hold.', Candles, 'lg:col-span-2'],
  ['Gold', 'Coins and jewellery count too.', Gold, 'lg:col-span-2'],
  ['Bonds', 'Government and corporate bonds.', Coupons, 'lg:col-span-2'],
  ['The whole family', 'View one member or everyone together.', Tree, 'lg:col-span-6'],
]

export default function Bento() {
  return (
    <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-6" style={{ perspective: 1200 }}>
      {TILES.map(([title, text, Visual, span], i) => (
        <motion.article key={title} className={`flex flex-col justify-between gap-6 rounded-2xl border border-white/10 bg-navy p-6 text-white ${span}`}
          initial={{ opacity: 0, rotateX: -18, y: 40 }} whileInView={{ opacity: 1, rotateX: 0, y: 0 }} viewport={{ once: true }}
          transition={{ delay: (i % 3) * 0.1, duration: 0.6 }} whileHover={{ y: -6, borderColor: '#C9A45C' }}>
          <div className={span === 'lg:col-span-6' ? 'mx-auto w-full max-w-md' : ''}><Visual /></div>
          <div>
            <h3 className="text-xl font-extrabold">{title}</h3>
            <p className="mt-1 text-white/65">{text}</p>
          </div>
        </motion.article>
      ))}
    </div>
  )
}
