import type { Metadata } from "next";
import Link from "next/link";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Reveal } from "@/components/shared/Reveal";
import { CONTACT_EMAIL, SITE_NAME, SITE_URL } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Privacy Policy | CodeJunx",
  description: `Learn how ${SITE_NAME} collects, uses, and protects your personal information across the site, downloads, purchases, and referral program.`,
  alternates: { canonical: `${SITE_URL}/privacy` },
};

const LAST_UPDATED = "July 9, 2026";

const sections = [
  {
    title: "1. Information We Collect",
    body: [
      "We collect information you provide directly, such as your name, email address, WhatsApp number, and password when you create an account, request a service quote, or contact us.",
      "We also collect information generated through your use of the platform — projects downloaded or purchased, service requests submitted, and referral activity (codes shared, friends joined, rewards unlocked).",
      "Basic technical data (browser type, device information, pages visited, and approximate location derived from IP address) is collected automatically to keep the platform secure and to understand how it's used.",
    ],
  },
  {
    title: "2. How We Use Your Information",
    body: [
      "To create and manage your account, process downloads and purchases, and fulfill service requests.",
      "To operate the Invite & Earn referral program, including tracking referral codes and unlocking rewards.",
      "To communicate with you about your orders, account activity, and — only with your consent — product updates or promotions.",
      "To monitor, secure, and improve the platform, and to detect or prevent fraud and abuse.",
    ],
  },
  {
    title: "3. Cookies & Similar Technologies",
    body: [
      "We use essential cookies to keep you signed in and remember your preferences (such as referral attribution). We may use analytics cookies to understand aggregate usage patterns.",
      "You can control or disable cookies through your browser settings; doing so may affect some functionality, such as staying signed in.",
    ],
  },
  {
    title: "4. Sharing of Information",
    body: [
      "We do not sell your personal information. We may share it with service providers who help us operate the platform (e.g. hosting, payment processing, email delivery), each bound by confidentiality obligations.",
      "We may disclose information if required by law, to protect the rights and safety of CodeJunx and its users, or in connection with a merger, acquisition, or sale of assets.",
    ],
  },
  {
    title: "5. Data Retention",
    body: [
      "We retain account and transaction information for as long as your account is active or as needed to provide services, comply with legal obligations, resolve disputes, and enforce our agreements.",
    ],
  },
  {
    title: "6. Your Rights & Choices",
    body: [
      "Depending on your location, you may have the right to access, correct, export, or delete your personal information, and to object to or restrict certain processing.",
      `To exercise any of these rights, email us at ${CONTACT_EMAIL} and we'll respond within a reasonable timeframe.`,
      "You can update your profile details anytime from your Dashboard, or request account deletion by contacting us.",
    ],
  },
  {
    title: "7. Security",
    body: [
      "We use industry-standard safeguards to protect your information, including encrypted connections and access controls. No method of transmission or storage is 100% secure, so we cannot guarantee absolute security.",
    ],
  },
  {
    title: "8. Children's Privacy",
    body: [
      "CodeJunx is not directed to children under 13, and we do not knowingly collect personal information from them. If you believe a child has provided us information, please contact us so we can remove it.",
    ],
  },
  {
    title: "9. Changes to This Policy",
    body: [
      "We may update this Privacy Policy from time to time. Material changes will be reflected by updating the \"Last updated\" date below, and significant changes may be communicated via email or an in-app notice.",
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <div className="grid-pattern relative">
      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeading
          as="h1"
          eyebrow="Legal"
          title="Privacy Policy"
          description={`Last updated: ${LAST_UPDATED}`}
          align="left"
        />

        <Reveal delay={0.05} className="mt-10">
          <p className="text-sm leading-relaxed text-muted-light">
            This Privacy Policy explains how {SITE_NAME} (&ldquo;we&rdquo;, &ldquo;us&rdquo;, or &ldquo;our&rdquo;)
            collects, uses, and shares information when you visit our website, create an account, download or
            purchase projects, request services, or participate in the Invite &amp; Earn referral program. By
            using CodeJunx, you agree to the collection and use of information in accordance with this policy.
          </p>
        </Reveal>

        <div className="mt-10 space-y-10">
          {sections.map((section, i) => (
            <Reveal key={section.title} delay={Math.min(0.05 * i, 0.3)}>
              <div className="border-t border-white/5 pt-8 first:border-0 first:pt-0">
                <h2 className="font-display text-lg font-semibold text-white">{section.title}</h2>
                <div className="mt-3 space-y-3">
                  {section.body.map((para, j) => (
                    <p key={j} className="text-sm leading-relaxed text-muted-light">
                      {para}
                    </p>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}

          <Reveal delay={0.3}>
            <div className="border-t border-white/5 pt-8">
              <h2 className="font-display text-lg font-semibold text-white">10. Contact Us</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-light">
                Questions about this Privacy Policy or how we handle your data can be sent to{" "}
                <a href={`mailto:${CONTACT_EMAIL}`} className="text-teal hover:underline">
                  {CONTACT_EMAIL}
                </a>
                , or via our{" "}
                <Link href="/contact" className="text-teal hover:underline">
                  contact form
                </Link>
                .
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </div>
  );
}
