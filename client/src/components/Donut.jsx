import { useState } from 'react'
import { motion } from 'framer-motion'
import { TYPES } from '../api/store'
import { inr } from '../utils/finance'

export default function Donut({ holdings }) {
  const [active, setActive] = useState(null)
  const total = holdings.reduce((s, h) => s + h.current, 0)
  let offset = 0
  const parts = Object.entries(TYPES)
    .map(([key, t]) => ({ key, ...t, value: holdings.filter((h) => h.type === key).reduce((s, h) => s + h.current, 0) }))
    .filter((p) => p.value > 0)
    .map((p) => { const part = { ...p, share: p.value / total, start: offset }; offset += part.share; return part })
  const shown = parts.find((p) => p.key === active)

  if (!total) return <p className="text-ink/60">Add an investment to see where the money is.</p>
  return (
    <div className="flex flex-col items-center gap-6 sm:flex-row">
      <div className="relative h-52 w-52 shrink-0">
        <svg viewBox="0 0 120 120" className="-rotate-90">
          {parts.map((p) => (
            <motion.circle key={p.key} cx="60" cy="60" r="48" fill="none" stroke={p.color}
              initial={{ pathLength: 0 }} animate={{ pathLength: p.share, strokeWidth: active === p.key ? 22 : 16 }}
              transition={{ duration: 0.8 }} style={{ rotate: p.start * 360, originX: '50%', originY: '50%' }} />
          ))}
        </svg>
        <div className="absolute inset-0 grid place-content-center text-center">
          <span className="text-sm text-ink/60">{shown ? shown.label : 'Total'}</span>
          <span className="font-display text-xl font-bold">{inr(shown ? shown.value : total)}</span>
        </div>
      </div>
      <ul className="w-full space-y-1">
        {parts.map((p) => (
          <li key={p.key}>
            <button className="flex w-full items-center gap-3 rounded-lg px-2 py-1.5 hover:bg-mist"
              onMouseEnter={() => setActive(p.key)} onMouseLeave={() => setActive(null)}
              onFocus={() => setActive(p.key)} onBlur={() => setActive(null)}>
              <i className="h-3 w-3 rounded-full" style={{ background: p.color }} />
              <span className="flex-1 text-left">{p.label}</span>
              <b>{Math.round(p.share * 100)}%</b>
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}
