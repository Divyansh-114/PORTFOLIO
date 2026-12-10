import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'

export default function NotFound() {
  return <div className="shell subpage not-found">
    <p className="error-code" aria-hidden="true">404</p>
    <h1>Page not found.</h1><p>The page you’re looking for may have moved or the address may be incorrect.</p>
    <div className="inline-actions"><Link className="button primary" to="/"><ArrowLeft size={17} /> Back to home</Link><Link className="button secondary" to="/projects">Explore projects <ArrowUpRight size={16} /></Link></div>
  </div>
}
