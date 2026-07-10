"use client";

import { Package, Wrench, ClipboardList, DollarSign } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { useStore } from "@/lib/store";
import { formatPrice } from "@/lib/utils";

export function AdminOverview() {
  const { projects, services, orders } = useStore();

  const pendingOrders = orders.filter((o) => o.status === "pending" || o.status === "in_progress");
  const revenue = orders
    .filter((o) => o.type === "purchase")
    .reduce((sum, o) => sum + (o.amount ?? 0), 0);

  const stats = [
    { label: "Total Projects", value: projects.length, icon: Package },
    { label: "Total Services", value: services.length, icon: Wrench },
    { label: "Open Orders", value: pendingOrders.length, icon: ClipboardList },
    { label: "Revenue", value: formatPrice(revenue), icon: DollarSign },
  ];

  const recentOrders = orders.slice(0, 6);

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.label} hoverGlow={false} className="flex flex-col gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-teal/10 text-teal">
              <stat.icon className="h-4 w-4" />
            </div>
            <div>
              <p className="font-display text-2xl font-bold text-white">{stat.value}</p>
              <p className="text-xs text-muted-light">{stat.label}</p>
            </div>
          </Card>
        ))}
      </div>

      <Card hoverGlow={false}>
        <h3 className="font-display text-lg font-semibold text-white">Recent Activity</h3>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[520px] text-left text-sm">
            <thead>
              <tr className="border-b border-white/5 text-xs uppercase tracking-wide text-muted">
                <th className="pb-3 pr-4 font-medium">Type</th>
                <th className="pb-3 pr-4 font-medium">Item</th>
                <th className="pb-3 pr-4 font-medium">Customer</th>
                <th className="pb-3 font-medium">Date</th>
              </tr>
            </thead>
            <tbody>
              {recentOrders.map((order) => (
                <tr key={order.id} className="border-b border-white/5 last:border-0">
                  <td className="py-3 pr-4 capitalize text-white/85">{order.type.replace("_", " ")}</td>
                  <td className="py-3 pr-4 text-white/85">{order.item}</td>
                  <td className="py-3 pr-4 text-muted-light">{order.customerName}</td>
                  <td className="py-3 text-muted-light">{order.date}</td>
                </tr>
              ))}
              {recentOrders.length === 0 && (
                <tr>
                  <td colSpan={4} className="py-6 text-center text-muted-light">
                    No activity yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
