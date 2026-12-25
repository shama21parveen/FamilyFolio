import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { Route, Routes, useLocation } from 'react-router-dom'
import AppLayout from './components/AppLayout'
import Landing from './pages/Landing'
import Auth from './pages/Auth'
import Dashboard from './pages/Dashboard'
import Investments from './pages/Investments'
import Members from './pages/Members'
import Guide from './pages/Guide'
import NotFound from './pages/NotFound'
import Background from './components/Background'

export default function App() {
  const { pathname } = useLocation()
  const inApp = ['/dashboard', '/investments', '/members'].includes(pathname)
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return (
    <>
    <Background />
    <motion.div key={inApp ? 'app' : pathname} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.45 }}>
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/guide" element={<Guide />} />
      <Route path="/login" element={<Auth key="login" mode="login" />} />
      <Route path="/signup" element={<Auth key="signup" mode="signup" />} />
      <Route element={<AppLayout />}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/investments" element={<Investments />} />
        <Route path="/members" element={<Members />} />
      </Route>
      <Route path="*" element={<NotFound />} />
    </Routes>
    </motion.div>
    </>
  )
}
