import type { Metadata } from "next";
import {
  ArrowRight,
  Download,
  FileCode2,
  LifeBuoy,
  Mail,
  Newspaper,
  Package,
  RefreshCw,
  Wrench,
} from "lucide-react";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Reveal } from "@/components/shared/Reveal";
import { LinkButton } from "@/components/ui/Button";
import { AutoGrid } from "@/components/shared/AutoGrid";
import { BreadcrumbJsonLd } from "@/components/shared/JsonLd";
import { getServerProjects, getServerServices } from "@/lib/server-data";
import { getHeroStats } from "@/lib/site-stats";
import { CONTACT_EMAIL, SITE_NAME, SITE_URL } from "@/lib/constants";

// ISR: 24h. Kept long deliberately to stay inside Vercel's 200k/month
// ISR-write limit — see the ISR note in src/lib/server-data.ts.
export const revalidate = 86400;

export const metadata: Metadata = {
  title: "About CodeJunx — Source Code Marketplace & Dev Studio",
  description:
    "CodeJunx is a marketplace for production-ready Next.js, MERN, React and Flutter source code, and a development studio that builds custom web and mobile products.",
  alternates: { canonical: `${SITE_URL}/about` },
  openGraph: {
    title: "About CodeJunx",
    description:
      "A marketplace for production-ready source code and a development studio for custom web and mobile work.",
    url: `${SITE_URL}/about`,
  },
};

const whatYouCanDo = [
  {
    icon: Package,
    title: "Buy & download projects",
    body: "Browse the catalog of ready-made Next.js, MERN, React and Flutter projects. Free projects download immediately; premium projects arrive the same way once your order is confirmed.",
  },
  {
    icon: Wrench,
    title: "Hire us to build it",
    body: "Need something the catalog does not cover? Send us the brief and our team scopes, builds, deploys and hands over the finished product — code included.",
  },
  {
    icon: Newspaper,
    title: "Read the developer blog",
    body: "Practical write-ups on stacks, tooling and shipping: what to build, what to buy, and how to get a product live without rewriting it twice.",
  },
];

const promises = [
  {
    icon: FileCode2,
    title: "Full source code",
    body: "Every project ships as the complete, readable codebase — not a compiled bundle or a locked demo. You can open it, change it and make it yours.",
  },
  {
    icon: Download,
    title: "Instant download",
    body: "Your download is available from your dashboard as soon as the order is confirmed. No waiting on a manual email.",
  },
  {
    icon: RefreshCw,
    title: "Free updates",
    body: "When we publish an update to a project you own, it is yours at no extra cost — fixes and improvements included.",
  },
  {
    icon: LifeBuoy,
    title: "Support included",
    body: "Setup documentation ships with every project, and if something will not run, you can reach a human. We answer within 24 hours.",
  },
];

