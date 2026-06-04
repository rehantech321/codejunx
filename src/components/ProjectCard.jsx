import { ExternalLink, Github, Lock, Unlock } from 'lucide-react'

export default function ProjectCard({ project }) {
  const isPaid = project.type === 'paid'
  const badgeClass = isPaid
    ? 'bg-violet/20 text-violet border border-violet/30'
    : 'bg-cyan/15 text-cyan border border-cyan/30'

  return (
    <div className="card-hover bg-card/90 border border-white/5 rounded-2xl overflow-hidden group hover:shadow-cyan-glow">
      <div className="relative overflow-hidden h-48">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
        <span
          className={`absolute top-3 right-3 inline-flex items-center gap-1 text-xs font-mono px-2.5 py-1 rounded-full ${badgeClass}`}
        >
          {isPaid ? <Lock size={12} /> : <Unlock size={12} />}
          {isPaid ? project.price : 'Free'}
        </span>
      </div>

      <div className="p-5">
        <h3 className="font-display font-bold text-lg text-text mb-2">{project.title}</h3>
        <p className="text-muted text-sm mb-4 leading-relaxed">{project.description}</p>

        <div className="flex flex-wrap gap-2 mb-5">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="text-xs font-mono px-2 py-1 bg-surface text-cyan/80 rounded-md border border-cyan/10"
            >
              {tag}
            </span>
          ))}
        </div>

        {isPaid ? (
          <div className="flex items-center gap-3">
            <a
              href={project.demo}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center rounded-xl px-4 py-2 bg-violet/15 text-violet border border-violet/25 hover:bg-violet/20 transition"
            >
              Buy Now
              <ExternalLink size={14} className="ml-2" />
            </a>
            <div className="ml-auto text-xs font-mono text-muted">Instant access</div>
          </div>
        ) : (
          <div className="flex items-center gap-3">
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-sm text-muted hover:text-text transition-colors"
            >
              <Github size={16} />
              GitHub
            </a>
            <a
              href={project.demo}
              target="_blank"
              rel="noreferrer"
              className="ml-auto inline-flex items-center justify-center rounded-xl px-4 py-2 bg-cyan/15 text-cyan border border-cyan/25 hover:bg-cyan/20 transition"
            >
              Live Demo
              <ExternalLink size={14} className="ml-2" />
            </a>
          </div>
        )}
      </div>
    </div>
  )
}