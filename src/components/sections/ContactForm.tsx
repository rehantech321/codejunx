"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Input, Textarea } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";

export function ContactForm() {
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      (e.target as HTMLFormElement).reset();
      toast.success("Message sent!", { description: "We'll get back to you within 24 hours." });
    }, 800);
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <Input id="contact-name" name="name" label="Full Name" placeholder="Jane Doe" required />
      <Input id="contact-email" name="email" type="email" label="Email" placeholder="jane@example.com" required />
      <Input id="contact-subject" name="subject" label="Subject" placeholder="How can we help?" required />
      <Textarea id="contact-message" name="message" label="Message" placeholder="Tell us more..." required />
      <Button type="submit" size="lg" className="mt-2 w-full sm:w-fit" disabled={submitting}>
        {submitting ? "Sending..." : "Send Message"}
      </Button>
    </form>
  );
}
