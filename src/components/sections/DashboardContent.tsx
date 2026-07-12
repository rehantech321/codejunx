"use client";

import { useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import { updateProfile } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import { RefreshCw, Download, ShoppingBag, Wrench, DollarSign } from "lucide-react";
import type { DashboardTab } from "@/components/layout/DashboardSidebar";
import type { Order } from "@/types";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { useStore } from "@/lib/store";
import { useAuth } from "@/lib/auth-context";
import { db } from "@/lib/firebase";
import { formatPrice } from "@/lib/utils";

const STATUS_STYLES: Record<Order["status"], string> = {
  pending: "bg-white/5 text-muted-light",
  in_progress: "bg-teal/15 text-teal",
  completed: "bg-emerald-500/15 text-emerald-400",
  cancelled: "bg-red-500/15 text-red-400",
};

function StatsGrid({ orders }: { orders: Order[] }) {
  const downloads = orders.filter((o) => o.type === "download").length;
  const purchases = orders.filter((o) => o.type === "purchase");
  const requests = orders.filter((o) => o.type === "service_request").length;
  const totalSpent = purchases.reduce((sum, o) => sum + (o.amount ?? 0), 0);

  const stats = [
    { label: "Downloads", value: downloads, icon: Download },
    { label: "Purchases", value: purchases.length, icon: ShoppingBag },
    { label: "Service Requests", value: requests, icon: Wrench },
    { label: "Total Spent", value: formatPrice(totalSpent), icon: DollarSign },
  ];

  return (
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
  );
}

function OrderRow({ order }: { order: Order }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/5 py-4 last:border-0">
      <div>
        {order.itemSlug ? (
          <Link href={`/projects/${order.itemSlug}`} className="font-medium text-white hover:text-teal">
            {order.item}
          </Link>
        ) : (
          <p className="font-medium text-white">{order.item}</p>
        )}
        <p className="text-xs text-muted-light">
          {order.date}
          {order.amount !== undefined && order.amount > 0 ? ` · ${formatPrice(order.amount)}` : ""}
        </p>
      </div>
      {order.itemSlug ? (
        <button
          onClick={() => toast.success(`Re-downloading ${order.item}`)}
          className="flex items-center gap-1.5 rounded-full border border-teal/40 px-4 py-2 text-xs font-medium text-teal transition-colors hover:bg-teal/10"
        >
          <RefreshCw className="h-3.5 w-3.5" />
          Re-download
        </button>
      ) : (
        <span
          className={`rounded-full px-2.5 py-1 text-xs font-medium capitalize ${STATUS_STYLES[order.status]}`}
        >
          {order.status.replace("_", " ")}
        </span>
      )}
    </div>
  );
}

function EmptyState({ message }: { message: string }) {
  return <p className="py-6 text-center text-sm text-muted-light">{message}</p>;
}

