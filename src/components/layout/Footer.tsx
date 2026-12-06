import Link from "next/link";
import { Mail } from "lucide-react";
import { Logo } from "./Logo";
import { FooterPageLinks } from "./FooterPageLinks";
import { NewsletterSignup } from "./NewsletterSignup";
import { SocialIcon, type SocialName } from "@/components/shared/SocialIcon";
import {
  CONTACT_EMAIL,
  FOOTER_CATEGORIES,
  FOOTER_LINKS,
  SITE_DESCRIPTION,
  SOCIAL_LINKS,
} from "@/lib/constants";

const socials: { href: string; icon: SocialName; label: string }[] = [
  { href: SOCIAL_LINKS.whatsapp, icon: "whatsapp", label: "WhatsApp" },
  { href: SOCIAL_LINKS.twitter, icon: "twitter", label: "X / Twitter" },
  { href: SOCIAL_LINKS.github, icon: "github", label: "GitHub" },
  { href: SOCIAL_LINKS.linkedin, icon: "linkedin", label: "LinkedIn" },
  { href: SOCIAL_LINKS.instagram, icon: "instagram", label: "Instagram" },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-white/8 bg-navy-dark">
      <div className="bracket-motif pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-4 pb-28 pt-14 sm:px-6 sm:pb-14 lg:px-8">
        {/* Four even columns + a newsletter block, so the right-hand side of
            the footer carries real content instead of empty space. */}
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-light">
              {SITE_DESCRIPTION}
            </p>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="mt-5 inline-flex items-center gap-2 text-sm text-muted-light transition-colors hover:text-teal"
            >
              <Mail className="h-4 w-4 shrink-0" />
              {CONTACT_EMAIL}
            </a>
            <div className="mt-6 flex items-center gap-3">
              {socials.map(({ href, icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-muted-light transition-colors hover:border-teal/50 hover:text-teal"
                >
                  <SocialIcon name={icon} className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-heading">
              Product
            </h3>
            <ul className="mt-4 space-y-3">
              {FOOTER_LINKS.product.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-light transition-colors hover:text-teal"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-heading">
              Company
            </h3>
            <ul className="mt-4 space-y-3">
              {FOOTER_LINKS.company.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-light transition-colors hover:text-teal"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <FooterPageLinks />
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-heading">
              Popular Categories
            </h3>
            <ul className="mt-4 space-y-3">
              {FOOTER_CATEGORIES.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-light transition-colors hover:text-teal"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="sm:col-span-2 lg:col-span-2">
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-heading">
              Stay Updated
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-muted-light">
              New projects and free source code drops — straight to your inbox.
            </p>
            <NewsletterSignup />
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/8 pt-6 sm:flex-row sm:pr-24">
          <p className="text-xs text-muted">
            &copy; {new Date().getFullYear()} CodeJunx. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            {FOOTER_LINKS.legal.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-xs text-muted transition-colors hover:text-teal"
              >
                {link.label}
              </Link>
            ))}
            <p className="text-xs text-muted">Built for developers who ship.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
