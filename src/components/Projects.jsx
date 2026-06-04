
import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import ProjectCard from './ProjectCard'
import { projects } from '../data/projects'

const filters = [
  { key: 'all', label: 'All' },
  { key: 'free', label: 'Free' },
  { key: 'paid', label: 'Paid' },
]

export default function Projects() {
  const [active, setActive] = useState('all')

  const filtered = useMemo(() => {
    if (active === 'all') return projects
    return projects.filter((p) => p.type === active)
  }, [active])

  return (
    <section id="projects" className="py-20 md:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6"
        >
          <div>
            <p className="text-xs font-mono text-cyan/80">Projects</p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-extrabold tracking-tight">
              Selected work.
            </h2>
            <p className="mt-4 text-muted max-w-2xl leading-relaxed">
              Free builds with code + live demos, plus premium packs designed for fast launches.
            </p>
          </div>

          <div className="flex items-center gap-2 p-1 rounded-2xl bg-surface border border-white/5 w-fit">
            {filters.map((f) => {
              const isActive = active === f.key
              return (
                <button
                  key={f.key}
                  type="button"
                  onClick={() => setActive(f.key)}
                  className={
                    isActive
                      ? 'px-4 py-2 rounded-xl bg-card text-text border border-white/5'
                      : 'px-4 py-2 rounded-xl text-muted hover:text-text transition'
                  }
                >
                  {f.label}
                </button>
              )
            })}
          </div>
        </motion.div>

        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((p, idx) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: idx * 0.04 }}
            >
              <ProjectCard project={p} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

