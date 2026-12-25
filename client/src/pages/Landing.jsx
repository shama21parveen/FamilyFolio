import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion, useScroll } from 'framer-motion'
import Ticker from '../components/Ticker'
import Coins3D from '../components/Coins3D'
import Logo from '../components/Logo'
import Sections from '../components/Sections'
import Footer from '../components/Footer'
import { useApp } from '../context/AppContext'
import { inr } from '../utils/finance'

const faq = [
  ['What can I track?', 'Mutual funds, shares, fixed deposits, gold and bonds, for every person in your family.'],
  ['What does XIRR mean?', 'It is your yearly return when money went in on different dates.'],
  ['Where is my data kept?', 'The demo keeps data in your own browser. An account keeps it in the app database. Please use sample figures.'],
]

export default function Landing() {
  const { user, startDemo } = useApp()
  const { scrollYProgress } = useScroll()
  const account = Boolean(user?.token) // demo guest ko Log in / Sign up dikhna chahiye
  const go = useNavigate()
  const [monthly, setMonthly] = useState(5000)
  const [years, setYears] = useState(10)
  const [open, setOpen] = useState(0)
  const r = 0.12 / 12
  const n = years * 12
  const future = monthly * ((Math.pow(1 + r, n) - 1) / r) * (1 + r)
  // login ho toh demo se account replace nahi karna
  const demo = () => { if (!user) startDemo(); go('/dashboard') }

  return (
    <>
      <motion.div aria-hidden="true" className="fixed inset-x-0 top-0 z-50 h-1 origin-left bg-gold" style={{ scaleX: scrollYProgress }} />
      <div className="text-mist">
        <header className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5">
          <Logo />
          <div className="flex items-center gap-4">
            <Link to="/guide" className="font-semibold hover:text-gold">Guide</Link>
            {account ? <Link to="/dashboard" className="btn-gold">Open dashboard</Link> : (
              <>
                <Link to="/login" className="font-semibold hover:text-gold">Log in</Link>
                <Link to="/signup" className="btn-gold hidden sm:inline-flex">Sign up</Link>
              </>
            )}
          </div>
        </header>
        <section className="mx-auto grid max-w-6xl items-center gap-4 px-5 pb-12 pt-6 md:grid-cols-2">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <h1 className="text-5xl font-extrabold leading-[1.05] md:text-7xl">
              {['Your family’s', 'wealth, in one', 'clear view.'].map((line, i) => (
                <span key={line} className="block overflow-hidden pb-1">
                  <motion.span className={`block ${i === 2 ? 'bg-gradient-to-r from-gold via-amber-100 to-gold bg-clip-text text-transparent' : ''}`} initial={{ y: '110%' }} animate={{ y: 0 }} transition={{ delay: i * 0.18, duration: 0.7, ease: 'easeOut' }}>{line}</motion.span>
                </span>
              ))}
            </h1>
            <p className="mt-6 max-w-md text-lg text-mist/80">Track mutual funds, shares, deposits, gold and bonds for every family member, with returns calculated for you.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <button onClick={demo} className="btn-gold">{account ? 'Open dashboard' : 'Try the demo'}</button>
              {!account && <Link to="/signup" className="btn border border-mist/40 hover:bg-mist/10">Create account</Link>}
            </div>
          </motion.div>
          <div className="relative h-[340px] md:h-[520px]">
            <Coins3D />
            {[['Sample net worth', '₹9,83,300', 'left-0 top-6'], ['Sample XIRR', '9.4% a year', 'right-0 bottom-8']].map(([label, value, pos], i) => (
              <motion.div key={label} className={`absolute ${pos} rounded-xl border border-white/20 bg-white/10 px-4 py-3 backdrop-blur`}
                initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1, y: [0, -12, 0] }}
                transition={{ delay: 1 + i * 0.3, y: { duration: 5, delay: i, repeat: Infinity, ease: 'easeInOut' } }}>
                <p className="text-xs text-mist/70">{label}</p>
                <p className="text-xl font-extrabold">{value}</p>
              </motion.div>
            ))}
          </div>
        </section>
      </div>

      <Ticker />
      <Sections />

      <div className="bg-white">
      <section className="mx-auto grid max-w-6xl gap-10 px-5 py-20 md:grid-cols-2">
        <div>
          <h2 className="text-4xl font-bold">What could a monthly SIP become?</h2>
          <p className="mt-4 max-w-md text-ink/70">Move the sliders. This assumes 12% a year, which is only an example. Real returns change and can be negative.</p>
        </div>
        <div className="panel">
          <label htmlFor="m" className="flex justify-between font-semibold"><span>Every month</span><span>{inr(monthly)}</span></label>
          <input id="m" type="range" min="500" max="50000" step="500" value={monthly} onChange={(e) => setMonthly(+e.target.value)} className="mb-5 w-full accent-navy" />
          <label htmlFor="y" className="flex justify-between font-semibold"><span>For</span><span>{years} years</span></label>
          <input id="y" type="range" min="1" max="30" value={years} onChange={(e) => setYears(+e.target.value)} className="w-full accent-navy" />
          <p className="mt-6 text-ink/60">You put in {inr(monthly * n)}. It could become</p>
          <p className="font-display text-5xl font-bold text-leaf">{inr(future)}</p>
        </div>
      </section>

      </div>

      <section className="bg-mist">
        <div className="mx-auto max-w-3xl px-5 py-16">
          <h2 className="mb-6 text-4xl font-bold text-ink">Questions</h2>
          {faq.map(([q, a], i) => (
            <div key={q} className="border-b border-slate-300">
              <button aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)} className="flex w-full justify-between py-4 text-left text-lg font-bold">
                {q}<span>{open === i ? '−' : '+'}</span>
              </button>
              <motion.div initial={false} animate={{ height: open === i ? 'auto' : 0 }} className="overflow-hidden">
                <p className="pb-4">{a}</p>
              </motion.div>
            </div>
          ))}
        </div>
      </section>
      <section className="px-5 py-24 text-center text-mist">
        <h2 className="text-4xl font-bold md:text-5xl">Bring your family’s finances together.</h2>
        <button onClick={demo} className="btn-gold mt-8">{account ? 'Open dashboard' : 'Try the demo'}</button>
      </section>
      <Footer />
    </>
  )
}