export function DashboardContent({ tab }: { tab: DashboardTab }) {
  const { orders } = useStore();
  const { user } = useAuth();
  const [submitting, setSubmitting] = useState(false);

  const downloads = orders.filter((o) => o.type === "download");
  const purchases = orders.filter((o) => o.type === "purchase");
  const referralUnlocks = orders.filter((o) => o.type === "purchase" && (o.amount ?? 0) === 0);
  const requests = orders.filter((o) => o.type === "service_request");

  if (tab === "overview") {
    return (
      <div className="space-y-8">
        <StatsGrid orders={orders} />
        <Card hoverGlow={false}>
          <h3 className="font-display text-lg font-semibold text-white">Recent Activity</h3>
          <div className="mt-2">
            {orders.length === 0 ? (
              <EmptyState message="No activity yet — browse the catalog to get started." />
            ) : (
              orders.slice(0, 5).map((o) => <OrderRow key={o.id} order={o} />)
            )}
          </div>
        </Card>
      </div>
    );
  }

  if (tab === "downloads") {
    return (
      <Card hoverGlow={false}>
        <h3 className="font-display text-lg font-semibold text-white">My Downloads</h3>
        <div className="mt-2">
          {downloads.length === 0 ? (
            <EmptyState message="No downloads yet." />
          ) : (
            downloads.map((o) => <OrderRow key={o.id} order={o} />)
          )}
        </div>
      </Card>
    );
  }

  if (tab === "purchases") {
    return (
      <Card hoverGlow={false}>
        <h3 className="font-display text-lg font-semibold text-white">My Purchases</h3>
        <div className="mt-2">
          {purchases.length === 0 ? (
            <EmptyState message="No purchases yet." />
          ) : (
            purchases.map((o) => <OrderRow key={o.id} order={o} />)
          )}
        </div>
      </Card>
    );
  }

  if (tab === "referrals") {
    return (
      <Card hoverGlow={false}>
        <h3 className="font-display text-lg font-semibold text-white">Unlocked via Referral</h3>
        {referralUnlocks.length === 0 ? (
          <p className="mt-4 text-sm text-muted-light">
            Nothing unlocked yet.{" "}
            <Link href="/invite" className="text-teal hover:underline">
              Invite friends
            </Link>{" "}
            to unlock a project for free.
          </p>
        ) : (
          <div className="mt-2">
            {referralUnlocks.map((o) => (
              <OrderRow key={o.id} order={o} />
            ))}
          </div>
        )}
      </Card>
    );
  }

  if (tab === "requests") {
    return (
      <Card hoverGlow={false}>
        <h3 className="font-display text-lg font-semibold text-white">Service Requests</h3>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[420px] text-left text-sm">
            <thead>
              <tr className="border-b border-white/5 text-xs uppercase tracking-wide text-muted">
                <th className="pb-3 pr-4 font-medium">Service</th>
                <th className="pb-3 pr-4 font-medium">Date</th>
                <th className="pb-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {requests.length === 0 ? (
                <tr>
                  <td colSpan={3} className="py-6 text-center text-muted-light">
                    No service requests yet.
                  </td>
                </tr>
              ) : (
                requests.map((r) => (
                  <tr key={r.id} className="border-b border-white/5 last:border-0">
                    <td className="py-3 pr-4 text-white/85">{r.item}</td>
                    <td className="py-3 pr-4 text-muted-light">{r.date}</td>
                    <td className="py-3">
                      <span
                        className={`rounded-full px-2.5 py-1 text-xs font-medium capitalize ${STATUS_STYLES[r.status]}`}
                      >
                        {r.status.replace("_", " ")}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </Card>
    );
  }

  return (
    <Card hoverGlow={false} className="max-w-lg">
      <h3 className="font-display text-lg font-semibold text-white">Profile Settings</h3>
      <form
        className="mt-4 flex flex-col gap-4"
        onSubmit={async (e) => {
          e.preventDefault();
          if (!user) return;
          const form = new FormData(e.currentTarget as HTMLFormElement);
          const name = String(form.get("name") ?? "");
          const whatsapp = String(form.get("whatsapp") ?? "");
          setSubmitting(true);
          try {
            await updateProfile(user, { displayName: name });
            await setDoc(doc(db, "users", user.uid), { name, whatsapp }, { merge: true });
            toast.success("Profile updated");
          } catch {
            toast.error("Could not update profile");
          } finally {
            setSubmitting(false);
          }
        }}
      >
        <Input id="profile-name" name="name" label="Full Name" defaultValue={user?.displayName ?? ""} />
        <Input id="profile-email" name="email" type="email" label="Email" defaultValue={user?.email ?? ""} disabled />
        <Input id="profile-whatsapp" name="whatsapp" label="WhatsApp Number" placeholder="+1 555 123 4567" />
        <Button type="submit" className="mt-2 w-full sm:w-fit" disabled={submitting}>
          {submitting ? "Saving..." : "Save Changes"}
        </Button>
      </form>
    </Card>
  );
}
