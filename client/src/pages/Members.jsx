import { useState } from 'react'
import { motion } from 'framer-motion'
import Card, { stagger } from '../components/Card'
import { useApp } from '../context/AppContext'
import { inr, summary } from '../utils/finance'

export default function Members() {
  const { members, holdings, addMember, removeMember } = useApp()
  const [f, setF] = useState({ name: '', relation: '' })
  const [error, setError] = useState('')
  const submit = async (e) => {
    e.preventDefault()
    if (!f.name.trim() || !f.relation.trim()) return setError('Enter both name and relation.')
    setError('')
    if (await addMember(f)) setF({ name: '', relation: '' })
  }
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Family</h1>
      <form onSubmit={submit} className="panel flex flex-wrap gap-3">
        <input className="field !w-auto flex-1" placeholder="Name" aria-label="Name" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} />
        <input className="field !w-auto flex-1" placeholder="Relation, like Sister" aria-label="Relation" value={f.relation} onChange={(e) => setF({ ...f, relation: e.target.value })} />
        <button className="btn-gold">Add member</button>
        <p role="alert" className="w-full text-sm text-danger">{error}</p>
      </form>
      <motion.div variants={stagger} initial="hidden" animate="show" className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {members.map((m) => (
          <Card key={m.id} whileHover={{ y: -4 }}>
            <div className="grid h-11 w-11 place-items-center rounded-lg bg-navy text-lg font-bold text-white">{m.name[0].toUpperCase()}</div>
            <h2 className="mt-4 text-2xl font-bold">{m.name}</h2>
            <p className="text-ink/60">{m.relation}</p>
            <p className="mt-3 text-2xl font-extrabold">{inr(summary(holdings.filter((h) => h.memberId === m.id)).current)}</p>
            <button className="mt-3 text-sm underline" onClick={() => window.confirm(`Remove ${m.name} and their investments?`) && removeMember(m.id)}>Remove</button>
          </Card>
        ))}
      </motion.div>
    </div>
  )
}
