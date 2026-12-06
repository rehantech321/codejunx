import type { Metadata } from "next";
import Link from "next/link";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Reveal } from "@/components/shared/Reveal";
import { BreadcrumbJsonLd } from "@/components/shared/JsonLd";
import { CONTACT_EMAIL, SITE_NAME, SITE_URL } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Terms of Service | CodeJunx",
  description: `The terms that govern your use of ${SITE_NAME} — source code licensing, payments and refunds, acceptable use, intellectual property, and liability.`,
  alternates: { canonical: `${SITE_URL}/terms` },
  openGraph: {
    title: "Terms of Service | CodeJunx",
    description:
      "Licensing, payments and refunds, acceptable use, intellectual property and liability for CodeJunx source code and development services.",
    url: `${SITE_URL}/terms`,
  },
};

const LAST_UPDATED = "December 6, 2026";

const sections: { title: string; body: string[] }[] = [
  {
    title: "1. About These Terms",
    body: [
      `These Terms of Service (the "Terms") govern your access to and use of ${SITE_NAME} at ${SITE_URL}, including the project catalog, downloads, purchases, development services, blog, and any account you create.`,
      "By using the site, creating an account, downloading a project, or submitting a service request, you agree to these Terms. If you do not agree, please do not use the site.",
      "You must be able to form a binding contract to use the paid parts of the service. If you are using CodeJunx on behalf of a company, you confirm you are authorised to accept these Terms for that company.",
    ],
  },
  {
    title: "2. What We Provide",
    body: [
      "Digital products. We sell and distribute ready-made source code projects — Next.js, MERN stack, React and Flutter applications — delivered as downloadable files together with setup documentation. Some projects are free; others are paid. Nothing is shipped physically.",
      "Development services. We also take on custom work: web and mobile application development, API development and integration, deployment, and ongoing maintenance and support. Services are scoped and quoted individually, and the specifics of each engagement are agreed in writing before work begins.",
      "Editorial content. The blog and related guides are published for general information only. They are not professional, legal, or financial advice.",
    ],
  },
  {
    title: "3. Your Licence to Use Our Code",
    body: [
      "When you download a free project or complete payment for a premium project, we grant you a worldwide, perpetual, non-exclusive, non-transferable licence to use that source code.",
      "You may: use the code in your own personal or commercial projects; modify, extend and adapt it however you like; use it in work you deliver to your own clients; and deploy an unlimited number of end products built with it.",
      "You may not: resell, redistribute, sublicense, publish or give away the source code itself, whether modified or unmodified; include it in a product whose primary value is the code (for example a template marketplace, a starter-kit bundle, or a competing catalogue); or share your account or download links so that others can obtain the code without purchasing it.",
      "The short version: you are buying the right to build with the code, not the right to sell the code. If you are unsure whether a particular use is allowed, email us before you ship it and we will tell you.",
      "We may revoke this licence if it is breached — for instance if the code is redistributed — but that revocation does not affect end products you had already lawfully built and deployed.",
    ],
  },
  {
    title: "4. Accounts",
    body: [
      "Some features require an account. You are responsible for the accuracy of the information you provide, for keeping your password confidential, and for everything that happens under your account.",
      "Tell us promptly if you believe your account has been accessed without your permission. We may suspend or close an account that is used to breach these Terms.",
      "You can request deletion of your account at any time from your dashboard or by emailing us. Deleting your account does not revoke licences for products you have already purchased.",
    ],
  },
  {
    title: "5. Free and Premium Products",
    body: [
      'Projects marked "Free" carry no cost, no subscription and no watermark. They are licensed on exactly the same terms as premium projects, including the restriction on redistribution.',
      "Premium projects are one-time purchases. There is no recurring fee, and access does not expire.",
      "Prices are displayed in US dollars and may change at any time. A price change never affects an order that has already been completed.",
      "When we publish an update to a project you own, that update is included at no additional cost.",
    ],
  },
  {
    title: "6. Payments",
    body: [
      "Payment is due in full before a premium project is delivered. Orders and service requests are confirmed by our team, and you will be contacted using the email or WhatsApp number you provide.",
      "You are responsible for any taxes, duties or bank charges that apply to your purchase in your own jurisdiction.",
      "We may cancel and refund an order if we cannot verify it, if it appears fraudulent, or if the product is no longer available.",
    ],
  },
  {
    title: "7. Refunds",
    body: [
      "Because our products are digital and are delivered immediately, we cannot offer refunds simply because you changed your mind or bought the wrong item. Please read the description, the included feature list and the demo before purchasing.",
      "We will refund you in full if the product is broken and we cannot fix it. Specifically: if the project does not run as described in its documentation, is missing files that the listing says are included, or is materially different from what the listing describes — and our team cannot resolve the problem for you within a reasonable time — you get your money back.",
      "To request a refund, email us within 14 days of purchase with your order details and a description of the problem, including any error messages. We will try to fix the issue first; if we cannot, we will refund the purchase price to your original payment method.",
      "Refunds are not available where the code has been redistributed in breach of Section 3, or where the only issue is that your environment, hosting or third-party service is configured differently from the documented setup — though we will still help you troubleshoot.",
      "Development services are refunded according to the written scope agreed for that engagement. Work already completed and delivered is not refundable.",
    ],
  },
  {
    title: "8. Acceptable Use",
    body: [
      "Do not use CodeJunx to build or distribute anything unlawful, deceptive, malicious or infringing, and do not use our code in malware, spam systems, phishing tools, or services designed to harm others.",
      "Do not attempt to gain unauthorised access to the site, other users' accounts, or any system connected to it; do not scrape, crawl or bulk-download the catalogue; and do not interfere with the site's normal operation.",
      "Do not upload or submit content — including reviews, messages and service briefs — that is unlawful, abusive, misleading, or that you do not have the right to share. We may remove such content and suspend the account behind it.",
      "We may suspend or terminate access for any breach of this section, without refund.",
    ],
  },
  {
    title: "9. Intellectual Property",
    body: [
      `All source code, documentation, designs, text, graphics and branding on this site are owned by ${SITE_NAME} or its licensors and are protected by copyright and other intellectual property laws. Section 3 describes the only rights granted to you in our code.`,
      "Our projects may include third-party open-source components, each governed by its own licence. Those licences continue to apply and take precedence over these Terms for the components they cover; the applicable notices ship with the project.",
      "You retain ownership of anything you build on top of our code, and of any material you supply to us for a services engagement. For custom work, ownership of the deliverables transfers to you on full payment, as set out in that engagement's written scope.",
      `The ${SITE_NAME} name and logo may not be used without our written permission.`,
    ],
  },
  {
    title: "10. Third-Party Links and Services",
    body: [
      "The site links to third-party websites, demos, hosting platforms and tools that we do not control. We are not responsible for their content, availability, pricing or practices, and linking to them is not an endorsement.",
      "Deploying our projects may require third-party accounts and services. Their terms and costs are a matter between you and them.",
    ],
  },
  {
    title: "11. Disclaimers",
    body: [
      'Our products and the site are provided "as is" and "as available". To the fullest extent permitted by law, we disclaim all warranties, express or implied, including merchantability, fitness for a particular purpose and non-infringement.',
      "We do not warrant that the site will be uninterrupted or error-free, that defects will be corrected, or that any project will meet a specific business requirement. Code must always be reviewed, tested and secured for your own use case before it goes to production.",
      "You are responsible for backing up your work and for the security and compliance of anything you deploy.",
    ],
  },
  {
    title: "12. Limitation of Liability",
    body: [
      `To the fullest extent permitted by law, ${SITE_NAME} and its team will not be liable for any indirect, incidental, special, consequential or punitive damages, or for lost profits, lost revenue, lost data, or business interruption, arising out of or related to your use of the site, our products, or our services — even if we were advised that such damages were possible.`,
      "Our total aggregate liability for any claim relating to a product or service is limited to the amount you actually paid us for that product or service in the twelve months before the claim arose.",
      "Nothing in these Terms excludes or limits liability that cannot be excluded or limited under applicable law, including liability for fraud, death or personal injury caused by negligence.",
    ],
  },
  {
    title: "13. Indemnity",
    body: [
      "You agree to indemnify and hold harmless CodeJunx and its team against claims, losses and reasonable legal costs arising from your breach of these Terms, your misuse of our code, or the products you build and distribute using it.",
    ],
  },
  {
    title: "14. Changes to the Service and to These Terms",
    body: [
      "We may add, change or discontinue parts of the site and the catalogue at any time. We may also update these Terms — for example to reflect new features, new products, or legal requirements.",
      'When we do, we will update the "Last updated" date at the top of this page, and we will give notice of material changes by email or an on-site notice where it is reasonable to do so.',
      "Continuing to use the site after a change takes effect means you accept the revised Terms. If you do not accept them, stop using the site; changes never apply retroactively to licences you have already been granted.",
    ],
  },
  {
    title: "15. Termination",
    body: [
      "You may stop using CodeJunx at any time. We may suspend or terminate your access if you breach these Terms or if we are required to do so by law.",
      "Sections that by their nature should survive termination — licensing restrictions, intellectual property, disclaimers, limitation of liability and indemnity — continue to apply afterwards.",
    ],
  },
  {
    title: "16. Governing Law and Severability",
    body: [
      "These Terms are governed by the laws of the jurisdiction in which CodeJunx operates, without regard to conflict-of-law rules. Nothing here removes any mandatory consumer protection you have under the law of your own country of residence.",
      "If any provision of these Terms is found unenforceable, it will be limited or removed to the minimum extent necessary and the remaining provisions will stay in full force.",
      "These Terms, together with our Privacy Policy and any written scope agreed for a services engagement, are the entire agreement between us.",
    ],
  },
];

