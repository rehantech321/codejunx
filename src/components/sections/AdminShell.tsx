"use client";

import { useEffect, useState } from "react";
import { AdminSidebar, type AdminTab } from "@/components/layout/AdminSidebar";
import { AdminOverview } from "./AdminOverview";
import { AdminProjectsPanel } from "./AdminProjectsPanel";
import { AdminServicesPanel } from "./AdminServicesPanel";
import { AdminTeamPanel } from "./AdminTeamPanel";
import { AdminBlogPanel } from "./AdminBlogPanel";
import { AdminPagesPanel } from "./AdminPagesPanel";
import { AdminOrdersPanel } from "./AdminOrdersPanel";
import { AdminMessagesPanel } from "./AdminMessagesPanel";
import { useAuth } from "@/lib/auth-context";
import { subscribeToChats } from "@/lib/chat";
import type { Chat } from "@/types";

const TITLES: Record<AdminTab, string> = {
  overview: "Overview",
  projects: "Projects",
  services: "Services",
  team: "Team",
  blog: "Blog",
  pages: "Pages",
  orders: "Orders",
  messages: "Messages",
};

export function AdminShell() {
  const [tab, setTab] = useState<AdminTab>("overview");
  const [chats, setChats] = useState<Chat[]>([]);
  const { logout } = useAuth();

  useEffect(() => {
    const unsub = subscribeToChats(setChats);
    return unsub;
  }, []);

  const unreadMessages = chats.filter((c) => c.unreadByAdmin).length;

  return (
    <div className="flex min-h-[calc(100vh-4rem)]">
      <AdminSidebar active={tab} onChange={setTab} onLogout={logout} unreadCount={unreadMessages} />
      {/* min-w-0: a flex child defaults to `min-width: auto`, so any wide
          panel content (long tables, a pager) would stretch this column past
          the viewport and push the whole page sideways instead of being
          contained. */}
      <div className="min-w-0 flex-1 px-4 py-8 sm:px-6 lg:px-10 lg:py-10">
        <h1 className="font-display text-2xl font-bold text-heading">{TITLES[tab]}</h1>
        <div className="mt-6">
          {tab === "overview" && <AdminOverview />}
          {tab === "projects" && <AdminProjectsPanel />}
          {tab === "services" && <AdminServicesPanel />}
          {tab === "team" && <AdminTeamPanel />}
          {tab === "blog" && <AdminBlogPanel />}
          {tab === "pages" && <AdminPagesPanel />}
          {tab === "orders" && <AdminOrdersPanel />}
          {tab === "messages" && <AdminMessagesPanel chats={chats} />}
        </div>
      </div>
    </div>
  );
}
