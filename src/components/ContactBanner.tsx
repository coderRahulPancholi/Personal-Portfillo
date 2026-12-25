import { Mail, MapPin, Phone, Send } from 'lucide-react'
import { profile } from '../data/portfolio'

export default function ContactBanner() {
  return (
    <section id="contact" className="card mt-20 flex flex-col items-start justify-between gap-6 bg-gradient-to-r from-accent/25 to-card p-8 lg:flex-row lg:items-center">
      <div>
        <h2 className="text-2xl font-bold text-white">Let's Work Together!</h2>
        <p className="text-sm">Have a workflow to automate or a product to build?</p>
      </div>
      <ul className="flex flex-col gap-2 whitespace-nowrap text-sm text-white">
        <li><a href={`mailto:${profile.email}`} className="flex items-center gap-2"><Mail size={16} className="text-accent" />{profile.email}</a></li>
        <li><a href={`tel:${profile.phone}`} className="flex items-center gap-2"><Phone size={16} className="text-accent" />{profile.phone}</a></li>
        <li className="flex items-center gap-2"><MapPin size={16} className="text-accent" />{profile.location}</li>
      </ul>
      <a href={`mailto:${profile.email}?subject=Let's%20work%20together`} className="btn whitespace-nowrap bg-accent">
        Get In Touch <Send size={16} />
      </a>
    </section>
  )
}
