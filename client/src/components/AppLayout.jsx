import { NavLink, Navigate, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { motion } from 'framer-motion'
import Tour from './Tour'
import { useApp } from '../context/AppContext'
import Logo from './Logo'
import Footer from './Footer'

export default function AppLayout() {
  const { user, signOut, loading, error } = useApp()
  const { pathname } = useLocation()
  const go = useNavigate()
  const [tour, setTour] = useState(() => { try { return !localStorage.getItem('familyfolio-tour') } catch { return false } })
  const closeTour = () => {
    try { localStorage.setItem('familyfolio-tour', 'done') } catch { /* ignore */ }
    setTour(false)
  }
  if (!user) return <Navigate to="/login" replace />
  const tabs = [['/dashboard', 'Dashboard'], ['/investments', 'Investments'], ['/members', 'Family']]
  return (
    <div className="flex min-h-screen flex-col">
      <header className="bg-navy text-mist">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-4 px-5 py-4">
          <Logo />
          <nav className="order-3 flex w-full gap-1 md:order-none md:ml-8 md:w-auto">
            {tabs.map(([to, label]) => (
              <NavLink key={to} to={to} className="relative rounded-lg px-4 py-2 font-semibold">
                {pathname === to && <motion.span layoutId="pill" className="absolute inset-0 rounded-lg bg-gold" />}
                <span className={`relative ${pathname === to ? 'text-deep' : ''}`}>{label}</span>
              </NavLink>
            ))}
          </nav>
          <button className="ml-auto underline underline-offset-4" onClick={() => setTour(true)}>Tutorial</button>
          <button className="underline underline-offset-4" onClick={() => { signOut(); go('/') }}>Log out</button>
        </div>
      </header>
      <motion.main key={pathname} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} className="mx-auto w-full max-w-6xl flex-1 px-5 py-8">
        {error && <p role="alert" className="mb-4 rounded-xl bg-white p-4 font-semibold text-danger">{error}</p>}
        {loading ? <p role="status">Loading your data…</p> : <Outlet />}
      </motion.main>
      <Footer />
      {tour && !loading && <Tour onClose={closeTour} />}
    </div>
  )
}
