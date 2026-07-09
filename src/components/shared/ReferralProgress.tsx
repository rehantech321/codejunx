"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

export function ReferralProgress({ joined, goal = 3 }: { joined: number; goal?: number }) {
  const pct = Math.min(100, (joined / goal) * 100);

  return (
    <div>
      <div className="mb-2 flex items-center justify-between text-sm">
        <span className="font-medium text-white">
          {Math.min(joined, goal)} of {goal} friends joined
        </span>
        <span className="text-teal">{Math.round(pct)}%</span>
      </div>
      <div className="h-3 w-full overflow-hidden rounded-full bg-navy-dark">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="h-full rounded-full bg-teal-gradient"
        />
      </div>
      <div className="mt-3 flex items-center gap-2">
        {Array.from({ length: goal }).map((_, i) => (
          <div
            key={i}
            className={cn(
              "flex h-8 w-8 items-center justify-center rounded-full border text-xs font-semibold transition-colors",
              i < joined
                ? "border-teal bg-teal/15 text-teal"
                : "border-white/10 bg-navy-dark text-muted"
            )}
          >
            {i < joined ? <Check className="h-4 w-4" /> : i + 1}
          </div>
        ))}
      </div>
    </div>
  );
}
