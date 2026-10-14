"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "sonner";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { GoogleIcon } from "@/components/shared/GoogleIcon";
import { useAuth } from "@/lib/auth-context";
import { getAuthErrorMessage } from "@/lib/utils";

// Only ever follow an internal path — a `redirect` param pointing anywhere
// else (a different origin, or `//evil.com`) is not something we redirect to.
function safeRedirect(value: string | null): string {
  if (value && value.startsWith("/") && !value.startsWith("//")) return value;
  return "/dashboard";
}

export function LoginForm() {
  const { user, isAnonymous, loading, signIn, signInWithGoogle } = useAuth();
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectTo = safeRedirect(searchParams.get("redirect"));
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
  const [submitting, setSubmitting] = useState(false);
  const [googleSubmitting, setGoogleSubmitting] = useState(false);

  useEffect(() => {
    if (!loading && user && !isAnonymous) {
      router.replace("/dashboard");
    }
  }, [isAnonymous, loading, router, user]);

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
      toast.success("Signed in successfully", { description: "Welcome back to CodeJunx." });
      router.push(redirectTo);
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
      toast.success("Signed in with Google");
      router.push(redirectTo);
    } catch (error) {
      toast.error(getAuthErrorMessage(error));
    } finally {
      setGoogleSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
      <Input id="login-email" name="email" type="email" label="Email" placeholder="you@example.com" error={errors.email} required />
      <Input
        id="login-password"
        name="password"
        type="password"
        label="Password"
        placeholder="••••••••"
        error={errors.password}
        required
      />
      <div className="flex justify-end">
        <Link href="#" className="text-xs font-medium text-teal hover:underline">
          Forgot password?
        </Link>
      </div>
      <Button type="submit" size="lg" className="w-full" disabled={submitting}>
        {submitting ? "Signing in..." : "Sign In"}
      </Button>

      <div className="my-2 flex items-center gap-3">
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

      <p className="mt-4 text-center text-sm text-muted-light">
        Don&apos;t have an account?{" "}
        <Link
          href={redirectTo === "/dashboard" ? "/signup" : `/signup?redirect=${encodeURIComponent(redirectTo)}`}
          className="font-medium text-teal hover:underline"
        >
          Create one
        </Link>
      </p>
    </form>
  );
}