export default async function AboutPage() {
  const [projects, services] = await Promise.all([getServerProjects(), getServerServices()]);
  // Same single source the homepage hero uses, so no page can claim a
  // different number than any other.
  const stats = getHeroStats({ projectCount: projects.length, serviceCount: services.length });

  return (
    <div className="grid-pattern relative">
      <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeading
          as="h1"
          eyebrow="About us"
          title="Real Projects. Real Code."
          description={`${SITE_NAME} is two things at once: a marketplace for production-ready source code, and a small development studio that builds custom web and mobile products.`}
          align="left"
        />

        {/* ---------------- Who we are ---------------- */}
        <Reveal delay={0.05} className="mt-10">
          <div className="space-y-4 text-base leading-relaxed text-muted-light">
            <p>
              We started CodeJunx because the same work kept getting rebuilt from scratch. Every
              new product needs authentication, a dashboard, a catalog, a checkout — and most teams
              spend their first month rewriting what has already been written a thousand times.
            </p>
            <p>
              So we publish that groundwork as complete, documented projects you can buy once and
              own outright: Next.js apps, MERN stack systems, React interfaces and Flutter mobile
              apps. Some are free. The rest are priced to cost less than the afternoon you would
              spend recreating them.
            </p>
            <p>
              And when a project is not the answer, we build it. The same team that writes the
              catalog takes on client work — custom web apps, mobile apps, APIs, deployment and
              ongoing maintenance.
            </p>
          </div>
        </Reveal>

        {/* ---------------- Honest numbers ---------------- */}
        <Reveal delay={0.1} className="mt-10">
          <dl className="grid grid-cols-1 gap-6 rounded-2xl border border-white/8 bg-navy-light px-6 py-8 sm:grid-cols-3">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <dd className="num text-2xl font-semibold text-teal">{stat.value}</dd>
                <dt className="mt-1 text-xs leading-snug text-muted-light">{stat.label}</dt>
              </div>
            ))}
          </dl>
        </Reveal>

        {/* ---------------- What you can do here ---------------- */}
        <div className="mt-20">
          <SectionHeading
            eyebrow="What you can do here"
            title="Three ways to use CodeJunx"
            align="left"
          />

          <AutoGrid count={whatYouCanDo.length} className="mt-10">
            {whatYouCanDo.map((item, i) => (
              <Reveal key={item.title} delay={i * 0.08} className="h-full">
                <div className="flex h-full flex-col rounded-2xl border border-white/8 bg-surface p-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal/10 text-teal">
                    <item.icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 font-display text-lg font-semibold text-heading">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-light">{item.body}</p>
                </div>
              </Reveal>
            ))}
          </AutoGrid>
        </div>

        {/* ---------------- Why trust us ---------------- */}
        <div className="mt-20">
          <SectionHeading
            eyebrow="What you get"
            title="Why developers buy from us"
            description="The same four promises apply to every project in the catalog — free or premium."
            align="left"
          />

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {promises.map((item, i) => (
              <Reveal key={item.title} delay={i * 0.06} className="h-full">
                <div className="flex h-full gap-4 rounded-2xl border border-white/8 bg-surface p-6">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-teal/10 text-teal">
                    <item.icon className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="font-display text-base font-semibold text-heading">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted-light">{item.body}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* ---------------- What we offer ---------------- */}
        {services.length > 0 && (
          <div className="mt-20">
            <SectionHeading
              eyebrow="What we offer"
              title="Our services"
              description="Beyond the catalog, these are the things our team takes on directly."
              align="left"
            />

            <Reveal delay={0.08} className="mt-8">
              <ul className="grid grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-2">
                {services.map((service) => (
                  <li key={service.slug} className="flex gap-3">
                    <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-teal" aria-hidden="true" />
                    <span>
                      <span className="block text-sm font-semibold text-heading">
                        {service.title}
                      </span>
                      <span className="mt-0.5 block text-sm leading-relaxed text-muted-light">
                        {service.description}
                      </span>
                    </span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.12} className="mt-8">
              <LinkButton href="/services" variant="outline" className="group">
                See all services
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </LinkButton>
            </Reveal>
          </div>
        )}

        {/* ---------------- Contact CTA ---------------- */}
        <Reveal delay={0.1} className="mt-20">
          <div className="relative overflow-hidden rounded-3xl border border-teal/20 bg-gradient-to-br from-surface to-navy-dark px-6 py-12 text-center sm:px-12">
            <div
              className="pointer-events-none absolute -top-24 left-1/2 h-56 w-56 -translate-x-1/2 rounded-full bg-teal/20 blur-[100px]"
              aria-hidden="true"
            />
            <div className="relative">
              <h2 className="font-display text-2xl font-bold text-heading sm:text-3xl">
                Talk to a human
              </h2>
              <p className="mx-auto mt-3 max-w-xl text-base leading-relaxed text-muted-light">
                Questions about a project, a licence, or a build you are planning? Email us and
                you will hear back within 24 hours.
              </p>
              <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <LinkButton href="/contact" size="lg" className="group">
                  Contact Us
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </LinkButton>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="inline-flex items-center gap-2 rounded-full border border-teal/50 px-8 py-4 text-base font-medium text-teal transition-colors hover:border-teal hover:bg-teal/10"
                >
                  <Mail className="h-4 w-4" />
                  {CONTACT_EMAIL}
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>

      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: "/" },
          { name: "About", url: "/about" },
        ]}
      />
    </div>
  );
}
