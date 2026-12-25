import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Card from '../components/Card'
import { useApp } from '../context/AppContext'
import { TYPES } from '../api/store'
import { inr } from '../utils/finance'
import { download, fromCSV, toCSV } from '../utils/csv'

export default function Investments() {
  const { members, holdings, saveHolding, removeHolding, importHoldings } = useApp()
  const blank = { memberId: members[0]?.id || '', type: 'mf', name: '', invested: '', current: '', date: '', maturity: '' }
  const [form, setForm] = useState(null)
  const [filter, setFilter] = useState('all')
  const [error, setError] = useState('')
  const set = (k) => (e) => { setForm({ ...form, [k]: e.target.value }); setError('') }
  const [query, setQuery] = useState('')
  const [sort, setSort] = useState('current')
  const [message, setMessage] = useState('')
  const list = holdings
    .filter((h) => (filter === 'all' || h.type === filter) && h.name.toLowerCase().includes(query.toLowerCase()))
    .sort((a, b) => (sort === 'name' ? a.name.localeCompare(b.name) : sort === 'date' ? b.date.localeCompare(a.date) : b.current - a.current))
  const importFile = async (e) => {
    const file = e.target.files[0]
    e.target.value = ''
    if (!file) return
    const { items, skipped } = fromCSV(await file.text(), members)
    if (!(await importHoldings(items))) return setMessage('')
    setMessage(`Imported ${items.length} rows. Skipped ${skipped} rows with a missing or wrong value.`)
  }

  const submit = async (e) => {
    e.preventDefault()
    if (!form.name.trim()) return setError('Enter a name for this investment.')
    if (!(+form.invested > 0) || form.current === '' || !(+form.current >= 0)) return setError('Enter the invested amount and the value today.')
    if (!form.date || new Date(form.date) > new Date()) return setError('Pick the date you invested. It cannot be in the future.')
    const ok = await saveHolding({ ...form, invested: +form.invested, current: +form.current, maturity: form.type === 'fd' ? form.maturity : '' })
    if (ok) setForm(null)
  }
  const field = (label, key, props) => (
    <label className="text-sm font-semibold">{label}<input className="field mt-1" value={form[key]} onChange={set(key)} {...props} /></label>
  )

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-3xl font-bold">Investments</h1>
        <button className="btn-dark" disabled={!members.length} onClick={() => { setForm(blank); setError('') }}>Add investment</button>
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <input className="field !w-auto flex-1" type="search" placeholder="Search by name" aria-label="Search by name" value={query} onChange={(e) => setQuery(e.target.value)} />
        <select className="field !w-auto" aria-label="Sort by" value={sort} onChange={(e) => setSort(e.target.value)}>
          <option value="current">Highest value</option>
          <option value="date">Newest</option>
          <option value="name">Name A to Z</option>
        </select>
        <label className="btn cursor-pointer border border-navy bg-white focus-within:ring-2">Import CSV<input type="file" accept=".csv" onChange={importFile} className="sr-only" /></label>
        <button className="btn border border-navy bg-white" onClick={() => download('familyfolio.csv', toCSV(holdings, members))}>Export CSV</button>
      </div>
      <p role="status" className="text-sm font-semibold">{message}</p>
      {!members.length && <p>Add a family member first, on the Family page.</p>}

      <AnimatePresence>
        {form && (
          <motion.form noValidate onSubmit={submit} initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
            <div className="panel grid gap-4 md:grid-cols-3">
              <label className="text-sm font-semibold">Member<select className="field mt-1" value={form.memberId} onChange={set('memberId')}>{members.map((m) => <option key={m.id} value={m.id}>{m.name}</option>)}</select></label>
              <label className="text-sm font-semibold">Type<select className="field mt-1" value={form.type} onChange={set('type')}>{Object.entries(TYPES).map(([k, t]) => <option key={k} value={k}>{t.label}</option>)}</select></label>
              {field('Name', 'name')}
              {field('Invested (₹)', 'invested', { type: 'number', min: 1 })}
              {field('Value today (₹)', 'current', { type: 'number', min: 0 })}
              {field('Invested on', 'date', { type: 'date' })}
              {form.type === 'fd' && field('Matures on', 'maturity', { type: 'date' })}
              <p role="alert" className="text-sm text-danger md:col-span-3">{error}</p>
              <div className="flex gap-3 md:col-span-3">
                <button className="btn-gold">Save investment</button>
                <button type="button" className="btn" onClick={() => setForm(null)}>Cancel</button>
              </div>
            </div>
          </motion.form>
        )}
      </AnimatePresence>

      <div className="flex flex-wrap gap-2">
        {[['all', 'All'], ...Object.entries(TYPES).map(([k, t]) => [k, t.label])].map(([k, label]) => (
          <button key={k} aria-pressed={filter === k} onClick={() => setFilter(k)} className={`rounded-lg border border-slate-300 px-4 py-1.5 ${filter === k ? 'bg-navy text-mist' : 'bg-white'}`}>{label}</button>
        ))}
      </div>

      {list.length === 0 && <p className="panel">Nothing here yet. Use “Add investment” to create one.</p>}
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence>
          {list.map((h) => (
            <Card as="li" layout key={h.id} initial="hidden" animate="show" exit={{ opacity: 0, scale: 0.9 }} whileHover={{ y: -4 }}
              className="flex flex-col gap-4 border-t-4" style={{ borderTopColor: TYPES[h.type].color }}>
              <div>
                <p className="font-bold">{h.name}</p>
                <p className="text-sm text-ink/60">{TYPES[h.type].label}, {members.find((m) => m.id === h.memberId)?.name}</p>
              </div>
              <div>
                <p className="text-2xl font-extrabold">{inr(h.current)}</p>
                <p className={`text-sm font-semibold ${h.current >= h.invested ? 'text-leaf' : 'text-danger'}`}>{h.current >= h.invested ? '+' : '−'}{inr(Math.abs(h.current - h.invested))}</p>
              </div>
              <div className="relative z-10 mt-auto flex gap-4 border-t border-slate-100 pt-3 text-sm">
                <button className="underline" onClick={() => { setForm(h); setError(''); window.scrollTo({ top: 0, behavior: 'smooth' }) }}>Edit</button>
                <button className="text-danger underline" onClick={() => window.confirm(`Delete ${h.name}?`) && removeHolding(h.id)}>Delete</button>
              </div>
            </Card>
          ))}
        </AnimatePresence>
      </ul>
    </div>
  )
}
