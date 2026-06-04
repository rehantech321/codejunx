
import { motion } from 'framer-motion'
import heroImg from '../assets/hero.png'

export default function About() {
  return (
    <section id="about" className="py-20 md:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="grid lg:grid-cols-12 gap-10 items-center"
        >
          <div className="lg:col-span-5">
            <div className="relative rounded-3xl overflow-hidden bg-surface border border-white/5">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(0,245,255,0.16),transparent_55%),radial-gradient(circle_at_80%_80%,rgba(124,58,237,0.16),transparent_55%)]" />
              <img
                src={heroImg}
                alt="Profile"
                className="relative w-full h-[420px] object-cover opacity-90"
              />
            </div>
          </div>

          <div className="lg:col-span-7">
            <p className="text-xs font-mono text-cyan/80">About</p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-extrabold tracking-tight">
              Dark luxury aesthetics, engineered for speed.
            </h2>
            <p className="mt-5 text-muted leading-relaxed">
              I design and build web products with a focus on premium visuals, accessible UX, and practical
              engineering. My work blends clean component architecture with tasteful motion — so interfaces
              feel alive without feeling heavy.
            </p>

            <div className="mt-8 grid sm:grid-cols-3 gap-4">
              {[
                { value: '40+', label: 'Projects shipped' },
                { value: '5 years', label: 'Experience' },
                { value: '18', label: 'Clients' },
              ].map((s) => (
                <div
                  key={s.label}
                  className="rounded-2xl bg-surface border border-white/5 p-5 hover:border-cyan/20 transition"
                >
                  <div className="font-display font-extrabold text-2xl text-text">{s.value}</div>
                  <div className="mt-1 text-sm text-muted">{s.label}</div>
                </div>
              ))}
            </div>

            <div className="mt-8 rounded-2xl bg-card/60 border border-white/5 p-6">
              <p className="text-sm text-muted leading-relaxed">
                I’m comfortable across the stack — UI systems, APIs, data, and deployments — but I’m
                happiest where engineering meets design. If you need a portfolio, landing page, or SaaS UI
                that looks expensive and loads fast, let’s build.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

