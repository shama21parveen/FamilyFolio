import { Link } from 'react-router-dom'
import { useApp } from '../context/AppContext'

export default function Logo({ className = '' }) {
  const { user } = useApp()
  return (
    <Link to={user ? '/dashboard' : '/'} className={`flex items-center gap-2 font-display text-xl font-extrabold tracking-tight ${className}`}>
      <img src="/favicon.svg" alt="" className="h-9 w-9" />FamilyFolio
    </Link>
  )
}
