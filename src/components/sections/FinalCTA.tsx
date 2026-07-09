import { ArrowRight } from "lucide-react";
import { LinkButton } from "@/components/ui/Button";
import { Reveal } from "@/components/shared/Reveal";

export function FinalCTA() {
  return (
    <section className="mx-auto max-w-7xl px-4 pb-24 sm:px-6 lg:px-8">
      <Reveal>
        <div className="relative overflow-hidden rounded-3xl border border-teal/20 bg-gradient-to-br from-surface to-navy-dark px-6 py-16 text-center sm:px-16">
          <div
            className="pointer-events-none absolute -top-24 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-teal/20 blur-[100px]"
            aria-hidden="true"
          />
          <div className="bracket-motif pointer-events-none absolute inset-0" aria-hidden="true" />
          <div className="relative">
            <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">
              Ready to <span className="text-teal">ship faster?</span>
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base text-muted-light">
              Browse the catalog, invite friends to unlock premium projects for free, or let our team build your
              next product from scratch.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <LinkButton href="/projects" size="lg" className="group">
                Explore Projects
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </LinkButton>
              <LinkButton href="/contact" variant="outline" size="lg">
                Talk to Us
              </LinkButton>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
