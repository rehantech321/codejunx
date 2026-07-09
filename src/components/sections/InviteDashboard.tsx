"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Copy, Check, Share2, Gift, Users, Unlock } from "lucide-react";
import { SocialIcon } from "@/components/shared/SocialIcon";
import { ReferralProgress } from "@/components/shared/ReferralProgress";
import { Card } from "@/components/ui/Card";

const REFERRAL_CODE = "REHAN-JX482";
const JOINED = 2;
const GOAL = 3;

const referralHistory = [
  { name: "Sophia Lee", date: "2026-06-28", status: "Joined" },
  { name: "Kabir Singh", date: "2026-06-30", status: "Joined" },
  { name: "Pending invite", date: "—", status: "Pending" },
];

const rewards = [
  { icon: Unlock, title: "1 free premium project", desc: "Every 3 friends who join with your code" },
  { icon: Gift, title: "Bonus templates", desc: "Unlocked at 10 total referrals" },
  { icon: Users, title: "Community badge", desc: "Shown on your public profile" },
];

export function InviteDashboard() {
  const [copied, setCopied] = useState(false);

  const copyCode = async () => {
    try {
      await navigator.clipboard.writeText(REFERRAL_CODE);
      setCopied(true);
      toast.success("Referral code copied!");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Could not copy code");
    }
  };

  const shareMessage = `Join CodeJunx and get free developer projects — use my code ${REFERRAL_CODE} 🚀`;
  const shareUrl = "https://codejunx.dev/signup";

  const shareLinks = [
    {
      name: "whatsapp" as const,
      label: "WhatsApp",
      href: `https://wa.me/?text=${encodeURIComponent(`${shareMessage} ${shareUrl}`)}`,
    },
    {
      name: "telegram" as const,
      label: "Telegram",
      href: `https://t.me/share/url?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(shareMessage)}`,
    },
    {
      name: "twitter" as const,
      label: "X / Twitter",
      href: `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareMessage)}&url=${encodeURIComponent(shareUrl)}`,
    },
  ];

  const nativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({ title: "CodeJunx", text: shareMessage, url: shareUrl });
      } catch {
        /* user cancelled */
      }
    } else {
      copyCode();
    }
  };

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
      <div className="lg:col-span-2 space-y-8">
        <Card hoverGlow={false}>
          <p className="text-sm font-medium text-white/80">Your referral code</p>
          <div className="mt-3 flex flex-wrap items-center gap-3">
            <div className="flex-1 rounded-xl border-2 border-dashed border-teal/40 bg-navy-dark/60 px-5 py-4">
              <span className="font-display text-xl font-bold tracking-widest text-teal">{REFERRAL_CODE}</span>
            </div>
            <button
              onClick={copyCode}
              aria-label="Copy referral code"
              className="flex items-center gap-2 rounded-xl bg-teal-gradient px-5 py-4 text-sm font-semibold text-navy-dark shadow-teal-glow transition-transform hover:scale-[1.02]"
            >
              {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
              {copied ? "Copied" : "Copy"}
            </button>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            {shareLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-sm text-white/80 transition-colors hover:border-teal/50 hover:text-teal"
              >
                <SocialIcon name={link.name} className="h-4 w-4" />
                {link.label}
              </a>
            ))}
            <button
              onClick={nativeShare}
              className="flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-sm text-white/80 transition-colors hover:border-teal/50 hover:text-teal"
            >
              <Share2 className="h-4 w-4" />
              Share
            </button>
          </div>
        </Card>

        <Card hoverGlow={false}>
          <p className="text-sm font-medium text-white/80">Progress to next unlock</p>
          <div className="mt-4">
            <ReferralProgress joined={JOINED} goal={GOAL} />
          </div>
        </Card>

        <Card hoverGlow={false}>
          <p className="text-sm font-medium text-white/80">Referral history</p>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[420px] text-left text-sm">
              <thead>
                <tr className="border-b border-white/5 text-xs uppercase tracking-wide text-muted">
                  <th className="pb-3 pr-4 font-medium">Name</th>
                  <th className="pb-3 pr-4 font-medium">Date</th>
                  <th className="pb-3 font-medium">Status</th>
                </tr>
              </thead>
              <tbody>
                {referralHistory.map((entry) => (
                  <tr key={entry.name} className="border-b border-white/5 last:border-0">
                    <td className="py-3 pr-4 text-white/85">{entry.name}</td>
                    <td className="py-3 pr-4 text-muted-light">{entry.date}</td>
                    <td className="py-3">
                      <span
                        className={
                          entry.status === "Joined"
                            ? "rounded-full bg-emerald-500/15 px-2.5 py-1 text-xs font-medium text-emerald-400"
                            : "rounded-full bg-white/5 px-2.5 py-1 text-xs font-medium text-muted-light"
                        }
                      >
                        {entry.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>

      <div className="space-y-4">
        <p className="text-sm font-medium text-white/80">Rewards</p>
        {rewards.map((reward) => (
          <Card key={reward.title} hoverGlow={false} className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal/10 text-teal">
              <reward.icon className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-semibold text-white">{reward.title}</p>
              <p className="mt-0.5 text-xs text-muted-light">{reward.desc}</p>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
