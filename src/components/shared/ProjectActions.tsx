"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Download, Gift, ShoppingCart } from "lucide-react";
import type { Project } from "@/types";
import { Button, LinkButton } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { Input } from "@/components/ui/Input";
import { formatPrice } from "@/lib/utils";
import { useStore } from "@/lib/store";

export function ProjectActions({ project }: { project: Project }) {
  const { addOrder } = useStore();
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleDownload = () => {
    addOrder({
      type: "download",
      item: project.title,
      itemSlug: project.slug,
      customerName: "Guest User",
      customerEmail: "guest@codejunx.dev",
      amount: 0,
      status: "completed",
    });
    toast.success(`${project.title} download started`, { description: "Check your downloads folder." });
  };

  const handleCheckout = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const name = String(form.get("name") ?? "");
    const email = String(form.get("email") ?? "");

    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      addOrder({
        type: "purchase",
        item: project.title,
        itemSlug: project.slug,
        customerName: name,
        customerEmail: email,
        amount: project.price ?? 0,
      });
      setCheckoutOpen(false);
      toast.success("Purchase confirmed", {
        description: `${project.title} — ${formatPrice(project.price ?? 0)}`,
      });
    }, 800);
  };

  if (project.pricing === "free") {
    return (
      <Button size="lg" className="w-full" onClick={handleDownload}>
        <Download className="h-4 w-4" />
        Download Now — Free
      </Button>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      <Button size="lg" className="w-full" onClick={() => setCheckoutOpen(true)}>
        <ShoppingCart className="h-4 w-4" />
        Buy Now — {formatPrice(project.price ?? 0)}
      </Button>

      <div className="flex items-center gap-3 rounded-xl border border-teal/30 bg-teal/5 p-4">
        <Gift className="h-8 w-8 shrink-0 text-teal" />
        <div className="flex-1">
          <p className="text-sm font-medium text-white">Or invite 3 friends to unlock it FREE 🎁</p>
          <p className="mt-0.5 text-xs text-muted-light">No purchase needed — just share your referral code.</p>
        </div>
      </div>
      <LinkButton href="/invite" variant="outline" size="md" className="w-full">
        Invite Friends
      </LinkButton>

      <Modal open={checkoutOpen} onClose={() => setCheckoutOpen(false)} title="Checkout">
        <form onSubmit={handleCheckout} className="flex flex-col gap-4">
          <div className="rounded-xl border border-white/10 bg-navy-dark/60 p-4">
            <p className="text-sm font-medium text-white">{project.title}</p>
            <p className="mt-1 text-xs text-muted-light">Full source code, docs, and setup guide</p>
            <p className="mt-3 font-display text-2xl font-bold text-teal">{formatPrice(project.price ?? 0)}</p>
          </div>
          <Input id="checkout-name" name="name" label="Full Name" placeholder="Jane Doe" required />
          <Input id="checkout-email" name="email" type="email" label="Email" placeholder="jane@example.com" required />
          <Button type="submit" size="lg" className="w-full" disabled={submitting}>
            {submitting ? "Processing..." : `Pay ${formatPrice(project.price ?? 0)}`}
          </Button>
        </form>
      </Modal>
    </div>
  );
}
