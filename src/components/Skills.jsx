
import { motion } from 'framer-motion'
import {
  Braces,
  Code2,
  Database,
  Github,
  Globe,
  Layers,
  Server,
  Sparkles,
} from 'lucide-react'

const skills = [
  { label: 'React', meta: 'UI architecture', icon: Layers },
  { label: 'Tailwind CSS', meta: 'Design systems', icon: Sparkles },
  { label: 'Node.js', meta: 'APIs & services', icon: Server },
  { label: 'Python', meta: 'Automation & data', icon: Code2 },
  { label: 'Databases', meta: 'Postgres / Mongo', icon: Database },
  { label: 'TypeScript', meta: 'Safer frontends', icon: Braces },
  { label: 'GitHub', meta: 'CI / workflow', icon: Github },
  { label: 'Web', meta: 'SEO & performance', icon: Globe },
]

export default function Skills() {
  return (
    <section id="skills" className="py-20 md:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-end justify-between gap-6 flex-wrap">
            <div>
              <p className="text-xs font-mono text-cyan/80">Skills</p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-extrabold tracking-tight">
                Tools I use to ship.
              </h2>
              <p className="mt-4 text-muted max-w-2xl leading-relaxed">
                A balanced stack for premium UI and production-ready systems — with motion, accessibility,
                and performance baked in.
              </p>
            </div>
          </div>

          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {skills.map((s, idx) => {
              const Icon = s.icon
              return (
                <motion.div
                  key={s.label}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: idx * 0.03 }}
                  className="rounded-2xl bg-surface border border-white/5 p-5 hover:border-cyan/20 hover:shadow-cyan-glow transition"
                >
                  <div className="w-11 h-11 rounded-xl bg-card border border-white/5 flex items-center justify-center">
                    <Icon size={20} className="text-cyan" />
                  </div>
                  <div className="mt-4 font-semibold text-text">{s.label}</div>
                  <div className="mt-1 text-sm text-muted">{s.meta}</div>
                </motion.div>
              )
            })}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

