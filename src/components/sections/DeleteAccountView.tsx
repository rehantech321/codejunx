"use client";

import { useState } from "react";
import { toast } from "sonner";
import { LogIn, ShieldAlert } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Button, LinkButton } from "@/components/ui/Button";
import { useStore } from "@/lib/store";
import { useAuth } from "@/lib/auth-context";

export function DeleteAccountView() {
  const { user, isAnonymous, loading } = useAuth();
  const { orders, addOrder } = useStore();
  const [submitting, setSubmitting] = useState(false);

  if (loading) return null;

  if (!user || isAnonymous) {
    return (
      <div className="flex min-h-[calc(100vh-4rem)] flex-col items-center justify-center gap-4 px-4 text-center">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal/10 text-teal">
          <LogIn className="h-6 w-6" />
        </div>
        <h1 className="font-display text-xl font-bold text-heading">Sign in to request account deletion</h1>
        <p className="max-w-sm text-sm text-muted-light">
          We need to verify you own this account before processing a deletion request.
        </p>
        <LinkButton href="/login" className="mt-2">
          Sign In
        </LinkButton>
      </div>
    );
  }

  const pendingDeletion = orders.find(
    (o) => o.type === "account_deletion" && (o.status === "pending" || o.status === "in_progress")
  );

  return (
    <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center px-4 py-16">
      <Card hoverGlow={false} className="w-full max-w-lg border-red-500/20">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-red-500/10 text-red-400">
            <ShieldAlert className="h-5 w-5" />
          </div>
          <h1 className="font-display text-lg font-semibold text-heading">Delete My Account</h1>
        </div>

        {pendingDeletion ? (
          <div className="mt-6 rounded-xl border border-amber-500/20 bg-amber-500/5 p-4">
            <p className="text-sm text-white/85">
              Your deletion request was submitted on {pendingDeletion.date} and is currently{" "}
              <span className="font-medium capitalize">{pendingDeletion.status.replace("_", " ")}</span>. Our
              team will process it and confirm by email once it&apos;s handled.
            </p>
          </div>
        ) : (
          <form
            className="mt-6 flex flex-col gap-4"
            onSubmit={async (e) => {
              e.preventDefault();
              if (!user) return;
              const form = new FormData(e.currentTarget as HTMLFormElement);
              const reason = String(form.get("reason") ?? "").trim();
              const confirmText = String(form.get("confirm") ?? "").trim();
              if (confirmText.toUpperCase() !== "DELETE") {
                toast.error('Type "DELETE" to confirm.');
                return;
              }
              setSubmitting(true);
              try {
                await addOrder({
                  type: "account_deletion",
                  item: "Account Deletion Request",
                  customerName: user.displayName || "—",
                  customerEmail: user.email || "—",
                  userId: user.uid,
                  details: reason || undefined,
                });
                toast.success("Deletion request submitted — we'll process it shortly.");
                (e.currentTarget as HTMLFormElement).reset();
              } catch {
                toast.error("Could not submit request. Please try again.");
              } finally {
                setSubmitting(false);
              }
            }}
          >
            <p className="text-sm text-muted-light">
              This permanently deletes your account, orders, and download history. It cannot be undone. Submit
              a request below and our team will process it within a few business days.
            </p>
            <label className="flex flex-col gap-1.5 text-sm font-medium text-white/80">
              Reason (optional)
              <textarea
                name="reason"
                rows={3}
                placeholder="Let us know why you're leaving (optional)"
                className="rounded-xl border border-white/10 bg-navy-dark/60 px-4 py-3 text-sm text-white placeholder:text-muted focus:border-teal/40 focus:outline-none"
              />
            </label>
            <Input id="delete-confirm" name="confirm" label='Type "DELETE" to confirm' placeholder="DELETE" required />
            <Button type="submit" variant="danger" className="mt-2 w-full" disabled={submitting}>
              {submitting ? "Submitting..." : "Request Account Deletion"}
            </Button>
          </form>
        )}
      </Card>
    </div>
  );
}
