import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

export function Logo({
  className,
  iconOnly = false,
  priority = false,
}: {
  className?: string;
  iconOnly?: boolean;
  priority?: boolean;
}) {
  return (
    <Link href="/" className={cn("group flex items-center gap-2.5", className)} aria-label="CodeJunx home">
      <Image
        src="/logo-mark.svg"
        alt=""
        width={40}
        height={40}
        className="h-9 w-9 shrink-0 transition-transform duration-300 group-hover:scale-105"
        priority={priority}
      />
      {!iconOnly && (
        <span className="font-display text-xl font-bold tracking-wider text-white">
          CODE<span className="text-teal">JUNX</span>
        </span>
      )}
    </Link>
  );
}
