"use client";

import { useState } from "react";
import { LogIn } from "lucide-react";
import { DashboardSidebar, type DashboardTab } from "@/components/layout/DashboardSidebar";
import { DashboardContent } from "@/components/sections/DashboardContent";
import { LinkButton } from "@/components/ui/Button";
import { useAuth } from "@/lib/auth-context";

const TITLES: Record<DashboardTab, string> = {
  overview: "Overview",
  downloads: "My Downloads",
  purchases: "My Purchases",
  referrals: "Unlocked via Referral",
  requests: "Service Requests",
  profile: "Profile Settings",
  "delete-account": "Delete Account",
};

export function DashboardShell() {
  const [tab, setTab] = useState<DashboardTab>("overview");
  const { user, isAnonymous, loading } = useAuth();

  if (loading) return null;

  if (!user || isAnonymous) {
    return (
      <div className="flex min-h-[calc(100vh-4rem)] flex-col items-center justify-center gap-4 px-4 text-center">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal/10 text-teal">
          <LogIn className="h-6 w-6" />
        </div>
        <h1 className="font-display text-xl font-bold text-white">Sign in to view your dashboard</h1>
        <p className="max-w-sm text-sm text-muted-light">
          Your downloads, purchases, and service requests are tied to your account.
        </p>
        <LinkButton href="/login" className="mt-2">
          Sign In
        </LinkButton>
      </div>
    );
  }

  return (
    <div className="flex min-h-[calc(100vh-4rem)]">
      <DashboardSidebar active={tab} onChange={setTab} />
      <div className="flex-1 px-4 py-8 sm:px-6 lg:px-10 lg:py-10">
        <h1 className="font-display text-2xl font-bold text-white">{TITLES[tab]}</h1>
        <div className="mt-6">
          <DashboardContent tab={tab} />
        </div>
      </div>
    </div>
  );
}
