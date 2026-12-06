"use client";

import Image from "next/image";
import { useState } from "react";
import { cn, shouldBypassImageOptimizer } from "@/lib/utils";

/**
 * Renders a real avatar image whenever one exists, and only falls back to
 * initials when there is genuinely nothing to show (empty/blank `src`) or the
 * file actually fails to load.
 *
 * The old behaviour showed initials even for avatars that DID have an image:
 * the stored `/avatars/*.svg` files were routed through `/_next/image`, which
 * serves SVGs under a `sandbox` CSP that browsers will not paint in an `<img>`
 * — a silent blank. `shouldBypassImageOptimizer` sends those straight from
 * `/public` instead. See its doc comment for the details.
 */
export function Avatar({
  src,
  name,
  size = 56,
  className,
}: {
  src?: string | null;
  name: string;
  size?: number;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);
  const trimmed = (src ?? "").trim();
  const hasImage = trimmed.length > 0 && !failed;

  if (!hasImage) {
    const initials = name
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase() ?? "")
      .join("");

    return (
      <span
        aria-hidden="true"
        style={{ width: size, height: size, fontSize: size * 0.36 }}
        className={cn(
          "inline-flex shrink-0 items-center justify-center rounded-full border border-teal/25 bg-teal/15 font-display font-semibold text-teal",
          className
        )}
      >
        {initials || "?"}
      </span>
    );
  }

  return (
    <Image
      src={trimmed}
      alt={name}
      width={size}
      height={size}
      unoptimized={shouldBypassImageOptimizer(trimmed)}
      onError={() => setFailed(true)}
      style={{ width: size, height: size }}
      className={cn("shrink-0 rounded-full border border-teal/25 object-cover", className)}
    />
  );
}
