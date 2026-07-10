"use client";

import { motion } from "framer-motion";
import { ArrowRight, Braces, Rocket } from "lucide-react";
import { LinkButton } from "@/components/ui/Button";

const codeLines = [
  { indent: 0, text: "const ship = async () => {" },
  { indent: 1, text: "const stack = ['MERN', 'Next.js'];" },
  { indent: 1, text: "await codejunx.deploy(stack);" },
  { indent: 1, text: "return 'shipped 🚀';" },
  { indent: 0, text: "};" },
];

const heroStats = [
  { label: "Ready-to-ship projects", value: "150+" },
  { label: "Professional services", value: "5" },
  { label: "Avg. response time", value: "24h" },
];

export function Hero() {
  return (
    <section className="relative overflow-hidden bracket-motif grid-pattern pt-16 sm:pt-24">
      <div className="pointer-events-none absolute inset-0 bg-grid-glow" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -top-20 left-1/2 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-teal/10 blur-[120px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto flex max-w-4xl flex-col items-center px-4 pb-16 text-center sm:px-6 lg:px-8">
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
          className="mt-6 font-display text-4xl font-extrabold leading-[1.1] text-white sm:text-5xl lg:text-6xl"
        >
          Real Projects. Real Code.
          <br />
          <span className="gradient-text bg-[length:200%_auto] animate-[pulse-glow_3s_ease-in-out_infinite]">
            Ship Faster.
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mx-auto mt-5 max-w-2xl text-base text-muted-light sm:text-lg"
        >
          Production-ready MERN, Next.js, React &amp; Flutter source code — free or premium.
          Download, customize, and ship. Or hire our team to design, build, and deploy it for you.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-8 flex flex-col gap-3 sm:flex-row"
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
          className="mt-10 flex w-full max-w-md items-center justify-center gap-8 border-t border-white/5 pt-6 sm:gap-12"
        >
          {heroStats.map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="font-display text-xl font-bold text-white sm:text-2xl">{stat.value}</p>
              <p className="mt-0.5 text-xs leading-snug text-muted-light">{stat.label}</p>
            </div>
          ))}
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.3 }}
        className="relative mx-auto w-full max-w-3xl px-4 pb-20 sm:px-6 lg:pb-32"
      >
  
      </motion.div>
    </section>
  );
}
