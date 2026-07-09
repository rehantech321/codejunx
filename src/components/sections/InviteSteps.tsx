import { Share2, UserPlus, Unlock } from "lucide-react";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Reveal } from "@/components/shared/Reveal";
import { LinkButton } from "@/components/ui/Button";

const steps = [
  {
    icon: Share2,
    title: "Share your code",
    description: "Grab your unique referral code from the Invite & Earn dashboard and share it anywhere.",
  },
  {
    icon: UserPlus,
    title: "Friends join",
    description: "When 3 friends sign up using your code, your progress bar fills up automatically.",
  },
  {
    icon: Unlock,
    title: "Unlock paid projects free",
    description: "Pick any premium project from the catalog and download it — completely free.",
  },
];

export function InviteSteps() {
  return (
    <section className="relative overflow-hidden bg-navy-dark/60 py-20">
      <div className="bracket-motif pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Invite & Earn"
          title="Invite friends. Unlock paid projects for free."
          description="No purchase required — just share, grow the community, and get rewarded."
        />

        <div className="relative mt-14 grid grid-cols-1 gap-8 md:grid-cols-3">
          <div className="pointer-events-none absolute left-0 right-0 top-8 hidden h-px bg-gradient-to-r from-transparent via-teal/30 to-transparent md:block" />
          {steps.map((step, i) => (
            <Reveal key={step.title} delay={i * 0.12} className="relative flex flex-col items-center text-center">
              <div className="relative z-10 flex h-16 w-16 items-center justify-center rounded-full border border-teal/30 bg-navy text-teal shadow-teal-glow">
                <step.icon className="h-7 w-7" />
              </div>
              <span className="mt-4 font-display text-xs font-semibold uppercase tracking-widest text-teal">
                Step {i + 1}
              </span>
              <h3 className="mt-2 font-display text-lg font-semibold text-white">{step.title}</h3>
              <p className="mt-2 max-w-xs text-sm text-muted-light">{step.description}</p>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-14 flex justify-center" delay={0.3}>
          <LinkButton href="/invite" size="lg">
            Start Inviting
          </LinkButton>
        </Reveal>
      </div>
    </section>
  );
}
