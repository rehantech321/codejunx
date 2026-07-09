"use client";

import { toast } from "sonner";
import { Download, Gift, ShoppingCart } from "lucide-react";
import type { Project } from "@/types";
import { Button, LinkButton } from "@/components/ui/Button";
import { formatPrice } from "@/lib/utils";

export function ProjectActions({ project }: { project: Project }) {
  if (project.pricing === "free") {
    return (
      <Button
        size="lg"
        className="w-full"
        onClick={() => toast.success(`${project.title} download started`, { description: "Check your downloads folder." })}
      >
        <Download className="h-4 w-4" />
        Download Now — Free
      </Button>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      <Button
        size="lg"
        className="w-full"
        onClick={() =>
          toast.success("Redirecting to checkout", {
            description: `${project.title} — ${formatPrice(project.price ?? 0)}`,
          })
        }
      >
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
    </div>
  );
}
