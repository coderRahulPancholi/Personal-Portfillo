import { ArrowRight, Briefcase, Building2, Mail, MapPin, Phone, Plug } from 'lucide-react'
import portrait from '../assets/portrait.webp'
import { experience, profile, projects, stats } from '../data/portfolio'

const badge =
  'absolute z-10 flex items-center gap-3 rounded-xl border border-white/10 bg-main/70 px-3.5 py-2.5 text-white shadow-lg shadow-black/30 backdrop-blur-md'

const heroStack = ['RAG', 'LLM Agents', 'React', 'Next.js', 'React Native', 'FastAPI', 'Frappe']

export default function Hero() {
  const [first, last] = profile.name.split(' ')
  const current = experience.find((job) => !job.end)
  const clients = [...new Set(projects.map((p) => p.client).filter(Boolean))].join(' & ')
  const socials = [
    { href: `mailto:${profile.email}`, label: 'Email', Icon: Mail },
    { href: `tel:${profile.phone}`, label: 'Phone', Icon: Phone },
    { href: `https://maps.google.com/?q=${encodeURIComponent(profile.location)}`, label: 'Location', Icon: MapPin },
  ]
  const badges = [
    { Icon: Briefcase, tint: 'text-accent', value: stats[0].value, label: 'Experience', place: 'top-6 -left-2 sm:left-0' },
    { Icon: Building2, tint: 'text-sky-400', value: clients, label: 'Enterprise clients', place: 'top-[46%] -right-2 sm:right-0' },
    { Icon: Plug, tint: 'text-emerald-400', value: 'SAP · LiveKit · Stripe', label: 'Integrations shipped', place: 'bottom-8 -left-2 sm:left-0' },
  ]

  return (
    <section id="home" className="grid items-center gap-12 py-12 lg:grid-cols-2">
      <div>
        {current && (
          <span className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-4 py-1.5 text-sm text-white">
            <span className="size-2 rounded-full bg-emerald-400" />
            Currently at {current.company}
          </span>
        )}
        <h1 className="mt-5 text-5xl font-extrabold text-white sm:text-6xl">
          {first} <span className="text-accent">{last}</span>
        </h1>
        <p className="mt-3 text-xl font-semibold text-white">{profile.role}</p>
        <p className="mt-4 max-w-lg leading-relaxed">{profile.bio}</p>
        <ul className="mt-5 flex max-w-lg flex-wrap gap-2">
          {heroStack.map((tech) => (
            <li key={tech} className="rounded-md border border-white/10 bg-white/5 px-2.5 py-1 text-xs text-white/90">{tech}</li>
          ))}
        </ul>
        <div className="mt-7 flex flex-wrap gap-3">
          <a href="#projects" className="btn bg-accent">View My Work <ArrowRight size={16} /></a>
          <a href="#contact" className="btn">Contact Me</a>
        </div>
        <div className="mt-7 flex gap-3">
          {socials.map(({ href, label, Icon }) => (
            <a key={label} href={href} aria-label={label} className="card p-3 transition hover:text-white">
              <Icon size={18} />
            </a>
          ))}
        </div>
      </div>

      <div className="relative mx-auto aspect-square w-full max-w-md">
        <div className="dot-grid absolute -inset-8" />
        <div className="absolute inset-6 rounded-full bg-gradient-to-b from-accent to-accent/10 shadow-[0_0_100px] shadow-accent/40" />
        <img src={portrait} alt={profile.name} className="relative mx-auto h-full object-contain" />
        {badges.map(({ Icon, tint, value, label, place }) => (
          <div key={label} className={`${badge} ${place}`}>
            <Icon size={20} className={`shrink-0 ${tint}`} />
            <div className="leading-tight">
              <p className="text-sm font-bold">{value}</p>
              <p className="text-[11px] text-muted">{label}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
