import type { Metadata } from "next";
import { DashboardShell } from "@/components/sections/DashboardShell";

export const metadata: Metadata = {
  title: "Dashboard",
  description: "Manage your downloads, purchases, referral unlocks, service requests, and profile settings.",
  robots: { index: false, follow: false },
};

export default function DashboardPage() {
  return <DashboardShell />;
}
