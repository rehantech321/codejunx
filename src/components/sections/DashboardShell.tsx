"use client";

import { useState } from "react";
import { DashboardSidebar, type DashboardTab } from "@/components/layout/DashboardSidebar";
import { DashboardContent } from "@/components/sections/DashboardContent";

const TITLES: Record<DashboardTab, string> = {
  overview: "Overview",
  downloads: "My Downloads",
  purchases: "My Purchases",
  referrals: "Unlocked via Referral",
  requests: "Service Requests",
  profile: "Profile Settings",
};

export function DashboardShell() {
  const [tab, setTab] = useState<DashboardTab>("overview");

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
