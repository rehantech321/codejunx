"use client";

import { useMemo, useState, useEffect } from "react";
import { Search } from "lucide-react";
import type { Project } from "@/types";
import { PROJECT_CATEGORIES } from "@/lib/constants";
import { ProjectCard } from "@/components/shared/ProjectCard";
import { ProjectCardSkeleton } from "@/components/ui/Skeleton";
import { cn } from "@/lib/utils";
import { useStore } from "@/lib/store";

const PAGE_SIZE = 6;

type PricingFilter = "all" | "free" | "paid";

export function ProjectsExplorer({
  initialProjects = [],
  initialQuery = "",
  initialCategory = "All",
}: {
  initialProjects?: Project[];
  initialQuery?: string;
  initialCategory?: (typeof PROJECT_CATEGORIES)[number];
}) {
  const { projects: liveProjects, loadingProjects } = useStore();
  // Server-rendered data first (so crawlers/first paint see real content),
  // then hand off to the live Firestore listener once it has loaded.
  const projects = loadingProjects ? initialProjects : liveProjects;
  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState<(typeof PROJECT_CATEGORIES)[number]>(initialCategory);
  const [pricing, setPricing] = useState<PricingFilter>("all");
  const [visible, setVisible] = useState(PAGE_SIZE);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    const id = setTimeout(() => setLoading(false), 350);
    return () => clearTimeout(id);
  }, [query, category, pricing]);

  const filtered = useMemo(() => {
    return projects.filter((p) => {
      const matchesQuery =
        query.trim() === "" ||
        p.title.toLowerCase().includes(query.toLowerCase()) ||
        p.description.toLowerCase().includes(query.toLowerCase()) ||
        p.techStack.some((t) => t.toLowerCase().includes(query.toLowerCase()));
      const matchesCategory = category === "All" || p.category === category;
      const matchesPricing = pricing === "all" || p.pricing === pricing;
      return matchesQuery && matchesCategory && matchesPricing;
    });
  }, [projects, query, category, pricing]);

  const visibleProjects = filtered.slice(0, visible);

  return (
    <div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
          <input
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setVisible(PAGE_SIZE);
            }}
            placeholder="Search projects, tech stack..."
            aria-label="Search projects"
            className="w-full rounded-full border border-white/10 bg-navy-dark/60 py-3 pl-11 pr-4 text-sm text-white placeholder:text-muted focus:border-teal focus:outline-none focus:ring-2 focus:ring-teal/40"
          />
        </div>

        <div className="flex shrink-0 rounded-full border border-white/10 bg-navy-dark/60 p-1">
          {(["all", "free", "paid"] as PricingFilter[]).map((p) => (
            <button
              key={p}
              onClick={() => {
                setPricing(p);
                setVisible(PAGE_SIZE);
              }}
              className={cn(
                "rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-wide transition-colors",
                pricing === p ? "bg-teal-gradient text-navy-dark" : "text-muted-light hover:text-white"
              )}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        {PROJECT_CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => {
              setCategory(cat);
              setVisible(PAGE_SIZE);
            }}
            className={cn(
              "rounded-full border px-4 py-1.5 text-xs font-medium transition-colors",
              category === cat
                ? "border-teal bg-teal/15 text-teal"
                : "border-white/10 text-muted-light hover:border-teal/40 hover:text-white"
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      <p className="mt-6 text-sm text-muted-light">
        {loading ? "Searching..." : `${filtered.length} project${filtered.length === 1 ? "" : "s"} found`}
      </p>

      <div className="mt-4 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {loading
          ? Array.from({ length: 6 }).map((_, i) => <ProjectCardSkeleton key={i} />)
          : visibleProjects.map((project) => <ProjectCard key={project.slug} project={project} />)}
      </div>

      {!loading && filtered.length === 0 && (
        <div className="mt-16 flex flex-col items-center gap-2 text-center">
          <p className="font-display text-lg text-white">No projects found</p>
          <p className="text-sm text-muted-light">Try adjusting your search or filters.</p>
        </div>
      )}

      {!loading && visible < filtered.length && (
        <div className="mt-10 flex justify-center">
          <button
            onClick={() => setVisible((v) => v + PAGE_SIZE)}
            className="rounded-full border border-teal/40 px-6 py-3 text-sm font-medium text-teal transition-colors hover:bg-teal/10"
          >
            Load More
          </button>
        </div>
      )}
    </div>
  );
}
