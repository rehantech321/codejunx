"use client";

import { useState } from "react";
import { toast } from "sonner";
import type { Service } from "@/types";
import { ServiceCard } from "@/components/shared/ServiceCard";
import { AutoGrid } from "@/components/shared/AutoGrid";
import { Reveal } from "@/components/shared/Reveal";
import { Modal } from "@/components/ui/Modal";
import { Input, Textarea } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { formatPrice } from "@/lib/utils";
import { useStore } from "@/lib/store";
import { useAuth } from "@/lib/auth-context";

export function ServicesGrid({ initialServices = [] }: { initialServices?: Service[] }) {
  const { services: liveServices, loadingServices, addOrder } = useStore();
  const services = loadingServices ? initialServices : liveServices;
  const { user } = useAuth();
  const [activeService, setActiveService] = useState<Service | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const closeModal = () => setActiveService(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!activeService) return;
    const form = new FormData(e.currentTarget);
    const name = String(form.get("name") ?? "");
    const email = String(form.get("email") ?? "");
    const whatsapp = String(form.get("whatsapp") ?? "");
    const details = String(form.get("details") ?? "");
    const budgetMin = String(form.get("budgetMin") ?? "").trim();
    const budgetMax = String(form.get("budgetMax") ?? "").trim();
    const budget =
      budgetMin && budgetMax
        ? `Budget: ${formatPrice(Number(budgetMin))} – ${formatPrice(Number(budgetMax))}`
        : budgetMin
          ? `Budget: ${formatPrice(Number(budgetMin))}+`
          : budgetMax
            ? `Budget: Up to ${formatPrice(Number(budgetMax))}`
            : "";

    setSubmitting(true);
    try {
      await addOrder({
        type: "service_request",
        item: activeService.title,
        itemSlug: activeService.slug,
        customerName: name,
        customerEmail: email,
        userId: user?.uid,
        details: [whatsapp && `WhatsApp: ${whatsapp}`, budget, details].filter(Boolean).join(" — "),
      });
      closeModal();
      toast.success("Quote request sent!", {
        description: "Our team will reach out within 24 hours.",
      });
    } catch {
      toast.error("Something went wrong", { description: "Please try again." });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      {/* Every service from the data source gets its own icon card, in a grid
          sized to the real count so the row is always balanced. */}
      <AutoGrid count={services.length}>
        {services.map((service, i) => (
          <Reveal key={service.slug} delay={i * 0.08} className="h-full">
            <ServiceCard service={service} onRequestQuote={setActiveService} />
          </Reveal>
        ))}
      </AutoGrid>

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
          <div>
            <p className="mb-1.5 text-sm font-medium text-white/80">Your Budget Range (USD, optional)</p>
            <div className="grid grid-cols-2 gap-3">
              <Input id="quote-budget-min" name="budgetMin" type="number" min={0} placeholder="Min, e.g. 500" />
              <Input id="quote-budget-max" name="budgetMax" type="number" min={0} placeholder="Max, e.g. 1500" />
            </div>
          </div>
          <Button type="submit" size="lg" className="mt-2 w-full" disabled={submitting}>
            {submitting ? "Sending..." : "Submit Request"}
          </Button>
        </form>
      </Modal>
    </>
  );
}
