import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { animate, motion } from 'framer-motion'
import { useApp } from '../context/AppContext'
import Card, { stagger } from '../components/Card'
import Donut from '../components/Donut'
import { inr, summary } from '../utils/finance'

function CountUp({ value }) {
  const [v, setV] = useState(0)
  useEffect(() => {
    const c = animate(0, value, { duration: 1, onUpdate: setV })
    return () => c.stop()
  }, [value])
  return <>{inr(v)}</>
}

export default function Dashboard() {
  const { user, members, holdings } = useApp()
  const [who, setWho] = useState('all')
  const list = who === 'all' ? holdings : holdings.filter((h) => h.memberId === who)
  const s = summary(list)
  const family = summary(holdings).current
  const fds = list.filter((h) => h.maturity && new Date(h.maturity) >= new Date(new Date().toDateString()))
    .sort((a, b) => a.maturity.localeCompare(b.maturity))

  return (
    <motion.div variants={stagger} initial="hidden" animate="show" className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-3xl font-bold">Namaste, {user.name}</h1>
        <div className="no-print flex flex-wrap gap-3">
        <button className="btn-dark" onClick={() => window.print()}>Save report as PDF</button>
        <select aria-label="Show investments of" className="field !w-auto" value={who} onChange={(e) => setWho(e.target.value)}>
          <option value="all">Whole family</option>
          {members.map((m) => <option key={m.id} value={m.id}>{m.name}</option>)}
        </select>
        </div>
      </div>

      <section className="grid gap-6 rounded-xl bg-navy p-7 text-mist md:grid-cols-[1.5fr_1fr]">
        <div>
          <p className="text-mist/70">Worth today</p>
          <p className="font-display text-5xl font-extrabold text-white md:text-6xl"><CountUp value={s.current} /></p>
        </div>
        <dl className="space-y-2 self-center">
          <div className="flex justify-between"><dt>Invested</dt><dd className="font-bold">{inr(s.invested)}</dd></div>
          <div className="flex justify-between"><dt>{s.profit < 0 ? 'Loss' : 'Profit'}</dt><dd className={`font-bold ${s.profit < 0 ? 'text-pink-300' : 'text-emerald-300'}`}>{inr(Math.abs(s.profit))} ({s.pct.toFixed(1)}%)</dd></div>
          <div className="flex justify-between"><dt>XIRR (yearly)</dt><dd className="font-bold">{s.xirr === null ? 'Not enough data' : `${s.xirr.toFixed(1)}%`}</dd></div>
        </dl>
      </section>

      <div className="grid gap-4 sm:grid-cols-3">
        {[['Investments', list.length], ['Family members', who === 'all' ? members.length : 1], ['Upcoming FD maturities', fds.length]].map(([label, count]) => (
          <Card key={label}><p className="text-ink/60">{label}</p><p className="text-3xl font-extrabold">{count}</p></Card>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card as="section">
          <h2 className="mb-4 text-xl font-bold">Where the money is</h2>
          <Donut key={who} holdings={list} />
        </Card>
        <Card as="section">
          <h2 className="mb-4 text-xl font-bold">Family share</h2>
          {members.map((m) => {
            const value = summary(holdings.filter((h) => h.memberId === m.id)).current
            return (
              <button key={m.id} onClick={() => setWho(m.id)} className="mb-4 block w-full text-left">
                <span className="flex justify-between"><span>{m.name}</span><b>{inr(value)}</b></span>
                <span className="mt-1 block h-3 rounded-full bg-mist">
                  <motion.span className="block h-full rounded-full bg-navy" initial={{ width: 0 }} animate={{ width: `${family ? (value / family) * 100 : 0}%` }} />
                </span>
              </button>
            )
          })}
          <Link to="/members" className="font-bold underline">Manage family</Link>
        </Card>
      </div>

      <Card as="section">
        <h2 className="mb-3 text-xl font-bold">Fixed deposits maturing next</h2>
        {fds.length === 0 && <p className="text-ink/60">No upcoming maturity. Add a fixed deposit with a maturity date.</p>}
        {fds.map((h) => (
          <p key={h.id} className="flex flex-wrap justify-between gap-2 border-t border-navy/10 py-2">
            <span>{h.name}</span>
            <span>{new Date(h.maturity).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
          </p>
        ))}
      </Card>
    </motion.div>
  )
}
