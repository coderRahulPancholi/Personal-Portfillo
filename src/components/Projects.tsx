import { ArrowUpRight } from 'lucide-react'
import { experience, projects } from '../data/portfolio'
import type { Project } from '../types/portfolio'
import { formatPeriod } from '../utils/duration'

// Any image named after a project id is picked up automatically.
const images = import.meta.glob<string>('../assets/projects/*.{png,jpg,jpeg,webp}', {
  eager: true,
  import: 'default',
})
const imageById = Object.fromEntries(
  Object.entries(images).map(([path, url]) => [path.slice(path.lastIndexOf('/') + 1, path.lastIndexOf('.')), url]),
)

const groups = [
  ...experience.map((job) => ({
    title: job.company,
    period: formatPeriod(job),
    items: projects.filter((p) => p.company === job.company),
  })),
  { title: 'Other Projects', period: '', items: projects.filter((p) => !p.company) },
].filter((group) => group.items.length > 0)

function ProjectCard({ id, title, client, url, problem, contribution, stack }: Project) {
  return (
    <article className="card flex flex-col overflow-hidden transition hover:-translate-y-1 hover:border-accent/50">
      {imageById[id] && (
        <img src={imageById[id]} alt={title} loading="lazy" className="aspect-video w-full object-cover object-top" />
      )}
      <div className="flex flex-1 flex-col p-4">
        {client && <p className="text-xs font-medium text-accent">Client: {client}</p>}
        <h4 className="font-semibold text-white">{title}</h4>
        {problem && (
          <p className="mt-2 text-sm"><b className="text-white">Problem: </b>{problem}</p>
        )}
        <p className="mt-2 text-sm"><b className="text-white">What I did: </b>{contribution}</p>
        <div className="mt-auto flex items-end justify-between gap-3 pt-3">
          {stack.length > 0 && <p className="text-xs text-accent">{stack.join(' · ')}</p>}
          {url && (
            <a href={url} target="_blank" rel="noreferrer" className="flex shrink-0 items-center gap-1 text-sm font-medium text-white hover:text-accent">
              Visit site <ArrowUpRight size={14} />
            </a>
          )}
        </div>
      </div>
    </article>
  )
}

export default function Projects() {
  return (
    <section id="projects">
      <h2 className="text-2xl font-bold text-white">Featured Projects</h2>
      <div className="mt-5 space-y-10">
        {groups.map(({ title, period, items }) => (
          <div key={title}>
            <h3 className="flex flex-wrap items-baseline gap-x-3 border-b border-white/6 pb-2 text-lg font-semibold text-white">
              {title}
              {period && <span className="text-xs font-normal text-muted">{period}</span>}
            </h3>
            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {items.map((project) => (
                <ProjectCard key={project.id} {...project} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
