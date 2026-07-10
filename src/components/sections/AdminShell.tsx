"use client";

import { useState } from "react";
import { AdminSidebar, type AdminTab } from "@/components/layout/AdminSidebar";
import { AdminOverview } from "./AdminOverview";
import { AdminProjectsPanel } from "./AdminProjectsPanel";
import { AdminServicesPanel } from "./AdminServicesPanel";
import { AdminOrdersPanel } from "./AdminOrdersPanel";
import { setAdminAuthed } from "@/lib/admin-auth";

const TITLES: Record<AdminTab, string> = {
  overview: "Overview",
  projects: "Projects",
  services: "Services",
  orders: "Orders",
};

export function AdminShell({ onLogout }: { onLogout: () => void }) {
  const [tab, setTab] = useState<AdminTab>("overview");

  const handleLogout = () => {
    setAdminAuthed(false);
    onLogout();
  };

  return (
    <div className="flex min-h-[calc(100vh-4rem)]">
      <AdminSidebar active={tab} onChange={setTab} onLogout={handleLogout} />
      <div className="flex-1 px-4 py-8 sm:px-6 lg:px-10 lg:py-10">
        <h1 className="font-display text-2xl font-bold text-white">{TITLES[tab]}</h1>
        <div className="mt-6">
          {tab === "overview" && <AdminOverview />}
          {tab === "projects" && <AdminProjectsPanel />}
          {tab === "services" && <AdminServicesPanel />}
          {tab === "orders" && <AdminOrdersPanel />}
        </div>
      </div>
    </div>
  );
}
