"use client";

import Link from "next/link";
import { toast } from "sonner";
import { RefreshCw, Download, ShoppingBag, Gift, Users, Repeat } from "lucide-react";
import type { DashboardTab } from "@/components/layout/DashboardSidebar";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import {
  dashboardStats,
  myDownloads,
  myPurchases,
  unlockedViaReferral,
  serviceRequests,
} from "@/lib/dashboard-data";
import { formatPrice } from "@/lib/utils";

const statIcons = [Download, ShoppingBag, Users, Gift];

function StatsGrid() {
  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
      {dashboardStats.map((stat, i) => {
        const Icon = statIcons[i];
        return (
          <Card key={stat.label} hoverGlow={false} className="flex flex-col gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-teal/10 text-teal">
              <Icon className="h-4 w-4" />
            </div>
            <div>
              <p className="font-display text-2xl font-bold text-white">{stat.value}</p>
              <p className="text-xs text-muted-light">{stat.label}</p>
            </div>
          </Card>
        );
      })}
    </div>
  );
}

function RedownloadRow({ slug, title, meta }: { slug: string; title: string; meta: string }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/5 py-4 last:border-0">
      <div>
        <Link href={`/projects/${slug}`} className="font-medium text-white hover:text-teal">
          {title}
        </Link>
        <p className="text-xs text-muted-light">{meta}</p>
      </div>
      <button
        onClick={() => toast.success(`Re-downloading ${title}`)}
        className="flex items-center gap-1.5 rounded-full border border-teal/40 px-4 py-2 text-xs font-medium text-teal transition-colors hover:bg-teal/10"
      >
        <RefreshCw className="h-3.5 w-3.5" />
        Re-download
      </button>
    </div>
  );
}

export function DashboardContent({ tab }: { tab: DashboardTab }) {
  if (tab === "overview") {
    return (
      <div className="space-y-8">
        <StatsGrid />
        <Card hoverGlow={false}>
          <h3 className="font-display text-lg font-semibold text-white">Recent Downloads</h3>
          <div className="mt-2">
            {myDownloads.slice(0, 3).map((d) => (
              <RedownloadRow key={d.slug} slug={d.slug} title={d.title} meta={`${d.date} · ${d.size}`} />
            ))}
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
          {myDownloads.map((d) => (
            <RedownloadRow key={d.slug} slug={d.slug} title={d.title} meta={`Downloaded ${d.date} · ${d.size}`} />
          ))}
        </div>
      </Card>
    );
  }

  if (tab === "purchases") {
    return (
      <Card hoverGlow={false}>
        <h3 className="font-display text-lg font-semibold text-white">My Purchases</h3>
        <div className="mt-2">
          {myPurchases.map((p) => (
            <RedownloadRow key={p.slug} slug={p.slug} title={p.title} meta={`Purchased ${p.date} · ${formatPrice(p.price)}`} />
          ))}
        </div>
      </Card>
    );
  }

  if (tab === "referrals") {
    return (
      <Card hoverGlow={false}>
        <h3 className="font-display text-lg font-semibold text-white">Unlocked via Referral</h3>
        {unlockedViaReferral.length === 0 ? (
          <p className="mt-4 text-sm text-muted-light">
            Nothing unlocked yet.{" "}
            <Link href="/invite" className="text-teal hover:underline">
              Invite friends
            </Link>{" "}
            to unlock a project for free.
          </p>
        ) : (
          <div className="mt-2">
            {unlockedViaReferral.map((p) => (
              <RedownloadRow
                key={p.slug}
                slug={p.slug}
                title={p.title}
                meta={`Unlocked ${p.date} · normally ${formatPrice(p.price)}`}
              />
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
              {serviceRequests.map((r) => (
                <tr key={r.service} className="border-b border-white/5 last:border-0">
                  <td className="py-3 pr-4 text-white/85">{r.service}</td>
                  <td className="py-3 pr-4 text-muted-light">{r.date}</td>
                  <td className="py-3">
                    <span
                      className={
                        r.status === "Completed"
                          ? "rounded-full bg-emerald-500/15 px-2.5 py-1 text-xs font-medium text-emerald-400"
                          : "rounded-full bg-teal/15 px-2.5 py-1 text-xs font-medium text-teal"
                      }
                    >
                      {r.status}
                    </span>
                  </td>
                </tr>
              ))}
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
        onSubmit={(e) => {
          e.preventDefault();
          toast.success("Profile updated");
        }}
      >
        <Input id="profile-name" name="name" label="Full Name" defaultValue="Rehan Tech" />
        <Input id="profile-email" name="email" type="email" label="Email" defaultValue="rehan.tech321@gmail.com" />
        <Input id="profile-whatsapp" name="whatsapp" label="WhatsApp Number" placeholder="+1 555 123 4567" />
        <Button type="submit" className="mt-2 w-full sm:w-fit">
          <Repeat className="h-4 w-4" />
          Save Changes
        </Button>
      </form>
    </Card>
  );
}
