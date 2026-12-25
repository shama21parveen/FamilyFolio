import { motion } from 'framer-motion'

const WORDS = ['Mutual funds', 'Shares', 'Fixed deposits', 'Gold', 'Bonds', 'XIRR', 'Family view', 'PDF report']

export default function Ticker() {
  return (
    <div className="overflow-hidden bg-gold py-3 text-deep" aria-hidden="true">
      <motion.div className="flex w-max" animate={{ x: ['0%', '-50%'] }} transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}>
        {[...WORDS, ...WORDS, ...WORDS, ...WORDS].map((w, i) => (
          <span key={i} className="whitespace-nowrap px-6 text-lg font-extrabold">{w}<span className="pl-12">◆</span></span>
        ))}
      </motion.div>
    </div>
  )
}
