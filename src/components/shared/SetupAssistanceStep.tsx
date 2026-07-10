"use client";

import { useState } from "react";
import { Monitor, CloudUpload, SkipForward, ArrowRight } from "lucide-react";
import type { DeployPlatform, RemoteTool, SetupMethod, SetupRequest } from "@/types";
import { Button } from "@/components/ui/Button";
import { Input, Select, Textarea } from "@/components/ui/Input";
import { REMOTE_TOOLS, DEPLOY_PLATFORMS, SETUP_FEES } from "@/lib/constants";
import { cn, formatPrice } from "@/lib/utils";

const OPTIONS: {
  value: SetupMethod;
  title: string;
  description: string;
  icon: typeof Monitor;
  priceLabel: string;
}[] = [
  {
    value: "remote_session",
    title: "Remote Setup Session",
    description: "We'll set it up live on your system via AnyDesk or Zoom.",
    icon: Monitor,
    priceLabel: formatPrice(SETUP_FEES.remote_session),
  },
  {
    value: "deploy_account",
    title: "Deploy to My Account",
    description: "We'll deploy it straight to your Vercel, Netlify, or Hostinger account.",
    icon: CloudUpload,
    priceLabel: formatPrice(SETUP_FEES.deploy_account),
  },
  {
    value: "self_setup",
    title: "I'll Set It Up Myself",
    description: "Skip this — I've got the setup guide, thanks.",
    icon: SkipForward,
    priceLabel: "Free",
  },
];

export function SetupAssistanceStep({
  onChoose,
  submitting,
}: {
  onChoose: (setup: SetupRequest) => void;
  submitting: boolean;
}) {
  const [method, setMethod] = useState<SetupMethod | null>(null);
  const [remoteTool, setRemoteTool] = useState<RemoteTool>(REMOTE_TOOLS[0]);
  const [deployPlatform, setDeployPlatform] = useState<DeployPlatform>(DEPLOY_PLATFORMS[0]);
  const [preferredTime, setPreferredTime] = useState("");
  const [notes, setNotes] = useState("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!method) return;
    onChoose({
      method,
      remoteTool: method === "remote_session" ? remoteTool : undefined,
      deployPlatform: method === "deploy_account" ? deployPlatform : undefined,
      preferredTime: method === "remote_session" ? preferredTime.trim() || undefined : undefined,
      notes: notes.trim() || undefined,
      fee: method === "self_setup" ? undefined : SETUP_FEES[method],
    });
  };

  const submitLabel =
    method === "remote_session"
      ? `Continue to Payment — ${formatPrice(SETUP_FEES.remote_session)}`
      : method === "deploy_account"
        ? `Continue to Payment — ${formatPrice(SETUP_FEES.deploy_account)}`
        : "Finish — Free";

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
      <div>
        <p className="text-sm font-medium text-white">Need help getting it running?</p>
        <p className="mt-1 text-xs text-muted-light">Optional add-on — pick one, or skip if you&apos;ve got this.</p>
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        {OPTIONS.map((opt) => (
          <button
            key={opt.value}
            type="button"
            onClick={() => setMethod(opt.value)}
            className={cn(
              "flex flex-col items-start gap-2 rounded-xl border p-4 text-left transition-colors",
              method === opt.value
                ? "border-teal bg-teal/10"
                : "border-white/10 bg-navy-dark/40 hover:border-teal/40"
            )}
          >
            <div className="flex w-full items-start justify-between">
              <opt.icon className={cn("h-5 w-5", method === opt.value ? "text-teal" : "text-muted-light")} />
              <span
                className={cn(
                  "rounded-full px-2 py-0.5 text-[10px] font-semibold",
                  opt.value === "self_setup" ? "bg-emerald-500/15 text-emerald-400" : "bg-teal/15 text-teal"
                )}
              >
                {opt.priceLabel}
              </span>
            </div>
            <span className="text-xs font-semibold text-white">{opt.title}</span>
            <span className="text-[11px] leading-snug text-muted-light">{opt.description}</span>
          </button>
        ))}
      </div>

      {method === "remote_session" && (
        <div className="flex flex-col gap-4 rounded-xl border border-white/5 bg-navy-dark/40 p-4">
          <Select
            id="setup-remote-tool"
            label="Preferred Tool"
            value={remoteTool}
            onChange={(e) => setRemoteTool(e.target.value as RemoteTool)}
          >
            {REMOTE_TOOLS.map((tool) => (
              <option key={tool} value={tool}>
                {tool}
              </option>
            ))}
          </Select>
          <Input
            id="setup-preferred-time"
            label="Preferred Date & Time"
            placeholder="e.g. Tomorrow, 5 PM IST"
            value={preferredTime}
            onChange={(e) => setPreferredTime(e.target.value)}
          />
          <Textarea
            id="setup-notes"
            label="Notes for our team (optional)"
            placeholder="Your AnyDesk ID, timezone, OS, anything we should know..."
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
          />
        </div>
      )}

      {method === "deploy_account" && (
        <div className="flex flex-col gap-4 rounded-xl border border-white/5 bg-navy-dark/40 p-4">
          <Select
            id="setup-deploy-platform"
            label="Deploy To"
            value={deployPlatform}
            onChange={(e) => setDeployPlatform(e.target.value as DeployPlatform)}
          >
            {DEPLOY_PLATFORMS.map((platform) => (
              <option key={platform} value={platform}>
                {platform}
              </option>
            ))}
          </Select>
          <Textarea
            id="setup-deploy-notes"
            label="Account details / notes (optional)"
            placeholder="Your account email, team name, custom domain..."
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
          />
        </div>
      )}

      <Button type="submit" size="lg" className="w-full group" disabled={!method || submitting}>
        {submitting ? "Submitting..." : submitLabel}
        {!submitting && <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />}
      </Button>
    </form>
  );
}
