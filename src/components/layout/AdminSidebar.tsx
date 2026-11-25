"use client";

import { useState } from "react";
import {
  LayoutDashboard,
  PackagePlus,
  Wrench,
  ClipboardList,
  MessagesSquare,
  Newspaper,
  LogOut,
  Menu,
  X,
  ShieldCheck,
  Users,
  FileText,
} from "lucide-react";
import { Logo } from "./Logo";
import { cn } from "@/lib/utils";

export type AdminTab = "overview" | "projects" | "services" | "team" | "blog" | "pages" | "orders" | "messages";

const NAV_ITEMS: { id: AdminTab; label: string; icon: typeof LayoutDashboard }[] = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "projects", label: "Projects", icon: PackagePlus },
  { id: "services", label: "Services", icon: Wrench },
  { id: "team", label: "Team", icon: Users },
  { id: "blog", label: "Blog", icon: Newspaper },
  { id: "pages", label: "Pages", icon: FileText },
  { id: "orders", label: "Orders", icon: ClipboardList },
  { id: "messages", label: "Messages", icon: MessagesSquare },
];

export function AdminSidebar({
  active,
  onChange,
  onLogout,
  unreadCount = 0,
}: {
  active: AdminTab;
  onChange: (tab: AdminTab) => void;
  onLogout: () => void;
  unreadCount?: number;
}) {
  const [open, setOpen] = useState(false);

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
            active === item.id ? "bg-teal/10 text-teal" : "text-white/70 hover:bg-white/5 hover:text-white"
          )}
          aria-current={active === item.id ? "page" : undefined}
        >
          <item.icon className="h-4 w-4 shrink-0" />
          {item.label}
          {item.id === "messages" && unreadCount > 0 && (
            <span className="ml-auto flex h-5 min-w-5 items-center justify-center rounded-full bg-red-500 px-1.5 text-[10px] font-bold text-white">
              {unreadCount}
            </span>
          )}
        </button>
      ))}
    </nav>
  );

  return (
    <>
      <div className="flex items-center justify-between border-b border-white/5 px-4 py-4 lg:hidden">
        <div className="flex items-center gap-2">
          <Logo iconOnly />
          <span className="rounded-full bg-teal/15 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-teal">
            Admin
          </span>
        </div>
        <button onClick={() => setOpen(true)} aria-label="Open admin menu" className="rounded-lg p-2 text-white">
          <Menu className="h-5 w-5" />
        </button>
      </div>

      <aside className="hidden w-64 shrink-0 flex-col border-r border-white/5 bg-navy-dark/40 p-5 lg:flex">
        <div className="mb-2 flex items-center gap-2">
          <Logo />
        </div>
        <div className="mb-6 flex items-center gap-1.5 text-xs font-medium text-teal">
          <ShieldCheck className="h-3.5 w-3.5" />
          Admin Panel
        </div>
        {nav}
        <button
          onClick={onLogout}
          className="mt-4 flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-red-400/90 transition-colors hover:bg-red-500/10"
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
              <button onClick={() => setOpen(false)} aria-label="Close admin menu" className="rounded-lg p-2 text-white">
                <X className="h-5 w-5" />
              </button>
            </div>
            {nav}
            <button
              onClick={() => {
                onLogout();
                setOpen(false);
              }}
              className="mt-4 flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-red-400/90 transition-colors hover:bg-red-500/10"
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
