import type { Metadata } from "next";
import Link from "next/link";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Reveal } from "@/components/shared/Reveal";
import { CONTACT_EMAIL, SITE_NAME, SITE_URL } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Privacy Policy | CodeJunx",
  description: `Learn how ${SITE_NAME} collects, uses, and protects your personal information across the site, downloads, purchases, and service requests.`,
  alternates: { canonical: `${SITE_URL}/privacy` },
};

const LAST_UPDATED = "July 9, 2026";

const sections = [
  {
    title: "1. Information We Collect",
    body: [
      "We collect information you provide directly, such as your name, email address, WhatsApp number, and password when you create an account, request a service quote, or contact us.",
      "We also collect information generated through your use of the platform — projects downloaded or purchased and service requests submitted.",
      "Basic technical data (browser type, device information, pages visited, and approximate location derived from IP address) is collected automatically to keep the platform secure and to understand how it's used.",
    ],
  },
  {
    title: "2. How We Use Your Information",
    body: [
      "To create and manage your account, process downloads and purchases, and fulfill service requests.",
      "To communicate with you about your orders, account activity, and — only with your consent — product updates or promotions.",
      "To monitor, secure, and improve the platform, and to detect or prevent fraud and abuse.",
    ],
  },
  {
    title: "3. Cookies & Similar Technologies",
    body: [
      "We use essential cookies to keep you signed in and remember your preferences. We may use analytics cookies to understand aggregate usage patterns.",
      "You can control or disable cookies through your browser settings; doing so may affect some functionality, such as staying signed in.",
    ],
  },
  {
    title: "4. Advertising and Google AdSense",
    body: [
      "We use (or plan to use) Google AdSense to display advertising on this site. Advertising helps keep the free projects, documentation and blog freely available.",
      "Third-party vendors, including Google, use cookies to serve ads based on a user's prior visits to this website or other websites.",
      "Google's use of advertising cookies enables it and its partners to serve ads to you based on your visit to this site and/or other sites on the Internet.",
      "You may opt out of personalised advertising by visiting Google's Ads Settings at https://www.google.com/settings/ads. You can also opt out of a third-party vendor's use of cookies for personalised advertising at https://www.aboutads.info, or at https://optout.networkadvertising.org for participating members of the Network Advertising Initiative.",
      "If you do not opt out, you may still see ads — they will simply be less relevant to you. Third-party ad networks set and read their own cookies under their own privacy policies, which we do not control.",
      "You can read how Google uses information from sites that use its services, and the cookies it uses for advertising, in Google's Privacy & Terms: https://policies.google.com/technologies/ads.",
    ],
  },
  {
    title: "5. Sharing of Information",
    body: [
      "We do not sell your personal information. We may share it with service providers who help us operate the platform (e.g. hosting, payment processing, email delivery), each bound by confidentiality obligations.",
      "We may disclose information if required by law, to protect the rights and safety of CodeJunx and its users, or in connection with a merger, acquisition, or sale of assets.",
    ],
  },
  {
    title: "6. Data Retention",
    body: [
      "We retain account and transaction information for as long as your account is active or as needed to provide services, comply with legal obligations, resolve disputes, and enforce our agreements.",
    ],
  },
  {
    title: "7. Your Rights & Choices",
    body: [
      "Depending on your location, you may have the right to access, correct, export, or delete your personal information, and to object to or restrict certain processing.",
      `To exercise any of these rights, email us at ${CONTACT_EMAIL} and we'll respond within a reasonable timeframe.`,
      "You can update your profile details anytime from your Dashboard, or request account deletion by contacting us.",
    ],
  },
  {
    title: "8. Security",
    body: [
      "We use industry-standard safeguards to protect your information, including encrypted connections and access controls. No method of transmission or storage is 100% secure, so we cannot guarantee absolute security.",
    ],
  },
  {
    title: "9. Children's Privacy",
    body: [
      "CodeJunx is not directed to children under 13, and we do not knowingly collect personal information from them. If you believe a child has provided us information, please contact us so we can remove it.",
    ],
  },
  {
    title: "10. Changes to This Policy",
    body: [
      "We may update this Privacy Policy from time to time. Material changes will be reflected by updating the \"Last updated\" date below, and significant changes may be communicated via email or an in-app notice.",
    ],
  },
];

/**
 * Renders a paragraph, turning any bare https:// URL into a real link.
 *
 * The advertising section cites Google's ad-settings and opt-out URLs, and
 * those need to be clickable for an AdSense review — but the policy body is
 * authored as plain strings, so linkifying here keeps the content readable
 * and avoids sprinkling JSX through the section data.
 */
function PolicyParagraph({ text }: { text: string }) {
  // Match the URL lazily and stop at the first run of trailing punctuation
  // that is followed by whitespace or end-of-string, so a sentence-ending
  // period ("...google.com/settings/ads.") is not swallowed into the href —
  // while dots *inside* the host and path are kept.
  const parts = text.split(/(https?:\/\/\S+?)(?=[.,;:)]*(?:\s|$))/g);

  return (
    <p className="text-sm leading-relaxed text-muted-light">
      {parts.map((part, i) =>
        /^https?:\/\//.test(part) ? (
          <a
            key={i}
            href={part}
            target="_blank"
            rel="noopener noreferrer"
            className="break-words text-teal hover:underline"
          >
            {part}
          </a>
        ) : (
          part
        )
      )}
    </p>
  );
}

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
            purchase projects, or request services. By using CodeJunx, you agree to the collection and use of
            information in accordance with this policy.
          </p>
        </Reveal>

        <div className="mt-10 space-y-10">
          {sections.map((section, i) => (
            <Reveal key={section.title} delay={Math.min(0.05 * i, 0.3)}>
              <div className="border-t border-white/8 pt-8 first:border-0 first:pt-0">
                <h2 className="font-display text-lg font-semibold text-heading">{section.title}</h2>
                <div className="mt-3 space-y-3">
                  {section.body.map((para, j) => (
                    <PolicyParagraph key={j} text={para} />
                  ))}
                </div>
              </div>
            </Reveal>
          ))}

          <Reveal delay={0.3}>
            <div className="border-t border-white/8 pt-8">
              <h2 className="font-display text-lg font-semibold text-heading">11. Contact Us</h2>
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
