import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'

const STEPS = [
  ['/dashboard', 'Welcome to FamilyFolio', 'This website keeps your whole family’s investments in one place. It tracks money, it does not move it.'],
  ['/dashboard', 'Dashboard', 'See what everything is worth today, your profit, your yearly return (XIRR) and where the money sits.'],
  ['/members', 'Family', 'Add each person whose investments you want to track.'],
  ['/investments', 'Investments', 'Add, edit, search or delete entries. You can also import and export CSV files.'],
  ['/dashboard', 'You are ready', 'Save a PDF report from here. Choose Tutorial at the top to see this again.'],
]

export default function Tour({ onClose }) {
  const ref = useRef(null)
  const [i, setI] = useState(0)
  const go = useNavigate()
  const [path, title, text] = STEPS[i]
  const last = i === STEPS.length - 1
  useEffect(() => { ref.current.showModal() }, [])
  useEffect(() => { go(path) }, [path, go])
  return (
    <dialog ref={ref} onClose={onClose} aria-labelledby="tour-title"
      className="mb-4 w-[min(30rem,calc(100vw-2rem))] rounded-xl p-0 text-ink shadow-2xl backdrop:bg-deep/40">
      <div className="h-1 bg-slate-200"><motion.div className="h-full bg-gold" animate={{ width: `${((i + 1) / STEPS.length) * 100}%` }} /></div>
      <div className="p-6">
        <p className="text-sm font-semibold text-ink/50">{i + 1} of {STEPS.length}</p>
        <AnimatePresence mode="wait">
          <motion.div key={i} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.2 }}>
            <h2 id="tour-title" className="mt-1 text-2xl font-extrabold">{title}</h2>
            <p className="mt-2 min-h-12 text-ink/70">{text}</p>
          </motion.div>
        </AnimatePresence>
        <div className="mt-5 flex items-center gap-3">
          <button className="mr-auto text-sm underline" onClick={() => ref.current.close()}>Skip tutorial</button>
          {i > 0 && <button className="btn border border-slate-300" onClick={() => setI(i - 1)}>Back</button>}
          <button className="btn-dark" onClick={() => (last ? ref.current.close() : setI(i + 1))}>{last ? 'Finish' : 'Next'}</button>
        </div>
      </div>
    </dialog>
  )
}
