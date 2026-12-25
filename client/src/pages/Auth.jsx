import { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useApp } from '../context/AppContext'
import Logo from '../components/Logo'
import { isEmail, isStrong, passwordRules } from '../utils/validate'

export default function Auth({ mode }) {
  const isSignup = mode === 'signup'
  const { user, authenticate } = useApp()
  const go = useNavigate()
  const [f, setF] = useState({ name: '', email: '', password: '', confirm: '' })
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const [show, setShow] = useState(false)
  const set = (k) => (e) => { setF({ ...f, [k]: e.target.value }); setError('') }
  const passed = passwordRules.filter(([, test]) => test(f.password)).length
  const badEmail = f.email && !isEmail(f.email.trim())

  // pehle se asli account se login ho toh dobara form mat dikhao
  if (user?.token) return <Navigate to="/dashboard" replace />

  const submit = async (e) => {
    e.preventDefault()
    if (isSignup && f.name.trim().length < 2) return setError('Enter your name, at least 2 letters.')
    if (!isEmail(f.email.trim())) return setError('Enter a valid email, like name@example.com.')
    if (!f.password) return setError('Enter your password.')
    if (isSignup && !isStrong(f.password)) return setError('Make your password meet every rule below.')
    if (isSignup && f.password !== f.confirm) return setError('The two passwords do not match.')
    setBusy(true)
    try {
      await authenticate(mode, { name: f.name.trim(), email: f.email.trim(), password: f.password })
      go('/dashboard')
    } catch (err) {
      setError(err.message)
      setBusy(false)
    }
  }
  const type = show ? 'text' : 'password'

  return (
    <div className="grid min-h-screen place-items-center px-5 py-10">
      <motion.form noValidate onSubmit={submit} initial={{ opacity: 0, y: 28, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 0.5 }}
        className="w-full max-w-md space-y-4 rounded-xl bg-mist p-8">
        <Logo />
        <h1 className="text-3xl font-bold">{isSignup ? 'Create your account' : 'Welcome back'}</h1>
        {isSignup && <input className="field" autoComplete="name" placeholder="Your name" aria-label="Your name" value={f.name} onChange={set('name')} />}
        <div>
          <input className="field" type="email" autoComplete="email" placeholder="Email" aria-label="Email" aria-invalid={Boolean(badEmail)} value={f.email} onChange={set('email')} />
          {badEmail && <p className="mt-1 text-xs text-danger">This email is not complete yet.</p>}
        </div>
        <div className="relative">
          <input className="field pr-16" type={type} autoComplete={isSignup ? 'new-password' : 'current-password'} placeholder="Password" aria-label="Password" value={f.password} onChange={set('password')} />
          <button type="button" className="absolute inset-y-0 right-3 text-sm font-bold" aria-pressed={show} onClick={() => setShow(!show)}>{show ? 'Hide' : 'Show'}</button>
        </div>
        {isSignup && (
          <>
            <div className="h-1.5 overflow-hidden rounded bg-slate-200">
              <motion.div className="h-full" animate={{ width: `${(passed / passwordRules.length) * 100}%`, backgroundColor: passed < 4 ? '#B03A32' : passed < 6 ? '#C9A45C' : '#157F5B' }} />
            </div>
            <ul className="grid grid-cols-2 gap-x-3 text-xs">
              {passwordRules.map(([label, test]) => (
                <li key={label} className={test(f.password) ? 'font-semibold text-leaf' : 'text-ink/60'}>{test(f.password) ? '✓' : '○'} {label}</li>
              ))}
            </ul>
            <input className="field" type={type} autoComplete="new-password" placeholder="Confirm password" aria-label="Confirm password" value={f.confirm} onChange={set('confirm')} />
          </>
        )}
        <p role="alert" className="min-h-5 text-sm text-danger">{error}</p>
        <button disabled={busy} className="btn-dark w-full">{busy ? 'Please wait…' : isSignup ? 'Create account' : 'Log in'}</button>
        <p className="text-center text-sm">
          {isSignup ? 'Already have an account? ' : 'New here? '}
          <Link className="font-bold underline" to={isSignup ? '/login' : '/signup'}>{isSignup ? 'Log in' : 'Create account'}</Link>
        </p>
        <p className="text-center text-xs text-ink/60">Portfolio project. Use a new password, not your bank password.</p>
      </motion.form>
    </div>
  )
}
