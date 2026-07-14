"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { toast } from "sonner";
import { Download, ShoppingCart, Gift, Clock, Loader2, PartyPopper, LifeBuoy, Copy, Check, LogIn } from "lucide-react";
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
  const { orders, addOrder, updateOrder, incrementProjectDownloads } = useStore();
  const { user } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const [submitting, setSubmitting] = useState(false);
  const [copied, setCopied] = useState(false);

  // Anonymous (guest) sessions don't count as "logged in" — the download
  // link is only ever shown to a real, signed-in account.
  const isLoggedIn = Boolean(user && !user.isAnonymous);

  const requireLogin = () => {
    toast.error("Please sign in to continue", {
      description: "Create a free account or sign in to get this project.",
    });
    router.push(`/login?redirect=${encodeURIComponent(pathname)}`);
  };

  // Free-download flow: link is revealed first, order is created on copy
  const [showFreeDownload, setShowFreeDownload] = useState(false);
  const [pendingCustomer, setPendingCustomer] = useState<{ name: string; email: string } | null>(null);

  const order = orders.find(
    (o) => o.itemSlug === project.slug && (o.type === "purchase" || o.type === "download")
  );
  // A stale order tied to an earlier anonymous session must never let a
  // signed-out visitor skip straight past the sign-in prompt.
  const stage = isLoggedIn ? getStage(order) : 1;
  const hasProfile = Boolean(user && !user.isAnonymous && user.displayName && user.email);

  // The step you're actually viewing can differ from `stage` (real progress,
  // derived from the order) — clicking an already-reached step circle lets
  // you look back at it without losing your place.
  const [viewStage, setViewStage] = useState(stage);
  useEffect(() => {
    setViewStage(stage);
  }, [stage]);

  const steps = [
    project.pricing === "free" ? "Get Project" : `Buy — ${formatPrice(project.price ?? 0)}`,
    "Setup",
    "Done",
  ].map((label, i) => {
    const n = i + 1;
    const state: StepState =
      n === viewStage ? "active" : n < stage || n < viewStage ? "done" : "upcoming";
    return { label, state, clickable: n <= stage };
  });

  const handleStepClick = (index: number) => {
    if (index === 1 || index === 2 || index === 3) {
      if (index <= stage) setViewStage(index);
    }
  };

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
    // This is the moment a real download/purchase actually happens — count
    // it. Best-effort: a failure here shouldn't undo the order that was
    // just created successfully.
    incrementProjectDownloads(project.slug).catch((err) =>
      console.error("Could not increment download count:", err)
    );
  };

  const handleGetProject = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!isLoggedIn) {
      requireLogin();
      return;
    }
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
      await updateOrder(order.id, { setup });
      toast.success("Request received!", {
        description: "Our team will reach out shortly to arrange payment and get you set up.",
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
    // and move straight to the Setup step.
    if (!showFreeDownload) return;

    if (order) {
      // An order already exists (e.g. from earlier testing) — just move on
      setShowFreeDownload(false);
      setPendingCustomer(null);
      setViewStage(2);
      return;
    }

    const name = pendingCustomer?.name ?? (hasProfile ? user!.displayName! : "");
    const email = pendingCustomer?.email ?? (hasProfile ? user!.email! : "");

    setSubmitting(true);
    try {
      await createOrder(name, email);
      setShowFreeDownload(false);
      setPendingCustomer(null);
      // Move to step 2 immediately — don't wait for the store/Firestore
      // listener to sync the new order back into `orders`.
      setViewStage(2);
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
      <StepIndicator steps={steps} onStepClick={handleStepClick} />

      <div className="mt-6">
        {viewStage === 1 && !isLoggedIn && (
          <div className="flex flex-col gap-4">
            <div className="rounded-xl border border-white/10 bg-navy-dark/40 p-4 text-center">
              <p className="text-sm font-medium text-white">Sign in to {project.pricing === "free" ? "download" : "buy"} this project.</p>
              <p className="mt-1 text-xs text-muted-light">
                Downloads and purchases are tied to your account so you can always find them again.
              </p>
            </div>
            <Button size="lg" className="w-full" onClick={requireLogin}>
              <LogIn className="h-4 w-4" />
              Sign In to {project.pricing === "free" ? "Download" : "Buy"}
            </Button>
          </div>
        )}

        {viewStage === 1 && isLoggedIn && order && (
          <div className="rounded-xl border border-white/10 bg-navy-dark/40 p-4 text-center">
            <p className="text-sm font-medium text-white">You&apos;ve already claimed this project.</p>
            <p className="mt-1 text-xs text-muted-light">Your download link is available below.</p>
          </div>
        )}

        {viewStage === 1 && isLoggedIn && !order && (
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

        {viewStage === 2 &&
          (order ? (
            <SetupAssistanceStep onChoose={handleChooseSetup} submitting={submitting} />
          ) : (
            // Order was just created — waiting for the store to sync it back
            <div className="flex flex-col items-center gap-3 rounded-xl border border-white/5 bg-navy-dark/40 p-6 text-center">
              <Loader2 className="h-8 w-8 animate-spin text-teal" />
              <p className="text-xs text-muted-light">Preparing your setup options…</p>
            </div>
          ))}

        {viewStage === 3 && order?.setup && (
          <div className="flex flex-col items-center gap-3 rounded-xl border border-white/5 bg-navy-dark/40 p-6 text-center">
            {order.status === "completed" ? (
              <PartyPopper className="h-8 w-8 text-teal" />
            ) : order.status === "in_progress" ? (
              <Loader2 className="h-8 w-8 animate-spin text-teal" />
            ) : (
              <Clock className="h-8 w-8 text-teal" />
            )}
            <p className="text-sm font-semibold text-white">
              {order.status === "completed"
                ? "All done!"
                : order.status === "in_progress"
                  ? "Our team is on it"
                  : "Request received!"}
            </p>
            <p className="text-xs leading-relaxed text-muted-light">
              {order.status === "completed"
                ? order.setup.method === "remote_session"
                  ? "Your remote setup session is complete. Enjoy!"
                  : `Your project is live on your ${order.setup.deployPlatform} account.`
                : order.setup.method === "remote_session"
                  ? `We'll reach out to confirm your session time and payment for ${order.setup.remoteTool}.`
                  : `We'll reach out to arrange payment and deploy this to your ${order.setup.deployPlatform} account.`}
            </p>
            <Link
              href="/contact"
              className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-teal hover:underline"
            >
              <LifeBuoy className="h-3.5 w-3.5" />
              Need to reach us sooner? Contact support
            </Link>
            {order.status === "completed" && (
              <LinkButton href="/dashboard" variant="outline" size="sm" className="mt-1">
                View in Dashboard
              </LinkButton>
            )}
          </div>
        )}
      </div>

      {/* Persistent download access after step 1 is complete (paid flow, or re-copy later) */}
      {isLoggedIn && order && stage > 1 && project.downloadUrl && (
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

      {isLoggedIn && order && stage > 1 && !project.downloadUrl && (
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