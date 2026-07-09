import type { Metadata } from "next";
import { AuthLayout } from "@/components/layout/AuthLayout";
import { SignupForm } from "@/components/sections/SignupForm";

export const metadata: Metadata = {
  title: "Create Account",
  description: "Create a free CodeJunx account to download projects, request services, and earn referral rewards.",
};

export default function SignupPage() {
  return (
    <AuthLayout title="Create your account" subtitle="Join CodeJunx and start shipping faster.">
      <SignupForm />
    </AuthLayout>
  );
}
