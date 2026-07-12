"use client";

import { useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import { Download, ShoppingCart, Gift, Clock, Loader2, PartyPopper, CreditCard, LifeBuoy, Copy, Check } from "lucide-react";
import type { Project, SetupRequest } from "@/types";
import { Button, LinkButton } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Card } from "@/components/ui/Card";
import { SetupAssistanceStep } from "@/components/shared/SetupAssistanceStep";
import { StepIndicator, type StepState } from "@/components/shared/StepIndicator";
import { formatPrice } from "@/lib/utils";
import { useStore } from "@/lib/store";
import { useAuth } from "@/lib/auth-context";
import { getStage } from "@/lib/order-stage";

export function ProjectActions({ project }: { project: Project }) {
  const { orders, addOrder, updateOrder } = useStore();
  const { user } = useAuth();
  const [submitting, setSubmitting] = useState(false);
  const [copied, setCopied] = useState(false);

  // Free-download flow: link is revealed first, order is created on copy
  const [showFreeDownload, setShowFreeDownload] = useState(false);
  const [pendingCustomer, setPendingCustomer] = useState<{ name: string; email: string } | null>(null);

  const order = orders.find(
    (o) => o.itemSlug === project.slug && (o.type === "purchase" || o.type === "download")
  );
  const stage = getStage(order);
  const skip = order?.setup?.method === "self_setup";
  const hasProfile = Boolean(user && !user.isAnonymous && user.displayName && user.email);

  const steps = [
    project.pricing === "free" ? "Get Project" : `Buy — ${formatPrice(project.price ?? 0)}`,
    "Setup",
    "Payment",
    "In Progress",
    "Done",
  ].map((label, i) => {
    const n = i + 1;
    let state: StepState = n < stage ? "done" : n === stage ? "active" : "upcoming";
    if ((n === 3 || n === 4) && skip) state = "skipped";
    return { label, state };
  });

  const createOrder = async (name: string, email: string) => {
    await addOrder({
      type: project.pricing === "free" ? "download" : "purchase",
      item: project.title,
      itemSlug: project.slug,
      customerName: name,
      customerEmail: email,
      userId: user?.uid,
      amount: project.pricing === "free" ? 0 : project.price ?? 0,
    });
  };

  const handleGetProject = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const name = hasProfile ? user!.displayName! : String(form.get("name") ?? "");
    const email = hasProfile ? user!.email! : String(form.get("email") ?? "");

    // Free project with a download link: reveal the link first.
    // The order is created (and the step advances) when the user copies it.
    if (project.pricing === "free" && project.downloadUrl) {
      setPendingCustomer({ name, email });
      setShowFreeDownload(true);
      toast.success("Your download link is ready!", {
        description: "Copy the link below to continue to setup.",
      });
      return;
    }

    // Paid projects (or free projects without a link yet): original flow
    setSubmitting(true);
    try {
      await createOrder(name, email);
      toast.success(project.pricing === "free" ? "You're in!" : "Purchase confirmed", {
        description:
          project.pricing === "free"
            ? "Your download link is ready below."
            : `${project.title} — ${formatPrice(project.price ?? 0)}`,
      });
    } catch {
      toast.error("Something went wrong", { description: "Please try again." });
    } finally {
      setSubmitting(false);
    }
  };

  const handleChooseSetup = async (setup: SetupRequest) => {
    if (!order) return;
    setSubmitting(true);
    try {
      if (setup.method === "self_setup") {
        await updateOrder(order.id, { setup, status: "completed" });
        toast.success("You're all set!", { description: "Check the included setup guide to get started." });
      } else {
        await updateOrder(order.id, { setup });
      }
    } catch {
      toast.error("Something went wrong", { description: "Please try again." });
    } finally {
      setSubmitting(false);
    }
  };

  const handlePaySetupFee = async () => {
    if (!order || !order.setup) return;
    setSubmitting(true);
    try {
      await updateOrder(order.id, { setup: { ...order.setup, paid: true } });
      toast.success("Payment received", {
        description: "Our team has been notified and will reach out shortly.",
      });
    } catch {
      toast.error("Something went wrong", { description: "Please try again." });
    } finally {
      setSubmitting(false);
    }
  };

  const copyToClipboard = async (text: string): Promise<boolean> => {
    // Try the modern Clipboard API first
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fallback for contexts where the Clipboard API is blocked (iframes, permissions, non-HTTPS)
      try {
        const el = document.createElement("textarea");
        el.value = text;
        el.style.position = "fixed";
        el.style.opacity = "0";
        document.body.appendChild(el);
        el.focus();
        el.select();
        const ok = document.execCommand("copy");
        document.body.removeChild(el);
        return ok;
      } catch {
        return false;
      }
    }
  };

  const handleCopyDownloadUrl = async () => {
    if (!project.downloadUrl || submitting) return;

    const ok = await copyToClipboard(project.downloadUrl);
    if (ok) {
      setCopied(true);
      toast.success("Download link copied!");
      setTimeout(() => setCopied(false), 2000);
    } else {
      toast.error("Could not copy automatically", {
        description: "Select the link and copy it manually — moving you to the next step.",
      });
    }

    // Free flow: copying the link completes step 1 — create the order
    // so the stepper advances to "Setup". This runs even if the clipboard
    // write was blocked, so the user is never stuck on this step.
    if (!showFreeDownload) return;

    if (order) {
      // An order already exists (e.g. from earlier testing) — just hide the panel
      setShowFreeDownload(false);
      setPendingCustomer(null);
      return;
    }

    const name = pendingCustomer?.name ?? (hasProfile ? user!.displayName! : "");
    const email = pendingCustomer?.email ?? (hasProfile ? user!.email! : "");

    setSubmitting(true);
    try {
      await createOrder(name, email);
      setShowFreeDownload(false);
      setPendingCustomer(null);
    } catch (err) {
      toast.error("Could not move to the next step", {
        description: err instanceof Error ? err.message : "Please try again.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Card hoverGlow={false}>
      <StepIndicator steps={steps} />

      <div className="mt-6">
        {stage === 1 && (
          <div className="flex flex-col gap-4">
            <form key={user?.uid ?? "guest"} onSubmit={handleGetProject} noValidate className="flex flex-col gap-4">
              {!hasProfile && (
                <>
                  <Input
                    id="stage1-name"
                    name="name"
                    label="Full Name"
                    placeholder="Jane Doe"
                    defaultValue={user && !user.isAnonymous ? user.displayName ?? "" : ""}
                    required
                  />
                  <Input
                    id="stage1-email"
                    name="email"
                    type="email"
                    label="Email"
                    placeholder="jane@example.com"
                    defaultValue={user && !user.isAnonymous ? user.email ?? "" : ""}
                    required
                  />
                </>
              )}
              <Button type="submit" size="lg" className="w-full" disabled={submitting || showFreeDownload}>
                {submitting ? (
                  "Processing..."
                ) : project.pricing === "free" ? (
                  <>
                    <Download className="h-4 w-4" />
                    {showFreeDownload ? "Link ready below" : "Download Now — Free"}
                  </>
                ) : (
                  <>
                    <ShoppingCart className="h-4 w-4" />
                    Buy Now — {formatPrice(project.price ?? 0)}
                  </>
                )}
              </Button>
            </form>

            {/* Download link revealed below the button — copying it advances to Setup */}
            {showFreeDownload && project.downloadUrl && (
              <div className="rounded-xl border border-teal/30 bg-teal/5 p-4">
                <p className="text-sm font-medium text-white">Your download is ready</p>
                <p className="mt-0.5 text-xs text-muted-light">{project.title} — source code</p>
                <div className="mt-3 flex items-center gap-2">
                  <div className="min-w-0 flex-1 overflow-hidden rounded-xl border-2 border-dashed border-teal/40 bg-navy-dark/60 px-4 py-3">
                    <p className="truncate text-xs text-teal">{project.downloadUrl}</p>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyDownloadUrl}
                    disabled={submitting}
                    aria-label="Copy download link"
                    className="flex shrink-0 items-center gap-1.5 rounded-xl bg-teal-gradient px-4 py-3 text-xs font-semibold text-navy-dark shadow-teal-glow transition-transform hover:scale-[1.02] disabled:opacity-60"
                  >
                    {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                    {copied ? "Copied" : "Copy"}
                  </button>
                </div>
                <p className="mt-2 text-[11px] text-muted-light">
                  Copy the link to continue — paste it into a new tab to download.
                </p>
              </div>
            )}

            {project.pricing === "paid" && (
              <>
                <div className="flex items-center gap-3 rounded-xl border border-teal/30 bg-teal/5 p-4">
                  <Gift className="h-8 w-8 shrink-0 text-teal" />
                  <div className="flex-1">
                    <p className="text-sm font-medium text-white">Or invite 3 friends to unlock it FREE 🎁</p>
                    <p className="mt-0.5 text-xs text-muted-light">
                      No purchase needed — just share your referral code.
                    </p>
                  </div>
                </div>
                <LinkButton href="/invite" variant="outline" size="md" className="w-full">
                  Invite Friends
                </LinkButton>
              </>
            )}
          </div>
        )}

        {stage === 2 && <SetupAssistanceStep onChoose={handleChooseSetup} submitting={submitting} />}

        {stage === 3 && order?.setup && (
          <div className="flex flex-col gap-4">
            <div className="rounded-xl border border-white/10 bg-navy-dark/60 p-4">
              <p className="text-sm font-medium text-white">
                {order.setup.method === "remote_session" ? "Remote Setup Session" : "Deploy to My Account"}
              </p>
              <p className="mt-1 text-xs text-muted-light">
                {order.setup.method === "remote_session"
                  ? `via ${order.setup.remoteTool}${order.setup.preferredTime ? ` · ${order.setup.preferredTime}` : ""}`
                  : `Platform: ${order.setup.deployPlatform}`}
              </p>
              <p className="mt-3 font-display text-2xl font-bold text-teal">{formatPrice(order.setup.fee ?? 0)}</p>
            </div>
            <Button size="lg" className="w-full" onClick={handlePaySetupFee} disabled={submitting}>
              {submitting ? (
                "Processing..."
              ) : (
                <>
                  <CreditCard className="h-4 w-4" />
                  Pay {formatPrice(order.setup.fee ?? 0)}
                </>
              )}
            </Button>
          </div>
        )}

        {stage === 4 && order?.setup && (
          <div className="flex flex-col items-center gap-3 rounded-xl border border-white/5 bg-navy-dark/40 p-6 text-center">
            {order.status === "in_progress" ? (
              <Loader2 className="h-8 w-8 animate-spin text-teal" />
            ) : (
              <Clock className="h-8 w-8 text-teal" />
            )}
            <p className="text-sm font-semibold text-white">
              {order.status === "in_progress" ? "Our team is on it" : "Waiting to get started"}
            </p>
            <p className="text-xs leading-relaxed text-muted-light">
              {order.setup.method === "remote_session"
                ? "We'll reach out to confirm your session time and connect via " + order.setup.remoteTool + "."
                : `We'll reach out and deploy this to your ${order.setup.deployPlatform} account.`}
            </p>
            <Link
              href="/contact"
              className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-teal hover:underline"
            >
              <LifeBuoy className="h-3.5 w-3.5" />
              Need to reach us sooner? Contact support
            </Link>
          </div>
        )}

        {stage === 5 && order && (
          <div className="flex flex-col items-center gap-3 rounded-xl border border-teal/20 bg-teal/5 p-6 text-center">
            <PartyPopper className="h-8 w-8 text-teal" />
            <p className="text-sm font-semibold text-white">All done!</p>
            <p className="text-xs leading-relaxed text-muted-light">
              {order.setup?.method === "remote_session" && "Your remote setup session is complete. Enjoy!"}
              {order.setup?.method === "deploy_account" &&
                `Your project is live on your ${order.setup.deployPlatform} account.`}
              {(!order.setup || order.setup.method === "self_setup") &&
                "You're ready to go — check the included setup guide anytime."}
            </p>
            <LinkButton href="/dashboard" variant="outline" size="sm" className="mt-2">
              View in Dashboard
            </LinkButton>
          </div>
        )}
      </div>

      {/* Persistent download access after step 1 is complete (paid flow, or re-copy later) */}
      {order && stage > 1 && project.downloadUrl && (
        <div className="mt-5 rounded-xl border border-teal/30 bg-teal/5 p-4">
          <p className="text-sm font-medium text-white">Your download is ready</p>
          <p className="mt-0.5 text-xs text-muted-light">{project.title} — source code</p>
          <div className="mt-3 flex items-center gap-2">
            <div className="min-w-0 flex-1 overflow-hidden rounded-xl border-2 border-dashed border-teal/40 bg-navy-dark/60 px-4 py-3">
              <p className="truncate text-xs text-teal">{project.downloadUrl}</p>
            </div>
            <button
              type="button"
              onClick={handleCopyDownloadUrl}
              aria-label="Copy download link"
              className="flex shrink-0 items-center gap-1.5 rounded-xl bg-teal-gradient px-4 py-3 text-xs font-semibold text-navy-dark shadow-teal-glow transition-transform hover:scale-[1.02]"
            >
              {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
              {copied ? "Copied" : "Copy"}
            </button>
          </div>
          <p className="mt-2 text-[11px] text-muted-light">Paste this link into a new tab to download.</p>
        </div>
      )}

      {order && stage > 1 && !project.downloadUrl && (
        <div className="mt-5 rounded-xl border border-white/10 bg-navy-dark/40 p-4 text-center">
          <p className="text-xs text-muted-light">
            Download link coming shortly — we&apos;ll notify you, or reach out via{" "}
            <Link href="/contact" className="text-teal hover:underline">
              support
            </Link>
            .
          </p>
        </div>
      )}
    </Card>
  );
}