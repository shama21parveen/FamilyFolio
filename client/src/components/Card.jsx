import { motion, useMotionTemplate, useMotionValue } from 'framer-motion'

// Cards ek ke baad ek aate hain
export const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.08 } } }
const rise = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { duration: 0.4 } } }

// Mouse ke saath halki roshni wala card
export default function Card({ as = 'article', children, className = '', ...props }) {
  const Tag = motion[as]
  const x = useMotionValue(-300), y = useMotionValue(-300)
  const glow = useMotionTemplate`radial-gradient(260px at ${x}px ${y}px, rgba(201,164,92,0.18), transparent 75%)`
  const move = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    x.set(e.clientX - r.left); y.set(e.clientY - r.top)
  }
  return (
    <Tag variants={rise} onPointerMove={move} onPointerLeave={() => { x.set(-300); y.set(-300) }}
      className={`relative overflow-hidden rounded-xl border border-slate-200 bg-white p-6 transition-shadow hover:shadow-lg ${className}`} {...props}>
      <motion.span aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ background: glow }} />
      <div className="relative flex h-full flex-col gap-[inherit]">{children}</div>
    </Tag>
  )
}
