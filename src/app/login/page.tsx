import type { Metadata } from "next";
import { Suspense } from "react";
import { AuthLayout } from "@/components/layout/AuthLayout";
import { LoginForm } from "@/components/sections/LoginForm";
import { SITE_URL } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Sign In | CodeJunx",
  description: "Sign in to your CodeJunx account to access downloads, purchases, and referral rewards.",
  alternates: { canonical: `${SITE_URL}/login` },
};

export default function LoginPage() {
  return (
    <AuthLayout title="Welcome back" subtitle="Sign in to continue to your dashboard.">
      <Suspense fallback={null}>
        <LoginForm />
      </Suspense>
    </AuthLayout>
  );
}