export default function TermsOfServicePage() {
  return (
    <div className="grid-pattern relative">
      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeading
          as="h1"
          eyebrow="Legal"
          title="Terms of Service"
          description={`Last updated: ${LAST_UPDATED}`}
          align="left"
        />

        <Reveal delay={0.05} className="mt-10">
          <p className="text-sm leading-relaxed text-muted-light">
            These Terms explain what you can expect from {SITE_NAME}, and what we expect from you —
            what you are allowed to do with the source code you download, how payments and refunds
            work, and where our responsibility starts and stops. Please read them alongside our{" "}
            <Link href="/privacy" className="text-teal hover:underline">
              Privacy Policy
            </Link>
            .
          </p>
        </Reveal>

        <div className="mt-10 space-y-10">
          {sections.map((section, i) => (
            <Reveal key={section.title} delay={Math.min(0.05 * i, 0.3)}>
              <div className="border-t border-white/8 pt-8 first:border-0 first:pt-0">
                <h2 className="font-display text-lg font-semibold text-heading">{section.title}</h2>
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
            <div className="border-t border-white/8 pt-8">
              <h2 className="font-display text-lg font-semibold text-heading">17. Contact Us</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-light">
                Questions about these Terms, a licence, or a refund can be sent to{" "}
                <a href={`mailto:${CONTACT_EMAIL}`} className="text-teal hover:underline">
                  {CONTACT_EMAIL}
                </a>
                , or via our{" "}
                <Link href="/contact" className="text-teal hover:underline">
                  contact form
                </Link>
                . We answer within 24 hours.
              </p>
            </div>
          </Reveal>
        </div>
      </div>

      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: "/" },
          { name: "Terms of Service", url: "/terms" },
        ]}
      />
    </div>
  );
}
