"use client";

import { useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { GoogleIcon } from "@/components/shared/GoogleIcon";

export function SignupForm() {
  const [errors, setErrors] = useState<{ name?: string; email?: string; password?: string }>({});
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const name = String(form.get("name") ?? "");
    const email = String(form.get("email") ?? "");
    const password = String(form.get("password") ?? "");
    const nextErrors: typeof errors = {};
    if (name.trim().length < 2) nextErrors.name = "Enter your full name";
    if (!/^\S+@\S+\.\S+$/.test(email)) nextErrors.email = "Enter a valid email address";
    if (password.length < 6) nextErrors.password = "Password must be at least 6 characters";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;

    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      toast.success("Account created!", { description: "Welcome to CodeJunx — let's ship something." });
    }, 800);
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
      <Input id="signup-name" name="name" label="Full Name" placeholder="Jane Doe" error={errors.name} required />
      <Input id="signup-email" name="email" type="email" label="Email" placeholder="you@example.com" error={errors.email} required />
      <Input
        id="signup-password"
        name="password"
        type="password"
        label="Password"
        placeholder="••••••••"
        error={errors.password}
        required
      />
      <Input id="signup-referral" name="referral" label="Referral Code (optional)" placeholder="e.g. REHAN-JX482" />

      <Button type="submit" size="lg" className="w-full" disabled={submitting}>
        {submitting ? "Creating account..." : "Create Account"}
      </Button>

      <div className="my-2 flex items-center gap-3">
        <span className="h-px flex-1 bg-white/10" />
        <span className="text-xs text-muted">or</span>
        <span className="h-px flex-1 bg-white/10" />
      </div>

      <button
        type="button"
        onClick={() => toast("Google sign-up is coming soon")}
        className="flex w-full items-center justify-center gap-2 rounded-full border border-white/10 bg-navy-dark/60 px-6 py-3 text-sm font-medium text-white transition-colors hover:border-teal/40"
      >
        <GoogleIcon className="h-4 w-4" />
        Continue with Google
      </button>

      <p className="mt-4 text-center text-sm text-muted-light">
        Already have an account?{" "}
        <Link href="/login" className="font-medium text-teal hover:underline">
          Sign in
        </Link>
      </p>
    </form>
  );
}
