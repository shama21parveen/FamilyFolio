import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import { load, save } from '../api/store'
import { api } from '../api/client'

const Ctx = createContext(null)
export const useApp = () => useContext(Ctx)
const uid = () => Math.random().toString(36).slice(2, 9)
const SESSION = 'familyfolio-session'
const readSession = () => { try { return JSON.parse(localStorage.getItem(SESSION)) } catch { return null } }
const empty = { members: [], holdings: [] }

// Do mode: "Try the demo" (browser mein data) aur asli account (backend mein data)
export function AppProvider({ children }) {
  const [user, setUser] = useState(readSession)
  const [demo, setDemo] = useState(load)
  const [remote, setRemote] = useState(empty)
  const [loading, setLoading] = useState(() => Boolean(readSession()?.token))
  const [error, setError] = useState('')
  const token = user?.token
  const data = token ? remote : demo

  useEffect(() => save(demo), [demo])
  useEffect(() => {
    try { user ? localStorage.setItem(SESSION, JSON.stringify(user)) : localStorage.removeItem(SESSION) } catch { /* ignore */ }
  }, [user])

  const signOut = useCallback(() => { setUser(null); setRemote(empty); setError('') }, [])

  // request chalata hai; galti par message dikhata hai aur false deta hai
  const run = useCallback(async (task) => {
    setError('')
    try { await task(); return true } catch (err) {
      if (err.status === 401) signOut()
      else setError(err.message)
      return false
    }
  }, [signOut])

  useEffect(() => {
    if (!token) return
    let cancelled = false
    setLoading(true)
    run(async () => {
      const [members, holdings] = await Promise.all([api('/members', { token }), api('/holdings', { token })])
      if (!cancelled) setRemote({ members, holdings })
    }).finally(() => !cancelled && setLoading(false))
    return () => { cancelled = true }
  }, [token, run])

  const change = (fn) => (token ? setRemote : setDemo)((d) => ({ ...d, ...fn(d) }))

  const value = {
    user, ...data, loading, error,
    signOut,
    startDemo: () => setUser({ name: 'Guest' }),
    async authenticate(mode, form) {
      const result = await api(`/auth/${mode}`, { method: 'POST', body: form })
      setRemote(empty)
      setLoading(true)
      setUser({ ...result.user, token: result.token })
    },
    addMember: (m) => run(async () => {
      const member = token ? await api('/members', { method: 'POST', body: m, token }) : { ...m, id: uid() }
      change((d) => ({ members: [...d.members, member] }))
    }),
    removeMember: (id) => run(async () => {
      if (token) await api(`/members/${id}`, { method: 'DELETE', token })
      change((d) => ({ members: d.members.filter((m) => m.id !== id), holdings: d.holdings.filter((h) => h.memberId !== id) }))
    }),
    saveHolding: (item) => run(async () => {
      let saved = item.id ? item : { ...item, id: uid() }
      if (token) saved = await api(item.id ? `/holdings/${item.id}` : '/holdings', { method: item.id ? 'PUT' : 'POST', body: item, token })
      change((d) => ({ holdings: item.id ? d.holdings.map((h) => (h.id === item.id ? saved : h)) : [...d.holdings, saved] }))
    }),
    importHoldings: (items) => run(async () => {
      const saved = token ? await api('/holdings/bulk', { method: 'POST', body: { items }, token }) : items.map((i) => ({ ...i, id: uid() }))
      change((d) => ({ holdings: [...d.holdings, ...saved] }))
    }),
    removeHolding: (id) => run(async () => {
      if (token) await api(`/holdings/${id}`, { method: 'DELETE', token })
      change((d) => ({ holdings: d.holdings.filter((h) => h.id !== id) }))
    }),
  }
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}
