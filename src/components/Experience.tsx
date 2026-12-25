import { experience, stats } from '../data/portfolio'
import { formatDuration, formatPeriod, monthsIn } from '../utils/duration'

export default function Experience() {
  return (
    <section id="experience" className="pb-16">
      <div className="flex flex-wrap items-center gap-3">
        <h2 className="text-2xl font-bold text-white">Experience</h2>
        <span className="rounded-full bg-accent px-3 py-1 text-xs font-semibold text-white">{stats[0].value} total</span>
      </div>
      <ol className="card mt-5 divide-y divide-white/6">
        {experience.map((job) => (
          <li key={job.company} className="grid gap-4 p-6 lg:grid-cols-3">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full border border-accent/30 bg-accent/10 px-2.5 py-0.5 text-xs font-semibold text-white">
                  {formatDuration(monthsIn(job))}
                </span>
                <h3 className="text-lg font-bold text-white">{job.company}</h3>
              </div>
              <p className="mt-1 text-sm font-medium text-accent">{job.role}</p>
              <p className="mt-1 text-xs">{formatPeriod(job)} · {job.companyType}</p>
            </div>
            <div className="space-y-4 text-sm lg:col-span-2">
              {job.summary && <p>{job.summary}</p>}
              {job.clients.map((client) => (
                <div key={client.name}>
                  <h4 className="font-semibold text-white">Client: {client.name}</h4>
                  <dl className="mt-2 space-y-1.5 border-l-2 border-accent/40 pl-4">
                    {client.work.map((item) => (
                      <div key={item.name} className="sm:flex sm:gap-3">
                        <dt className="shrink-0 font-medium text-white sm:w-52">{item.name}</dt>
                        <dd>{item.detail}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              ))}
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}
