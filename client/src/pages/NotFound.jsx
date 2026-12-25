import { Link } from 'react-router-dom'
export default function NotFound() {
  return (
    <div className="grid min-h-screen place-content-center gap-4 px-5 text-center text-mist">
      <h1 className="text-6xl font-bold">Page not found</h1>
      <p>This address does not exist.</p>
      <Link to="/" className="btn-gold">Go to home</Link>
    </div>
  )
}
