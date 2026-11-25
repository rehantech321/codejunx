"use client";

import Link from "next/link";
import { useStore } from "@/lib/store";

export function FooterPageLinks() {
  const { pages } = useStore();

  return (
    <>
      {pages
        .filter((p) => p.status === "published" && p.showInFooter)
        .map((p) => (
          <li key={p.slug}>
            <Link href={`/${p.slug}`} className="text-sm text-muted-light transition-colors hover:text-teal">
              {p.title}
            </Link>
          </li>
        ))}
    </>
  );
}
