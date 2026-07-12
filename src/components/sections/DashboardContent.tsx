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
  const { orders, addOrder } = useStore();
  const { user } = useAuth();
  const [submitting, setSubmitting] = useState(false);

  const downloads = orders.filter((o) => o.type === "download");
  const purchases = orders.filter((o) => o.type === "purchase");
  const referralUnlocks = orders.filter((o) => o.type === "purchase" && (o.amount ?? 0) === 0);
  const requests = orders.filter((o) => o.type === "service_request");
  const pendingDeletion = orders.find(
    (o) => o.type === "account_deletion" && (o.status === "pending" || o.status === "in_progress")
  );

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

  if (tab === "delete-account") {
    return (
      <Card hoverGlow={false} className="max-w-lg border-red-500/20">
        <h3 className="font-display text-lg font-semibold text-white">Delete My Account</h3>
        {pendingDeletion ? (
          <div className="mt-4 rounded-xl border border-amber-500/20 bg-amber-500/5 p-4">
            <p className="text-sm text-white/85">
              Your deletion request was submitted on {pendingDeletion.date} and is currently{" "}
              <span className="font-medium capitalize">{pendingDeletion.status.replace("_", " ")}</span>. Our
              team will process it and confirm by email once it&apos;s handled.
            </p>
          </div>
        ) : (
          <form
            className="mt-4 flex flex-col gap-4"
            onSubmit={async (e) => {
              e.preventDefault();
              if (!user) return;
              const form = new FormData(e.currentTarget as HTMLFormElement);
              const reason = String(form.get("reason") ?? "").trim();
              const confirmText = String(form.get("confirm") ?? "").trim();
              if (confirmText.toUpperCase() !== "DELETE") {
                toast.error('Type "DELETE" to confirm.');
                return;
              }
              setSubmitting(true);
              try {
                await addOrder({
                  type: "account_deletion",
                  item: "Account Deletion Request",
                  customerName: user.displayName || "—",
                  customerEmail: user.email || "—",
                  userId: user.uid,
                  details: reason || undefined,
                });
                toast.success("Deletion request submitted — we'll process it shortly.");
                (e.currentTarget as HTMLFormElement).reset();
              } catch {
                toast.error("Could not submit request. Please try again.");
              } finally {
                setSubmitting(false);
              }
            }}
          >
            <p className="text-sm text-muted-light">
              This permanently deletes your account, orders, and download history. It cannot be undone. Submit
              a request below and our team will process it within a few business days.
            </p>
            <label className="flex flex-col gap-1.5 text-sm font-medium text-white/80">
              Reason (optional)
              <textarea
                name="reason"
                rows={3}
                placeholder="Let us know why you're leaving (optional)"
                className="rounded-xl border border-white/10 bg-navy-dark/60 px-4 py-3 text-sm text-white placeholder:text-muted focus:border-teal/40 focus:outline-none"
              />
            </label>
            <Input id="delete-confirm" name="confirm" label='Type "DELETE" to confirm' placeholder="DELETE" required />
            <Button type="submit" variant="danger" className="mt-2 w-full sm:w-fit" disabled={submitting}>
              {submitting ? "Submitting..." : "Request Account Deletion"}
            </Button>
          </form>
        )}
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
