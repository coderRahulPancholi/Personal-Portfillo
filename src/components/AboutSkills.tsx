import { ArrowRight, Briefcase, Cpu, Download, GraduationCap, MapPin } from 'lucide-react'
import photo from '../assets/photo.webp'
import { experience, profile, skillGroups, stats } from '../data/portfolio'

export default function AboutSkills() {
  const facts = [
    { Icon: Briefcase, label: 'Experience', value: `${stats[0].value} · ${experience[0].company}` },
    { Icon: MapPin, label: 'Location', value: profile.location },
    { Icon: GraduationCap, label: 'Education', value: profile.education },
  ]

  return (
    <div className="space-y-20 py-20">
      <section id="about" className="grid items-center gap-8 md:grid-cols-5 lg:gap-12">
        <img
          src={photo}
          alt={profile.name}
          loading="lazy"
          width={800}
          height={800}
          className="card mx-auto aspect-square w-full max-w-sm object-cover md:col-span-2"
        />
        <div className="md:col-span-3">
          <h2 className="text-2xl font-bold text-white">About Me</h2>
          <p className="mt-2 text-lg font-semibold text-accent">{profile.role}</p>
          <p className="mt-3 leading-relaxed">{profile.about}</p>

          <dl className="mt-6 grid gap-3 sm:grid-cols-3">
            {facts.map(({ Icon, label, value }) => (
              <div key={label} className="card flex gap-3 p-3">
                <Icon size={18} className="mt-0.5 shrink-0 text-accent" />
                <div className="text-sm">
                  <dt className="text-xs">{label}</dt>
                  <dd className="font-medium text-white">{value}</dd>
                </div>
              </div>
            ))}
          </dl>

          <div className="mt-3 flex gap-3 rounded-2xl border border-accent/20 bg-accent/5 p-4 text-sm leading-relaxed">
            <Cpu size={18} className="mt-0.5 shrink-0 text-accent" />
            <p>
              <b className="text-white">Beyond Work: </b>
              {profile.learning}
            </p>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <a href="#contact" className="btn bg-accent">
              Let's Talk <ArrowRight size={16} />
            </a>
            <a href={profile.cv} download className="btn">
              Download CV <Download size={16} />
            </a>
          </div>
        </div>
      </section>

      <section id="skills">
        <h2 className="text-2xl font-bold text-white">My Skills</h2>
        <p className="mt-1 text-sm">Grouped by where I've used them in client work and projects.</p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map(({ title, usedIn, items }) => (
            <article key={title} className="card p-5">
              <h3 className="font-semibold text-white">{title}</h3>
              <p className="mt-1 text-xs text-accent">{usedIn}</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {items.map((item) => (
                  <li key={item} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/90">{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}
