import { motion } from 'framer-motion'
import { Star } from 'lucide-react'

const testimonials = [
  {
    name: 'Ayesha K.',
    role: 'Founder, D2C Brand',
    quote:
      'The UI looks premium, the animations feel intentional, and the build shipped fast. Exactly the luxury-dark vibe we wanted.',
  },
  {
    name: 'Daniel R.',
    role: 'Product Lead, SaaS',
    quote:
      'Great component structure and performance. The site feels expensive without being heavy — perfect balance of motion and UX.',
  },
  {
    name: 'Mina S.',
    role: 'Indie Maker',
    quote:
      'From hero to contact, every section is clean and conversion-focused. I especially loved the project filtering and glow effects.',
  },
  {
    name: 'Omar T.',
    role: 'Agency Director',
    quote:
      'Sharp delivery, excellent taste, and reliable engineering. We’ve already booked the next iteration for our product marketing site.',
  },
]

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-20 md:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="flex items-end justify-between gap-6 flex-wrap"
        >
          <div>
            <p className="text-xs font-mono text-cyan/80">Testimonials</p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-extrabold tracking-tight">
              People I’ve worked with.
            </h2>
            <p className="mt-4 text-muted max-w-2xl leading-relaxed">
              A few words from founders and teams who needed high-end UI that ships.
            </p>
          </div>
        </motion.div>

        <div className="mt-10 overflow-x-auto pb-4">
          <div className="flex gap-4 min-w-max">
            {testimonials.map((t, idx) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: idx * 0.05 }}
                className="w-[320px] sm:w-[380px] rounded-2xl bg-surface border border-white/5 p-6 hover:border-cyan/20 hover:shadow-cyan-glow transition"
              >
                <div className="flex items-center gap-1 text-cyan">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={14} fill="currentColor" className="opacity-90" />
                  ))}
                </div>
                <p className="mt-4 text-sm text-text leading-relaxed">“{t.quote}”</p>
                <div className="mt-5">
                  <div className="font-semibold text-text">{t.name}</div>
                  <div className="text-sm text-muted">{t.role}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
