import Link from "next/link";
import { Logo } from "./Logo";
import { FooterPageLinks } from "./FooterPageLinks";
import { SocialIcon, type SocialName } from "@/components/shared/SocialIcon";
import { CONTACT_EMAIL, FOOTER_LINKS, SITE_DESCRIPTION, SOCIAL_LINKS } from "@/lib/constants";

const socials: { href: string; icon: SocialName; label: string }[] = [
  { href: SOCIAL_LINKS.whatsapp, icon: "whatsapp", label: "WhatsApp" },
  { href: SOCIAL_LINKS.twitter, icon: "twitter", label: "X / Twitter" },
  { href: SOCIAL_LINKS.github, icon: "github", label: "GitHub" },
  { href: SOCIAL_LINKS.linkedin, icon: "linkedin", label: "LinkedIn" },
  { href: SOCIAL_LINKS.instagram, icon: "instagram", label: "Instagram" },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-white/5 bg-navy-dark">
      <div className="bracket-motif pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <Logo />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-light">
              {SITE_DESCRIPTION}
            </p>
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

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">Product</h3>
            <ul className="mt-4 space-y-3">
              {FOOTER_LINKS.product.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-muted-light transition-colors hover:text-teal">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">Company</h3>
            <ul className="mt-4 space-y-3">
              {FOOTER_LINKS.company.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-muted-light transition-colors hover:text-teal">
                    {link.label}
                  </Link>
                </li>
              ))}
              <FooterPageLinks />
              <li>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="text-sm text-muted-light transition-colors hover:text-teal"
                >
                  {CONTACT_EMAIL}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/5 pt-6 sm:flex-row">
          <p className="text-xs text-muted">
            &copy; {new Date().getFullYear()} CodeJunx. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            <Link href="/privacy" className="text-xs text-muted transition-colors hover:text-teal">
              Privacy Policy
            </Link>
            <p className="text-xs text-muted">Built for developers who ship.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
