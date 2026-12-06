"use client";

import Image from "next/image";
import { Briefcase } from "lucide-react";
import type { TeamMember } from "@/types";
import { Reveal } from "@/components/shared/Reveal";
import { useStore } from "@/lib/store";
import { shouldBypassImageOptimizer } from "@/lib/utils";

export function TeamGrid({ initialMembers = [] }: { initialMembers?: TeamMember[] }) {
  const { teamMembers: liveMembers, loadingTeam } = useStore();
  const members = loadingTeam ? initialMembers : liveMembers;

  if (members.length === 0) {
    return <p className="py-16 text-center text-sm text-muted-light">Our team will be introduced here soon.</p>;
  }

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {members.map((member, i) => (
        <Reveal key={member.id} delay={i * 0.06}>
          <div className="group overflow-hidden rounded-2xl border border-white/8 bg-surface transition-all duration-300 hover:-translate-y-1 hover:border-teal/40 hover:shadow-card-hover">
            <div className="relative aspect-square overflow-hidden bg-navy-dark/60">
              {member.photo && (
                <Image
                  src={member.photo}
                  alt={member.name}
                  fill
                  sizes="(min-width: 1280px) 25vw, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  unoptimized={shouldBypassImageOptimizer(member.photo)}
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              )}
            </div>
            <div className="p-5">
              <h3 className="font-display text-lg font-semibold text-heading">{member.name}</h3>
              <p className="mt-1 text-sm font-medium text-teal">{member.role}</p>
              <p className="mt-3 flex items-center gap-2 text-xs text-muted-light">
                <Briefcase className="h-3.5 w-3.5 shrink-0" />
                {member.experience}
              </p>
            </div>
          </div>
        </Reveal>
      ))}
    </div>
  );
}
