"use client";

import { useState } from "react";
import Image from "next/image";
import { toast } from "sonner";
import { Pencil, Trash2, Plus } from "lucide-react";
import type { TeamMember } from "@/types";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { AdminTeamForm } from "./AdminTeamForm";
import { useStore } from "@/lib/store";

export function AdminTeamPanel() {
  const { teamMembers, deleteTeamMember } = useStore();
  const [editing, setEditing] = useState<TeamMember | "new" | null>(null);

  if (editing) {
    return (
      <Card hoverGlow={false}>
        <h3 className="font-display text-lg font-semibold text-heading">
          {editing === "new" ? "Add Team Member" : `Edit — ${editing.name}`}
        </h3>
        <div className="mt-6">
          <AdminTeamForm member={editing === "new" ? undefined : editing} onDone={() => setEditing(null)} />
        </div>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-light">{teamMembers.length} team member(s) on the site</p>
        <Button size="sm" onClick={() => setEditing("new")}>
          <Plus className="h-4 w-4" />
          Add Member
        </Button>
      </div>

      <div className="space-y-3">
        {teamMembers.map((member) => (
          <Card key={member.id} hoverGlow={false} className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full border border-white/10 bg-navy-dark/60">
              {member.photo && <Image src={member.photo} alt={member.name} fill sizes="48px" className="object-cover" />}
            </div>
            <div className="flex-1">
              <p className="font-medium text-white">{member.name}</p>
              <p className="mt-1 text-xs text-muted-light">
                {member.role} · {member.experience}
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <button
                onClick={() => setEditing(member)}
                aria-label="Edit team member"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-muted-light transition-colors hover:border-teal/40 hover:text-teal"
              >
                <Pencil className="h-4 w-4" />
              </button>
              <button
                onClick={async () => {
                  try {
                    await deleteTeamMember(member.id);
                    toast.success(`${member.name} removed`);
                  } catch {
                    toast.error("Could not remove team member");
                  }
                }}
                aria-label="Delete team member"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-muted-light transition-colors hover:border-red-400/40 hover:text-red-400"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </Card>
        ))}
        {teamMembers.length === 0 && (
          <p className="py-10 text-center text-sm text-muted-light">No team members yet. Add your first one.</p>
        )}
      </div>
    </div>
  );
}
