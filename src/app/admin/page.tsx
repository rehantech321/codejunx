"use client";

import { AdminSignIn, AdminDenied } from "@/components/sections/AdminGate";
import { AdminShell } from "@/components/sections/AdminShell";
import { useAuth } from "@/lib/auth-context";

export default function AdminPage() {
  const { user, isAdmin, isAnonymous, loading, logout } = useAuth();

  if (loading) return null;

  if (!user || isAnonymous) return <AdminSignIn />;
  if (!isAdmin) return <AdminDenied email={user.email ?? "This account"} onLogout={logout} />;

  return <AdminShell />;
}
