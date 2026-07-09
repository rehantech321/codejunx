"use client";

import { motion } from "framer-motion";
import { ArrowRight, Braces } from "lucide-react";
import { LinkButton } from "@/components/ui/Button";

const codeLines = [
  { indent: 0, text: "const ship = async () => {" },
  { indent: 1, text: "const stack = ['MERN', 'Next.js'];" },
  { indent: 1, text: "await codejunx.deploy(stack);" },
  { indent: 1, text: "return 'shipped 🚀';" },
  { indent: 0, text: "};" },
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
            The marketplace for developer projects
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
            Production-ready MERN, Next.js, React & Flutter source code — free or premium.
            Download, customize, and ship. Or let our team build it for you.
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
            <LinkButton href="/services" variant="outline" size="lg">
              Hire Us
            </LinkButton>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="relative mx-auto w-full max-w-md animate-float lg:max-w-lg"
        >
          <div className="overflow-hidden rounded-2xl border border-white/10 bg-navy-dark/90 shadow-teal-glow-lg backdrop-blur">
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
          <div className="pointer-events-none absolute -bottom-6 -right-6 h-32 w-32 rounded-full bg-teal/20 blur-3xl" aria-hidden="true" />
        </motion.div>
      </div>
    </section>
  );
}
