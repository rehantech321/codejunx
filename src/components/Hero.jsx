
import { motion } from 'framer-motion'
import { ArrowRight, Download } from 'lucide-react'
import { scrollToHash } from '../utils/scrollToHash'

const badges = [
  { label: 'React', x: '-18%', y: '18%', delay: 0.0 },
  { label: 'Tailwind', x: '26%', y: '10%', delay: 0.1 },
  { label: 'Node.js', x: '-6%', y: '62%', delay: 0.2 },
  { label: 'Python', x: '34%', y: '60%', delay: 0.3 },
]

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden">
      <div className="absolute inset-0 bg-hero-radial" />
      <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/60 to-background" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 pt-20 pb-16 md:pt-28 md:pb-24">
        <div className="grid md:grid-cols-12 gap-10 items-center">
          <motion.div
            className="md:col-span-7"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="inline-flex items-center gap-2 text-xs font-mono text-cyan/80 bg-cyan/10 border border-cyan/20 px-3 py-1.5 rounded-full">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan shadow-[0_0_18px_#00F5FF]" />
              Available for freelance & product builds
            </div>

            <h1 className="mt-5 font-display font-extrabold tracking-tight text-4xl sm:text-5xl lg:text-6xl leading-[1.03]">
              <span className="text-transparent bg-clip-text bg-[linear-gradient(90deg,#00F5FF,#7C3AED,#00F5FF)] bg-[length:220%_220%] animate-shimmer">
                Building premium experiences
              </span>
              <span className="block text-text">for modern products.</span>
            </h1>

            <p className="mt-5 text-muted text-base sm:text-lg leading-relaxed max-w-xl">
              I’m a full‑stack developer focused on dark luxury UI, crisp motion, and fast shipping. From
              landing pages to SaaS dashboards, I deliver clean systems that scale.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={() => scrollToHash('#projects')}
                className="inline-flex items-center justify-center rounded-xl px-5 py-3 bg-cyan text-background font-semibold hover:opacity-90 transition shadow-[0_18px_45px_rgba(0,245,255,0.18)]"
              >
                View Projects
                <ArrowRight size={18} className="ml-2" />
              </button>
              <a
                href="https://github.com/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center rounded-xl px-5 py-3 bg-surface border border-white/10 text-text hover:border-cyan/30 hover:bg-card transition"
              >
                Download CV
                <Download size={18} className="ml-2 text-cyan" />
              </a>
            </div>

            <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-xl">
              {[
                { k: 'Performance', v: '95+' },
                { k: 'Projects', v: '40+' },
                { k: 'Clients', v: '18' },
                { k: 'Experience', v: '5y' },
              ].map((m) => (
                <div key={m.k} className="bg-surface/60 border border-white/5 rounded-2xl p-4">
                  <div className="font-display font-bold text-xl text-text">{m.v}</div>
                  <div className="text-xs text-muted mt-1">{m.k}</div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            className="md:col-span-5 relative"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <div className="relative bg-surface/70 border border-white/5 rounded-3xl p-7 overflow-hidden shadow-[0_0_0_1px_rgba(255,255,255,0.03)]">
              <div className="absolute -inset-24 bg-[radial-gradient(circle_at_30%_30%,rgba(0,245,255,0.18),transparent_55%),radial-gradient(circle_at_70%_70%,rgba(124,58,237,0.18),transparent_55%)]" />
              <div className="relative">
                <p className="text-xs font-mono text-muted">Now shipping</p>
                <h2 className="mt-2 font-display font-bold text-2xl">Portfolio v2</h2>
                <p className="mt-3 text-sm text-muted leading-relaxed">
                  Electric cyan glow, violet depth, and smooth motion — a single‑page experience built with
                  React, Tailwind, Framer Motion and Router.
                </p>

                <div className="mt-6 grid grid-cols-2 gap-3">
                  {[
                    { t: 'UI polish', v: 'Luxury dark' },
                    { t: 'Motion', v: 'Scroll fades' },
                    { t: 'Components', v: 'Modular' },
                    { t: 'Delivery', v: 'Fast' },
                  ].map((c) => (
                    <div key={c.t} className="rounded-2xl bg-card/70 border border-white/5 p-4">
                      <div className="text-sm font-semibold text-text">{c.t}</div>
                      <div className="text-xs text-muted mt-1">{c.v}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {badges.map((b) => (
              <motion.div
                key={b.label}
                className="hidden sm:inline-flex items-center gap-2 absolute text-xs font-mono px-3 py-2 rounded-full bg-card/80 border border-white/5 text-text"
                style={{ left: b.x, top: b.y }}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.35 + b.delay }}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-cyan shadow-[0_0_18px_rgba(0,245,255,0.65)]" />
                {b.label}
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}

