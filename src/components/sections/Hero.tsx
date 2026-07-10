"use client";

import { motion } from "framer-motion";
import { ArrowRight, Braces, Check, Rocket } from "lucide-react";
import { LinkButton } from "@/components/ui/Button";

const codeLines = [
  { indent: 0, text: "const ship = async () => {" },
  { indent: 1, text: "const stack = ['MERN', 'Next.js'];" },
  { indent: 1, text: "await codejunx.deploy(stack);" },
  { indent: 1, text: "return 'shipped 🚀';" },
  { indent: 0, text: "};" },
];

const checklistItems = [
  { label: "Domain & SSL configured", done: true },
  { label: "CI/CD pipeline live", done: true },
  { label: "Performance audit", done: false },
];

const heroStats = [
  { label: "Ready-to-ship projects", value: "150+" },
  { label: "Professional services", value: "5" },
  { label: "Avg. response time", value: "24h" },
];

export function Hero() {
  return (
    <section className="relative overflow-hidden bracket-motif grid-pattern pt-16 sm:pt-24">
      <div
        className="pointer-events-none absolute inset-0 bg-grid-glow"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-20 left-1/2 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-teal/10 blur-[120px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid max-w-7xl gap-12 px-4 pb-20 sm:px-6 lg:grid-cols-2 lg:items-center lg:px-8 lg:pb-32">
        <div className="flex flex-col items-start gap-6">
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full border border-teal/30 bg-teal/5 px-4 py-1.5 text-xs font-medium text-teal"
          >
            <Braces className="h-3.5 w-3.5" />
            Buy ready-made projects or hire us to build yours
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display text-4xl font-extrabold leading-[1.1] text-white sm:text-5xl lg:text-6xl"
          >
            Real Projects.
            <br />
            Real Code.
            <br />
            <span className="gradient-text bg-[length:200%_auto] animate-[pulse-glow_3s_ease-in-out_infinite]">
              Ship Faster.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="max-w-lg text-base text-muted-light sm:text-lg"
          >
            Production-ready MERN, Next.js, React &amp; Flutter source code — free or premium.
            Download, customize, and ship. Or hire our team to design, build, and deploy it for you.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col gap-3 sm:flex-row"
          >
            <LinkButton href="/projects" size="lg" className="group">
              Explore Projects
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </LinkButton>
            <LinkButton href="/services" variant="outline" size="lg" className="group">
              <Rocket className="h-4 w-4 transition-transform group-hover:-translate-y-0.5" />
              Hire Us for Services
            </LinkButton>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="grid w-full max-w-md grid-cols-3 gap-4 border-t border-white/5 pt-6"
          >
            {heroStats.map((stat) => (
              <div key={stat.label}>
                <p className="font-display text-xl font-bold text-white sm:text-2xl">{stat.value}</p>
                <p className="mt-0.5 text-xs leading-snug text-muted-light">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="relative mx-auto w-full max-w-md pb-16 pr-6 lg:max-w-lg"
        >
          <div className="animate-float overflow-hidden rounded-2xl border border-white/10 bg-navy-dark/90 shadow-teal-glow-lg backdrop-blur">
            <div className="flex items-center gap-1.5 border-b border-white/5 px-4 py-3">
              <span className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-yellow-400/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
              <span className="ml-3 text-xs text-muted">ship.ts</span>
            </div>
            <pre className="overflow-x-auto p-5 font-mono text-[13px] leading-7 text-white/85">
              {codeLines.map((line, i) => (
                <div key={i} style={{ paddingLeft: `${line.indent * 1.25}rem` }}>
                  <span className="mr-3 select-none text-muted/50">{i + 1}</span>
                  <span
                    className={
                      line.text.includes("codejunx") ? "text-teal" : "text-white/85"
                    }
                  >
                    {line.text}
                  </span>
                </div>
              ))}
            </pre>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="absolute -bottom-2 -left-6 w-56 rounded-xl border border-white/10 bg-surface/95 p-4 shadow-teal-glow backdrop-blur sm:-left-10 sm:w-64"
            style={{ animation: "float 6s ease-in-out infinite", animationDelay: "-3s" }}
          >
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-light">
                Service Request #0231
              </span>
              <span className="rounded-full bg-teal/15 px-2 py-0.5 text-[10px] font-semibold text-teal">
                In Progress
              </span>
            </div>
            <p className="mt-1.5 text-sm font-semibold text-white">Website Deployment</p>
            <ul className="mt-3 space-y-1.5">
              {checklistItems.map((item) => (
                <li key={item.label} className="flex items-center gap-2 text-xs text-muted-light">
                  <span
                    className={
                      item.done
                        ? "flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-teal/20 text-teal"
                        : "h-4 w-4 shrink-0 rounded-full border border-white/15"
                    }
                  >
                    {item.done && <Check className="h-2.5 w-2.5" />}
                  </span>
                  {item.label}
                </li>
              ))}
            </ul>
          </motion.div>

          <div className="pointer-events-none absolute -bottom-6 -right-6 h-32 w-32 rounded-full bg-teal/20 blur-3xl" aria-hidden="true" />
        </motion.div>
      </div>
    </section>
  );
}
