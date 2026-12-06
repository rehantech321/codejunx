"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Trash2, Monitor, CloudUpload, SkipForward } from "lucide-react";
import type { Order, OrderStatus, OrderType } from "@/types";
import { Card } from "@/components/ui/Card";
import { useStore } from "@/lib/store";
import { cn, formatPrice } from "@/lib/utils";

const SETUP_ICONS = { remote_session: Monitor, deploy_account: CloudUpload, self_setup: SkipForward };

function SetupCell({ setup }: { setup: Order["setup"] }) {
  if (!setup) return <span className="text-muted">—</span>;
  const Icon = SETUP_ICONS[setup.method];
  const label =
    setup.method === "remote_session"
      ? `Remote · ${setup.remoteTool}${setup.fee ? ` · ${formatPrice(setup.fee)}` : ""}`
      : setup.method === "deploy_account"
        ? `Deploy · ${setup.deployPlatform}${setup.fee ? ` · ${formatPrice(setup.fee)}` : ""}`
        : "Self-setup";
  const tooltip =
    [setup.preferredTime, setup.notes, setup.paid !== undefined ? (setup.paid ? "Fee paid" : "Fee unpaid") : undefined]
      .filter(Boolean)
      .join(" — ") || undefined;
  return (
    <span
      title={tooltip}
      className="inline-flex items-center gap-1.5 rounded-full border border-white/10 px-2.5 py-1 text-xs text-white/75"
    >
      <Icon className="h-3.5 w-3.5 text-teal" />
      {label}
    </span>
  );
}

const STATUS_OPTIONS: OrderStatus[] = ["pending", "in_progress", "completed", "cancelled"];
const TYPE_FILTERS: { value: OrderType | "all"; label: string }[] = [
  { value: "all", label: "All" },
  { value: "purchase", label: "Purchases" },
  { value: "service_request", label: "Service Requests" },
  { value: "download", label: "Downloads" },
  { value: "account_deletion", label: "Account Deletion" },
];

const STATUS_STYLES: Record<OrderStatus, string> = {
  pending: "bg-white/5 text-muted-light",
  in_progress: "bg-teal/15 text-teal",
  completed: "bg-emerald-500/15 text-emerald-400",
  cancelled: "bg-red-500/15 text-red-400",
};

export function AdminOrdersPanel() {
  const { orders, updateOrderStatus, deleteOrder } = useStore();
  const [filter, setFilter] = useState<OrderType | "all">("all");

  const filtered = filter === "all" ? orders : orders.filter((o) => o.type === filter);

  return (
    <Card hoverGlow={false}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="font-display text-lg font-semibold text-heading">All Orders</h3>
        <div className="flex flex-wrap gap-2">
          {TYPE_FILTERS.map((t) => (
            <button
              key={t.value}
              onClick={() => setFilter(t.value)}
              className={cn(
                "rounded-full border px-3 py-1.5 text-xs font-medium transition-colors",
                filter === t.value
                  ? "border-teal bg-teal/15 text-teal"
                  : "border-white/10 text-muted-light hover:border-teal/40 hover:text-white"
              )}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6 overflow-x-auto">
        <table className="w-full min-w-[980px] text-left text-sm">
          <thead>
            <tr className="border-b border-white/8 text-xs uppercase tracking-wide text-muted">
              <th className="pb-3 pr-4 font-medium">Item</th>
              <th className="pb-3 pr-4 font-medium">Type</th>
              <th className="pb-3 pr-4 font-medium">Customer</th>
              <th className="pb-3 pr-4 font-medium">Details</th>
              <th className="pb-3 pr-4 font-medium">Amount</th>
              <th className="pb-3 pr-4 font-medium">Date</th>
              <th className="pb-3 pr-4 font-medium">Setup</th>
              <th className="pb-3 pr-4 font-medium">Status</th>
              <th className="pb-3 font-medium" />
            </tr>
          </thead>
          <tbody>
            {filtered.map((order) => (
              <tr key={order.id} className="border-b border-white/8 last:border-0">
                <td className="py-3 pr-4 text-white/85">{order.item}</td>
                <td className="py-3 pr-4 capitalize text-muted-light">{order.type.replace("_", " ")}</td>
                <td className="py-3 pr-4">
                  <p className="text-white/85">{order.customerName}</p>
                  <p className="text-xs text-muted">{order.customerEmail}</p>
                </td>
                <td className="max-w-[220px] py-3 pr-4 text-muted-light">
                  {order.details ? (
                    <p className="line-clamp-2" title={order.details}>
                      {order.details}
                    </p>
                  ) : (
                    "—"
                  )}
                </td>
                <td className="py-3 pr-4 text-muted-light">
                  <span className="num">{order.amount !== undefined ? formatPrice(order.amount) : "—"}</span>
                </td>
                <td className="py-3 pr-4 text-muted-light">{order.date}</td>
                <td className="py-3 pr-4">
                  <SetupCell setup={order.setup} />
                </td>
                <td className="py-3 pr-4">
                  <select
                    value={order.status}
                    onChange={(e) =>
                      updateOrderStatus(order.id, e.target.value as OrderStatus).catch(() =>
                        toast.error("Could not update status")
                      )
                    }
                    className={cn(
                      "rounded-full border-0 px-2.5 py-1 text-xs font-medium capitalize focus:outline-none focus:ring-2 focus:ring-teal/40",
                      STATUS_STYLES[order.status]
                    )}
                  >
                    {STATUS_OPTIONS.map((s) => (
                      <option key={s} value={s} className="bg-navy text-white">
                        {s.replace("_", " ")}
                      </option>
                    ))}
                  </select>
                </td>
                <td className="py-3 text-right">
                  <button
                    onClick={() =>
                      deleteOrder(order.id)
                        .then(() => toast.success("Order removed"))
                        .catch(() => toast.error("Could not remove order"))
                    }
                    aria-label="Delete order"
                    className="text-muted hover:text-red-400"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={9} className="py-10 text-center text-muted-light">
                  No orders in this category yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
