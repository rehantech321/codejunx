"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Pencil, Trash2, Plus } from "lucide-react";
import type { Service } from "@/types";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { AdminServiceForm } from "./AdminServiceForm";
import { getServiceIcon } from "@/lib/service-icons";
import { useStore } from "@/lib/store";
import { formatPrice } from "@/lib/utils";

export function AdminServicesPanel() {
  const { services, deleteService } = useStore();
  const [editing, setEditing] = useState<Service | "new" | null>(null);

  if (editing) {
    return (
      <Card hoverGlow={false}>
        <h3 className="font-display text-lg font-semibold text-white">
          {editing === "new" ? "Add New Service" : `Edit — ${editing.title}`}
        </h3>
        <div className="mt-6">
          <AdminServiceForm service={editing === "new" ? undefined : editing} onDone={() => setEditing(null)} />
        </div>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-light">{services.length} service(s) live on the site</p>
        <Button size="sm" onClick={() => setEditing("new")}>
          <Plus className="h-4 w-4" />
          Add Service
        </Button>
      </div>

      <div className="space-y-3">
        {services.map((service) => {
          const Icon = getServiceIcon(service.icon);
          return (
            <Card key={service.slug} hoverGlow={false} className="flex flex-col gap-4 sm:flex-row sm:items-center">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-teal/10 text-teal">
                <Icon className="h-6 w-6" />
              </div>
              <div className="flex-1">
                <p className="font-medium text-white">{service.title}</p>
                <p className="mt-1 line-clamp-1 text-xs text-muted-light">{service.description}</p>
              </div>
              <p className="shrink-0 font-display text-sm font-bold text-teal">
                From {formatPrice(service.startingPrice)}
              </p>
              <div className="flex shrink-0 items-center gap-2">
                <button
                  onClick={() => setEditing(service)}
                  aria-label="Edit service"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-muted-light transition-colors hover:border-teal/40 hover:text-teal"
                >
                  <Pencil className="h-4 w-4" />
                </button>
                <button
                  onClick={async () => {
                    try {
                      await deleteService(service.slug);
                      toast.success(`${service.title} removed`);
                    } catch {
                      toast.error("Could not remove service");
                    }
                  }}
                  aria-label="Delete service"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-muted-light transition-colors hover:border-red-400/40 hover:text-red-400"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </Card>
          );
        })}
        {services.length === 0 && (
          <p className="py-10 text-center text-sm text-muted-light">No services yet. Add your first one.</p>
        )}
      </div>
    </div>
  );
}
