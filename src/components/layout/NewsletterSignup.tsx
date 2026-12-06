"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { CONTACT_EMAIL } from "@/lib/constants";

/**
 * Newsletter signup for the footer.
 *
 * There is no mailing-list service wired into this project, and showing a fake
 * "Subscribed!" toast would be a lie — so the form opens a pre-filled
 * subscribe email to the support inbox. Swap `handleSubmit` for a real
 * provider call (Buttondown/Mailchimp/Resend) when one is set up; the markup
 * needs no changes.
 */
export function NewsletterSignup() {
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const address = email.trim();
    if (!address) return;

    const subject = encodeURIComponent("Subscribe me to CodeJunx updates");
    const body = encodeURIComponent(`Please add ${address} to the CodeJunx mailing list.`);
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
  };

  return (
    <form onSubmit={handleSubmit} className="mt-4">
      <label htmlFor="newsletter-email" className="sr-only">
        Email address
      </label>
      <div className="flex items-center gap-2 rounded-full border border-white/10 bg-navy p-1 transition-colors focus-within:border-teal/50">
        <input
          id="newsletter-email"
          name="email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          className="min-w-0 flex-1 bg-transparent px-3 py-1.5 text-sm text-white placeholder:text-muted focus:outline-none"
        />
        <button
          type="submit"
          aria-label="Subscribe to the CodeJunx newsletter"
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-teal-gradient text-navy-dark transition-transform hover:scale-105"
        >
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </form>
  );
}
