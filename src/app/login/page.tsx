import type { Metadata } from "next";
import { AuthLayout } from "@/components/layout/AuthLayout";
import { LoginForm } from "@/components/sections/LoginForm";

export const metadata: Metadata = {
  title: "Sign In",
  description: "Sign in to your CodeJunx account to access downloads, purchases, and referral rewards.",
};

export default function LoginPage() {
  return (
    <AuthLayout title="Welcome back" subtitle="Sign in to continue to your dashboard.">
      <LoginForm />
    </AuthLayout>
  );
}
