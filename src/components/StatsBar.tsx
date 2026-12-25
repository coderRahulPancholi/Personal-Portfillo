import { Briefcase, Cpu, FolderKanban, Layers } from 'lucide-react'
import { stats } from '../data/portfolio'

const icons = [
  [Briefcase, 'text-accent'],
  [FolderKanban, 'text-emerald-400'],
  [Cpu, 'text-amber-400'],
  [Layers, 'text-sky-400'],
] as const

export default function StatsBar() {
  return (
    <div className="card grid grid-cols-2 divide-white/5 lg:grid-cols-4 lg:divide-x">
      {stats.map(({ value, label }, i) => {
        const [Icon, color] = icons[i]
        return (
          <div key={label} className="flex items-center justify-center gap-3 p-6">
            <Icon className={color} size={30} />
            <div>
              <p className="text-2xl font-bold text-white">{value}</p>
              <p className="text-xs">{label}</p>
            </div>
          </div>
        )
      })}
    </div>
  )
}
