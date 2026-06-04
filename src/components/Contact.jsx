
import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { Github, Linkedin, Mail, Send, Twitter } from 'lucide-react'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })

  const mailto = useMemo(() => {
    const subject = encodeURIComponent(`Portfolio inquiry from ${form.name || 'someone'}`)
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`.trim(),
    )
    return `mailto:hello@example.com?subject=${subject}&body=${body}`
  }, [form.email, form.message, form.name])

  return (
    <section id="contact" className="py-20 md:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="grid lg:grid-cols-12 gap-10"
        >
          <div className="lg:col-span-5">
            <p className="text-xs font-mono text-cyan/80">Contact</p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-extrabold tracking-tight">
              Let’s build something premium.
            </h2>
            <p className="mt-4 text-muted leading-relaxed">
              Send a message with a quick brief and timeline. I typically reply within 24 hours on business
              days.
            </p>

            <div className="mt-8 grid gap-3">
              <a
                href="mailto:hello@example.com"
                className="inline-flex items-center gap-3 rounded-2xl bg-surface border border-white/5 p-4 hover:border-cyan/20 transition"
              >
                <span className="w-10 h-10 rounded-xl bg-card border border-white/5 flex items-center justify-center">
                  <Mail size={18} className="text-cyan" />
                </span>
                <span>
                  <span className="block text-sm text-muted">Email</span>
                  <span className="block font-semibold text-text">hello@example.com</span>
                </span>
              </a>

              <div className="flex flex-wrap gap-3">
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl px-4 py-2 bg-card/70 border border-white/5 text-muted hover:text-text hover:border-cyan/20 transition"
                >
                  <Github size={16} /> GitHub
                </a>
                <a
                  href="https://www.linkedin.com"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl px-4 py-2 bg-card/70 border border-white/5 text-muted hover:text-text hover:border-cyan/20 transition"
                >
                  <Linkedin size={16} /> LinkedIn
                </a>
                <a
                  href="https://x.com"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl px-4 py-2 bg-card/70 border border-white/5 text-muted hover:text-text hover:border-cyan/20 transition"
                >
                  <Twitter size={16} /> X
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-3xl bg-surface border border-white/5 p-6 sm:p-8">
              <form
                onSubmit={(e) => {
                  e.preventDefault()
                  window.location.href = mailto
                }}
                className="grid gap-4"
              >
                <div className="grid sm:grid-cols-2 gap-4">
                  <label className="grid gap-2">
                    <span className="text-sm text-muted">Name</span>
                    <input
                      value={form.name}
                      onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                      className="h-11 rounded-xl bg-card border border-white/10 px-4 text-text outline-none focus:border-cyan/30"
                      type="text"
                      required
                    />
                  </label>
                  <label className="grid gap-2">
                    <span className="text-sm text-muted">Email</span>
                    <input
                      value={form.email}
                      onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
                      className="h-11 rounded-xl bg-card border border-white/10 px-4 text-text outline-none focus:border-cyan/30"
                      type="email"
                      required
                    />
                  </label>
                </div>

                <label className="grid gap-2">
                  <span className="text-sm text-muted">Message</span>
                  <textarea
                    value={form.message}
                    onChange={(e) => setForm((p) => ({ ...p, message: e.target.value }))}
                    className="min-h-[140px] rounded-xl bg-card border border-white/10 px-4 py-3 text-text outline-none focus:border-cyan/30 resize-y"
                    required
                  />
                </label>

                <div className="flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between">
                  <a
                    href={mailto}
                    className="inline-flex items-center gap-2 text-sm text-muted hover:text-text transition"
                  >
                    <Send size={16} className="text-cyan" />
                    Opens your email client
                  </a>
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center rounded-xl px-5 py-3 bg-cyan text-background font-semibold hover:opacity-90 transition"
                  >
                    Send Message
                    <Mail size={18} className="ml-2" />
                  </button>
                </div>
              </form>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

