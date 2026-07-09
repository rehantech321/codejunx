"use client";

import { useState } from "react";
import { toast } from "sonner";
import type { Service } from "@/types";
import { services } from "@/lib/data";
import { ServiceCard } from "@/components/shared/ServiceCard";
import { Reveal } from "@/components/shared/Reveal";
import { Modal } from "@/components/ui/Modal";
import { Input, Select, Textarea } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { BUDGET_RANGES } from "@/lib/constants";

export function ServicesGrid() {
  const [activeService, setActiveService] = useState<Service | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const closeModal = () => setActiveService(null);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      closeModal();
      toast.success("Quote request sent!", {
        description: "Our team will reach out within 24 hours.",
      });
    }, 900);
  };

  return (
    <>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service, i) => (
          <Reveal key={service.slug} delay={i * 0.08}>
            <ServiceCard service={service} onRequestQuote={setActiveService} />
          </Reveal>
        ))}
      </div>

      <Modal open={!!activeService} onClose={closeModal} title={`Request a Quote — ${activeService?.title ?? ""}`}>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <Input id="quote-name" name="name" label="Full Name" placeholder="Jane Doe" required />
          <Input id="quote-email" name="email" type="email" label="Email" placeholder="jane@example.com" required />
          <Input id="quote-whatsapp" name="whatsapp" label="WhatsApp Number" placeholder="+1 555 123 4567" />
          <Textarea
            id="quote-details"
            name="details"
            label="Project Details"
            placeholder="Tell us what you're building..."
            required
          />
          <Select id="quote-budget" name="budget" label="Budget Range" defaultValue="">
            <option value="" disabled>
              Select a budget range
            </option>
            {BUDGET_RANGES.map((range) => (
              <option key={range} value={range}>
                {range}
              </option>
            ))}
          </Select>
          <Button type="submit" size="lg" className="mt-2 w-full" disabled={submitting}>
            {submitting ? "Sending..." : "Submit Request"}
          </Button>
        </form>
      </Modal>
    </>
  );
}
