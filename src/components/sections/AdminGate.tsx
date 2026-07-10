"use client";

import { useState } from "react";
import { KeyRound } from "lucide-react";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { Logo } from "@/components/layout/Logo";
import { ADMIN_PASSCODE, setAdminAuthed } from "@/lib/admin-auth";

export function AdminGate({ onAuthed }: { onAuthed: () => void }) {
  const [passcode, setPasscode] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (passcode === ADMIN_PASSCODE) {
      setAdminAuthed(true);
      onAuthed();
    } else {
      setError("Incorrect passcode. Try again.");
    }
  };

  return (
    <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center px-4">
      <div className="w-full max-w-sm rounded-2xl border border-white/5 bg-surface p-8 text-center">
        <div className="flex justify-center">
          <Logo iconOnly />
        </div>
        <div className="mt-4 flex justify-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal/10 text-teal">
            <KeyRound className="h-6 w-6" />
          </div>
        </div>
        <h1 className="mt-4 font-display text-xl font-bold text-white">Admin Access</h1>
        <p className="mt-2 text-sm text-muted-light">Enter the admin passcode to continue.</p>

        <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4 text-left">
          <Input
            id="admin-passcode"
            type="password"
            label="Passcode"
            value={passcode}
            onChange={(e) => {
              setPasscode(e.target.value);
              setError("");
            }}
            error={error}
            placeholder="••••••••"
            autoFocus
            required
          />
          <Button type="submit" size="lg" className="w-full">
            Enter Admin Panel
          </Button>
        </form>
      </div>
    </div>
  );
}
