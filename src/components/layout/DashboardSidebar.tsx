"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Download,
  ShoppingBag,
  Gift,
  Wrench,
  UserCog,
  UserX,
  LogOut,
  Menu,
  X,
} from "lucide-react";
import { toast } from "sonner";
import { Logo } from "./Logo";
import { cn } from "@/lib/utils";
import { useAuth } from "@/lib/auth-context";

export type DashboardTab =
  | "overview"
  | "downloads"
  | "purchases"
  | "referrals"
  | "requests"
  | "profile"
  | "delete-account";

const NAV_ITEMS: { id: DashboardTab; label: string; icon: typeof LayoutDashboard }[] = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "downloads", label: "My Downloads", icon: Download },
  { id: "purchases", label: "My Purchases", icon: ShoppingBag },
  { id: "referrals", label: "Unlocked via Referral", icon: Gift },
  { id: "requests", label: "Service Requests", icon: Wrench },
  { id: "profile", label: "Profile Settings", icon: UserCog },
];

const DANGER_NAV_ITEM: { id: DashboardTab; label: string; icon: typeof UserX } = {
  id: "delete-account",
  label: "Delete Account",
  icon: UserX,
};

export function DashboardSidebar({
  active,
  onChange,
}: {
  active: DashboardTab;
  onChange: (tab: DashboardTab) => void;
}) {
  const [open, setOpen] = useState(false);
  const { logout } = useAuth();
  const router = useRouter();

  const handleLogout = async () => {
    await logout();
    toast.success("Logged out");
    setOpen(false);
    router.push("/");
  };

  const nav = (
    <nav className="flex flex-1 flex-col gap-1">
      {NAV_ITEMS.map((item) => (
        <button
          key={item.id}
          onClick={() => {
            onChange(item.id);
            setOpen(false);
          }}
          className={cn(
            "flex items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-medium transition-colors",
            active === item.id
              ? "bg-teal/10 text-teal"
              : "text-white/70 hover:bg-white/5 hover:text-white"
          )}
          aria-current={active === item.id ? "page" : undefined}
        >
          <item.icon className="h-4 w-4 shrink-0" />
          {item.label}
        </button>
      ))}
    </nav>
  );

  return (
    <>
      <div className="flex items-center justify-between border-b border-white/5 px-4 py-4 lg:hidden">
        <Logo iconOnly />
        <button
          onClick={() => setOpen(true)}
          aria-label="Open dashboard menu"
          className="rounded-lg p-2 text-white"
        >
          <Menu className="h-5 w-5" />
        </button>
      </div>

      <aside className="hidden w-64 shrink-0 flex-col border-r border-white/5 bg-navy-dark/40 p-5 lg:flex">
        <div className="mb-8">
          <Logo />
        </div>
        {nav}
        <button
          onClick={() => onChange(DANGER_NAV_ITEM.id)}
          className={cn(
            "mt-4 flex items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-medium transition-colors",
            active === DANGER_NAV_ITEM.id
              ? "bg-red-500/10 text-red-400"
              : "text-red-400/70 hover:bg-red-500/10 hover:text-red-400"
          )}
          aria-current={active === DANGER_NAV_ITEM.id ? "page" : undefined}
        >
          <DANGER_NAV_ITEM.icon className="h-4 w-4 shrink-0" />
          {DANGER_NAV_ITEM.label}
        </button>
        <button
          onClick={handleLogout}
          className="mt-1 flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-white/70 transition-colors hover:bg-white/5 hover:text-white"
        >
          <LogOut className="h-4 w-4" />
          Logout
        </button>
      </aside>

      {open && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-navy-dark/70 backdrop-blur-sm" onClick={() => setOpen(false)} />
          <div className="absolute left-0 top-0 flex h-full w-72 max-w-[85vw] flex-col bg-navy p-5 shadow-2xl">
            <div className="mb-6 flex items-center justify-between">
              <Logo />
              <button onClick={() => setOpen(false)} aria-label="Close dashboard menu" className="rounded-lg p-2 text-white">
                <X className="h-5 w-5" />
              </button>
            </div>
            {nav}
            <button
              onClick={() => {
                onChange(DANGER_NAV_ITEM.id);
                setOpen(false);
              }}
              className={cn(
                "mt-4 flex items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-medium transition-colors",
                active === DANGER_NAV_ITEM.id
                  ? "bg-red-500/10 text-red-400"
                  : "text-red-400/70 hover:bg-red-500/10 hover:text-red-400"
              )}
              aria-current={active === DANGER_NAV_ITEM.id ? "page" : undefined}
            >
              <DANGER_NAV_ITEM.icon className="h-4 w-4 shrink-0" />
              {DANGER_NAV_ITEM.label}
            </button>
            <button
              onClick={handleLogout}
              className="mt-1 flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-white/70 transition-colors hover:bg-white/5 hover:text-white"
            >
              <LogOut className="h-4 w-4" />
              Logout
            </button>
          </div>
        </div>
      )}
    </>
  );
}
