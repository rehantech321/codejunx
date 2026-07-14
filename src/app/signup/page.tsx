import type { Metadata } from "next";
import { Suspense } from "react";
import { AuthLayout } from "@/components/layout/AuthLayout";
import { SignupForm } from "@/components/sections/SignupForm";
import { SITE_URL } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Create Free Account | CodeJunx",
  description: "Create a free CodeJunx account to download projects, request services, and earn referral rewards.",
  alternates: { canonical: `${SITE_URL}/signup` },
};

export default function SignupPage() {
  return (
    <AuthLayout title="Create your account" subtitle="Join CodeJunx and start shipping faster.">
      <Suspense fallback={null}>
        <SignupForm />
      </Suspense>
    </AuthLayout>
  );
}
