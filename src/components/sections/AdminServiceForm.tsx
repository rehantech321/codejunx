"use client";

import { useState } from "react";
import { toast } from "sonner";
import type { Service } from "@/types";
import { Input, Textarea } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { ListEditor } from "@/components/ui/ListEditor";
import { SERVICE_ICON_OPTIONS } from "@/lib/service-icons";
import { useStore } from "@/lib/store";
import { cn } from "@/lib/utils";

export function AdminServiceForm({ service, onDone }: { service?: Service; onDone: () => void }) {
  const { addService, updateService } = useStore();
  const isEdit = !!service;

  const [title, setTitle] = useState(service?.title ?? "");
  const [description, setDescription] = useState(service?.description ?? "");
  const [icon, setIcon] = useState(service?.icon ?? SERVICE_ICON_OPTIONS[0].value);
  const [startingPrice, setStartingPrice] = useState(service?.startingPrice?.toString() ?? "");
  const [deliverables, setDeliverables] = useState<string[]>(service?.deliverables ?? []);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!title.trim() || !description.trim() || !startingPrice) {
      toast.error("Please fill in title, description, and starting price.");
      return;
    }
    setSubmitting(true);

    const payload = {
      title: title.trim(),
      description: description.trim(),
      icon,
      startingPrice: Number(startingPrice) || 0,
      deliverables: deliverables.length > 0 ? deliverables : ["Delivered by the CodeJunx team"],
    };

    try {
      if (isEdit && service) {
        await updateService(service.slug, payload);
        toast.success("Service updated");
      } else {
        await addService(payload);
        toast.success("Service published", { description: "It's now live on the Services page." });
      }
      onDone();
    } catch {
      toast.error("Something went wrong", { description: "Please try again." });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-6">
      <Input
        id="s-title"
        label="Service Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="e.g. Website Development"
        required
      />
      <Textarea
        id="s-description"
        label="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        placeholder="What does this service include?"
        required
      />

      <div>
        <p className="mb-1.5 text-sm font-medium text-white/80">Icon</p>
        <div className="flex flex-wrap gap-2">
          {SERVICE_ICON_OPTIONS.map(({ value, label, Icon }) => (
            <button
              key={value}
              type="button"
              onClick={() => setIcon(value)}
              className={cn(
                "flex items-center gap-2 rounded-xl border px-3 py-2 text-xs font-medium transition-colors",
                icon === value
                  ? "border-teal bg-teal/15 text-teal"
                  : "border-white/10 text-muted-light hover:border-teal/40 hover:text-white"
              )}
            >
              <Icon className="h-4 w-4" />
              {label}
            </button>
          ))}
        </div>
      </div>

      <Input
        id="s-price"
        type="number"
        min={0}
        label="Starting Price (USD)"
        value={startingPrice}
        onChange={(e) => setStartingPrice(e.target.value)}
        placeholder="299"
        required
      />

      <ListEditor
        label="Deliverables"
        items={deliverables}
        onChange={setDeliverables}
        placeholder="e.g. Responsive UI across all devices"
      />

      <div className="flex gap-3 border-t border-white/5 pt-6">
        <Button type="submit" size="lg" disabled={submitting}>
          {submitting ? "Saving..." : isEdit ? "Save Changes" : "Publish Service"}
        </Button>
        <Button type="button" variant="ghost" size="lg" onClick={onDone}>
          Cancel
        </Button>
      </div>
    </form>
  );
}
