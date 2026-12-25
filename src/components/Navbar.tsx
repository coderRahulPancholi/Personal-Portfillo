import { CodeXml, Download, Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { posts, profile, testimonials } from '../data/portfolio'

const links = [
  'home', 'about', 'skills', 'experience', 'projects',
  ...(testimonials.length || posts.length ? ['insights'] : []),
  'contact',
]

export default function Navbar() {
  const [active, setActive] = useState('home')
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      const atBottom = window.innerHeight + window.scrollY >= document.body.scrollHeight - 2
      const current = atBottom
        ? links[links.length - 1]
        : links.findLast((id) => document.getElementById(id)!.getBoundingClientRect().top <= window.innerHeight * 0.35)
      setActive(current ?? 'home')
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const items = links.map((id) => (
    <a
      key={id}
      href={`#${id}`}
      onClick={() => setOpen(false)}
      className={`border-b-2 py-1 text-sm capitalize transition hover:text-white ${active === id ? 'border-accent text-white' : 'border-transparent'}`}
    >
      {id}
    </a>
  ))

  return (
    <header className="sticky top-0 z-50 border-b border-white/6 bg-main/80 backdrop-blur-md">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <a href="#home" className="flex items-center gap-2 font-bold text-white">
          <CodeXml className="text-accent" /> {profile.name}
        </a>
        <div className="hidden gap-7 lg:flex">{items}</div>
        <a href={profile.cv} download className="btn hidden lg:inline-flex">
          Download CV <Download size={16} />
        </a>
        <button className="text-white lg:hidden" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}>
          {open ? <X /> : <Menu />}
        </button>
      </nav>
      {open && (
        <div className="flex flex-col items-start gap-3 border-t border-white/6 px-5 py-4 lg:hidden">
          {items}
          <a href={profile.cv} download className="btn">Download CV</a>
        </div>
      )}
    </header>
  )
}
