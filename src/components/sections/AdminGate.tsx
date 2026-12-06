"use client";

import { useState } from "react";
import { KeyRound, ShieldAlert } from "lucide-react";
import { toast } from "sonner";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { GoogleIcon } from "@/components/shared/GoogleIcon";
import { Logo } from "@/components/layout/Logo";
import { useAuth } from "@/lib/auth-context";
import { getAuthErrorMessage } from "@/lib/utils";

export function AdminSignIn() {
  const { signIn, signInWithGoogle } = useAuth();
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
  const [submitting, setSubmitting] = useState(false);
  const [googleSubmitting, setGoogleSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const email = String(form.get("email") ?? "");
    const password = String(form.get("password") ?? "");
    const nextErrors: typeof errors = {};
    if (!/^\S+@\S+\.\S+$/.test(email)) nextErrors.email = "Enter a valid email address";
    if (password.length < 6) nextErrors.password = "Password must be at least 6 characters";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;

    setSubmitting(true);
    try {
      await signIn(email, password);
    } catch (error) {
      toast.error(getAuthErrorMessage(error));
    } finally {
      setSubmitting(false);
    }
  };

  const handleGoogle = async () => {
    setGoogleSubmitting(true);
    try {
      await signInWithGoogle();
    } catch (error) {
      toast.error(getAuthErrorMessage(error));
    } finally {
      setGoogleSubmitting(false);
    }
  };

  return (
    <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center px-4">
      <div className="w-full max-w-sm rounded-2xl border border-white/8 bg-surface p-8 text-center">
        <div className="flex justify-center">
          <Logo iconOnly />
        </div>
        <div className="mt-4 flex justify-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal/10 text-teal">
            <KeyRound className="h-6 w-6" />
          </div>
        </div>
        <h1 className="mt-4 font-display text-xl font-bold text-heading">Admin Access</h1>
        <p className="mt-2 text-sm text-muted-light">Sign in with an admin account to continue.</p>

        <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4 text-left">
          <Input
            id="admin-email"
            type="email"
            name="email"
            label="Email"
            placeholder="you@example.com"
            error={errors.email}
            autoFocus
            required
          />
          <Input
            id="admin-password"
            type="password"
            name="password"
            label="Password"
            placeholder="••••••••"
            error={errors.password}
            required
          />
          <Button type="submit" size="lg" className="w-full" disabled={submitting}>
            {submitting ? "Signing in..." : "Sign In"}
          </Button>
        </form>

        <div className="my-4 flex items-center gap-3">
          <span className="h-px flex-1 bg-white/10" />
          <span className="text-xs text-muted">or</span>
          <span className="h-px flex-1 bg-white/10" />
        </div>

        <button
          type="button"
          onClick={handleGoogle}
          disabled={googleSubmitting}
          className="flex w-full items-center justify-center gap-2 rounded-full border border-white/10 bg-navy-dark/60 px-6 py-3 text-sm font-medium text-white transition-colors hover:border-teal/40 disabled:opacity-50"
        >
          <GoogleIcon className="h-4 w-4" />
          {googleSubmitting ? "Signing in..." : "Continue with Google"}
        </button>
      </div>
    </div>
  );
}

export function AdminDenied({ email, onLogout }: { email: string; onLogout: () => void }) {
  return (
    <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center px-4">
      <div className="w-full max-w-sm rounded-2xl border border-white/8 bg-surface p-8 text-center">
        <div className="flex justify-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-red-500/10 text-red-400">
            <ShieldAlert className="h-6 w-6" />
          </div>
        </div>
        <h1 className="mt-4 font-display text-xl font-bold text-heading">Access Denied</h1>
        <p className="mt-2 text-sm text-muted-light">
          <span className="text-white/80">{email}</span> doesn&apos;t have admin access on this account.
        </p>
        <Button variant="outline" size="md" className="mt-6 w-full" onClick={onLogout}>
          Sign in with a different account
        </Button>
      </div>
    </div>
  );
}
