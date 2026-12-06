import type { Metadata } from "next";
import { Mail } from "lucide-react";
import { ContactForm } from "@/components/sections/ContactForm";
import { SocialIcon } from "@/components/shared/SocialIcon";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Reveal } from "@/components/shared/Reveal";
import { Accordion } from "@/components/ui/Accordion";
import { FAQJsonLd } from "@/components/shared/JsonLd";
import { faqs } from "@/lib/data";
import { CONTACT_EMAIL, CONTACT_WHATSAPP, SITE_URL, SOCIAL_LINKS } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Contact CodeJunx | Get a Quote for Your Dev Project",
  description:
    "Contact the CodeJunx team for source code questions, custom development quotes, or support via email and WhatsApp. Read our FAQ on buying and licensing code.",
  alternates: { canonical: `${SITE_URL}/contact` },
  openGraph: {
    title: "Contact CodeJunx",
    description: "Get in touch for source code questions, custom development quotes, or support.",
    url: `${SITE_URL}/contact`,
  },
};

export default function ContactPage() {
  return (
    <div className="grid-pattern relative">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeading
          as="h1"
          eyebrow="Get in touch"
          title="Contact Us"
          description="Questions about a project, a service request, or partnership? We'd love to hear from you."
          align="left"
        />

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-5">
          <Reveal className="lg:col-span-3">
            <div className="rounded-2xl border border-white/8 bg-surface p-6 sm:p-8">
              <ContactForm />
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-2 space-y-4">
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="flex items-center gap-4 rounded-2xl border border-white/8 bg-surface p-5 transition-colors hover:border-teal/30"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal/10 text-teal">
                <Mail className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-medium text-white">Email us</p>
                <p className="text-xs text-muted-light">{CONTACT_EMAIL}</p>
              </div>
            </a>

            <a
              href={SOCIAL_LINKS.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 rounded-2xl border border-white/8 bg-surface p-5 transition-colors hover:border-teal/30"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal/10 text-teal">
                <SocialIcon name="whatsapp" className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-medium text-white">WhatsApp</p>
                <p className="text-xs text-muted-light">{CONTACT_WHATSAPP}</p>
              </div>
            </a>

            <div className="rounded-2xl border border-white/8 bg-surface p-5">
              <p className="text-sm font-medium text-white">Response time</p>
              <p className="mt-1 text-xs leading-relaxed text-muted-light">
                We typically respond within 24 hours on business days.
              </p>
            </div>
          </Reveal>
        </div>

        <div className="mt-20">
          <SectionHeading eyebrow="FAQ" title="Frequently Asked Questions" align="left" />
          <Reveal delay={0.1} className="mt-8">
            <Accordion items={faqs} />
          </Reveal>
        </div>
      </div>
      <FAQJsonLd faqs={faqs} />
    </div>
  );
}
