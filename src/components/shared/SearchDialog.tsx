"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { FileText, Layers, Newspaper, Search, Wrench, X, CornerDownLeft } from "lucide-react";
import {
  buildSearchIndex,
  groupResults,
  highlightSegments,
  KIND_LABELS,
  searchDocs,
  type SearchKind,
  type SearchResult,
} from "@/lib/search";
import { useStore } from "@/lib/store";
import { cn } from "@/lib/utils";

const KIND_ICONS: Record<SearchKind, typeof Search> = {
  project: Layers,
  service: Wrench,
  blog: Newspaper,
  page: FileText,
};

const QUICK_LINKS = [
  { label: "Browse all projects", href: "/projects" },
  { label: "Our services", href: "/services" },
  { label: "Read the blog", href: "/blog" },
  { label: "Contact us", href: "/contact" },
];

export function SearchDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const router = useRouter();
  const { projects, services, blogPosts, pages } = useStore();
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const index = useMemo(
    () => buildSearchIndex({ projects, services, blogPosts, pages }),
    [projects, services, blogPosts, pages]
  );
  const results = useMemo(() => searchDocs(index, query), [index, query]);
  const groups = useMemo(() => groupResults(results), [results]);
  // Groups render in order, so the flattened list matches what's on screen —
  // which is what the arrow keys need to walk.
  const flat = useMemo(() => groups.flatMap((g) => g.results), [groups]);

  const go = useCallback(
    (href: string) => {
      onClose();
      router.push(href);
    },
    [onClose, router]
  );

  // Fresh query each time it opens; a stale one is never what you want.
  useEffect(() => {
    if (!open) return;
    setQuery("");
    setActive(0);
    // Focus synchronously — refs are attached before effects run, so a timeout
    // here would just open a window in which keystrokes land on the button
    // that opened the dialog. The rAF re-assert covers the mount animation.
    inputRef.current?.focus();
    const raf = requestAnimationFrame(() => inputRef.current?.focus());
    return () => cancelAnimationFrame(raf);
  }, [open]);

  useEffect(() => {
    setActive(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    // Also listen at the document level: the dialog's own onKeyDown only
    // fires while focus is inside it, and a click on the backdrop moves
    // focus out.
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  // Keep the highlighted row visible while arrowing through a long list.
  useEffect(() => {
    if (!listRef.current) return;
    listRef.current
      .querySelector('[data-active="true"]')
      ?.scrollIntoView({ block: "nearest" });
  }, [active]);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") {
      e.preventDefault();
      onClose();
      return;
    }
    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (flat.length) setActive((i) => (i + 1) % flat.length);
      return;
    }
    if (e.key === "ArrowUp") {
      e.preventDefault();
      if (flat.length) setActive((i) => (i - 1 + flat.length) % flat.length);
      return;
    }
    if (e.key === "Enter") {
      e.preventDefault();
      const target = flat[active];
      if (target) go(target.href);
    }
  };

  if (typeof document === "undefined") return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[110] flex items-start justify-center p-4 pt-[8vh] sm:pt-[12vh]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
        >
          <div
            className="absolute inset-0 bg-navy-dark/85 backdrop-blur-sm"
            onClick={onClose}
            aria-hidden="true"
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Search CodeJunx"
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            onKeyDown={onKeyDown}
            className="relative z-10 flex max-h-[80vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-white/10 bg-surface shadow-teal-glow-lg"
          >
            <div className="flex items-center gap-3 border-b border-white/8 px-4 py-3.5">
              <Search className="h-5 w-5 shrink-0 text-teal" aria-hidden="true" />
              <input
                ref={inputRef}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search projects, services, blog and pages…"
                aria-label="Search query"
                aria-controls="search-results"
                className="min-w-0 flex-1 bg-transparent text-base text-white placeholder:text-muted focus:outline-none [&::-webkit-search-cancel-button]:hidden"
              />
              <button
                onClick={onClose}
                aria-label="Close search"
                className="shrink-0 rounded-full p-1.5 text-muted-light transition-colors hover:bg-white/5 hover:text-teal"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div id="search-results" ref={listRef} className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
              {query.trim().length < 2 ? (
                <div className="p-4">
                  <p className="px-2 pb-2 text-xs font-medium uppercase tracking-wider text-muted">
                    Quick links
                  </p>
                  {QUICK_LINKS.map((link) => (
                    <button
                      key={link.href}
                      onClick={() => go(link.href)}
                      className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm text-white/85 transition-colors hover:bg-white/5 hover:text-teal"
                    >
                      <Search className="h-4 w-4 shrink-0 text-muted" />
                      {link.label}
                    </button>
                  ))}
                  <p className="px-3 pt-3 text-xs text-muted">
                    Type at least two characters to search the whole site.
                  </p>
                </div>
              ) : flat.length === 0 ? (
                <div className="px-6 py-12 text-center">
                  <p className="text-sm text-white/85">
                    No results for <span className="font-medium text-teal">&ldquo;{query.trim()}&rdquo;</span>
                  </p>
                  <p className="mt-2 text-sm text-muted-light">
                    Try a different word, or{" "}
                    <button onClick={() => go("/projects")} className="text-teal hover:underline">
                      browse all projects
                    </button>
                    .
                  </p>
                </div>
              ) : (
                <div className="p-2">
                  {groups.map((group) => (
                    <div key={group.kind} className="mb-1">
                      <p className="px-3 pb-1 pt-2 text-xs font-medium uppercase tracking-wider text-muted">
                        {KIND_LABELS[group.kind]}
                      </p>
                      {group.results.map((result) => (
                        <ResultRow
                          key={result.id}
                          result={result}
                          query={query}
                          active={flat[active]?.id === result.id}
                          onHover={() => setActive(flat.findIndex((r) => r.id === result.id))}
                          onSelect={() => go(result.href)}
                        />
                      ))}
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="hidden items-center gap-4 border-t border-white/8 px-4 py-2.5 text-xs text-muted sm:flex">
              <span className="flex items-center gap-1.5">
                <Key>↑</Key>
                <Key>↓</Key>
                to navigate
              </span>
              <span className="flex items-center gap-1.5">
                <Key>
                  <CornerDownLeft className="h-3 w-3" />
                </Key>
                to open
              </span>
              <span className="flex items-center gap-1.5">
                <Key>esc</Key>
                to close
              </span>
              {flat.length > 0 && (
                <span className="num ml-auto">
                  {flat.length} result{flat.length === 1 ? "" : "s"}
                </span>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}

function Key({ children }: { children: React.ReactNode }) {
  return (
    <kbd className="flex h-5 min-w-5 items-center justify-center rounded border border-white/12 bg-white/5 px-1 font-mono text-[10px] text-muted-light">
      {children}
    </kbd>
  );
}

function ResultRow({
  result,
  query,
  active,
  onHover,
  onSelect,
}: {
  result: SearchResult;
  query: string;
  active: boolean;
  onHover: () => void;
  onSelect: () => void;
}) {
  const Icon = KIND_ICONS[result.kind];

  return (
    <button
      data-active={active}
      onMouseMove={onHover}
      onClick={onSelect}
      className={cn(
        "flex w-full items-start gap-3 rounded-xl px-3 py-2.5 text-left transition-colors",
        active ? "bg-teal/10" : "hover:bg-white/5"
      )}
    >
      <span
        className={cn(
          "mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-colors",
          active ? "bg-teal/20 text-teal" : "bg-white/5 text-muted-light"
        )}
      >
        <Icon className="h-4 w-4" />
      </span>

      <span className="min-w-0 flex-1">
        <span className={cn("block truncate text-sm font-medium", active ? "text-teal" : "text-white")}>
          {highlightSegments(result.title, query).map((segment, i) =>
            segment.match ? (
              <mark key={i} className="bg-transparent font-semibold text-gold">
                {segment.text}
              </mark>
            ) : (
              <span key={i}>{segment.text}</span>
            )
          )}
        </span>
        {result.description && (
          <span className="mt-0.5 block truncate text-xs text-muted-light">{result.description}</span>
        )}
      </span>

      {result.badge && (
        <span className="num mt-1 shrink-0 rounded-full border border-white/10 px-2 py-0.5 text-[10px] text-muted-light">
          {result.badge}
        </span>
      )}
    </button>
  );
}
