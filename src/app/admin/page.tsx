"use client";

import { useEffect, useState } from "react";
import { AdminGate } from "@/components/sections/AdminGate";
import { AdminShell } from "@/components/sections/AdminShell";
import { isAdminAuthed } from "@/lib/admin-auth";

export default function AdminPage() {
  const [authed, setAuthed] = useState(false);
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    setAuthed(isAdminAuthed());
    setChecked(true);
  }, []);

  if (!checked) return null;

  return authed ? <AdminShell onLogout={() => setAuthed(false)} /> : <AdminGate onAuthed={() => setAuthed(true)} />;
}
