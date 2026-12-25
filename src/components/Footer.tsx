import { ArrowUp } from 'lucide-react'
import { profile } from '../data/portfolio'

export default function Footer() {
  return (
    <footer className="flex items-center justify-between py-8 text-sm">
      <p>© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
      <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Scroll to top" className="card p-3 hover:text-white">
        <ArrowUp size={18} />
      </button>
    </footer>
  )
}
