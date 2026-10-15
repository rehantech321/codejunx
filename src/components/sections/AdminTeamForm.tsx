"use client";

import { useState } from "react";
import { toast } from "sonner";
import type { TeamMember } from "@/types";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { ImageUploadSingle } from "@/components/ui/ImageUpload";
import { useStore } from "@/lib/store";

export function AdminTeamForm({ member, onDone }: { member?: TeamMember; onDone: () => void }) {
  const { addTeamMember, updateTeamMember } = useStore();
  const isEdit = !!member;

  const [name, setName] = useState(member?.name ?? "");
  const [role, setRole] = useState(member?.role ?? "");
  const [experience, setExperience] = useState(member?.experience ?? "");
  const [photo, setPhoto] = useState(member?.photo ?? "");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !role.trim() || !experience.trim()) {
      toast.error("Please fill in name, role and experience.");
      return;
    }
    if (!photo) {
      toast.error("Please upload a picture.");
      return;
    }
    setSubmitting(true);

    const payload = {
      name: name.trim(),
      role: role.trim(),
      experience: experience.trim(),
      photo,
    };

    try {
      if (isEdit && member) {
        await updateTeamMember(member.id, payload);
        toast.success("Team member updated");
      } else {
        await addTeamMember(payload);
        toast.success("Team member added", { description: "They're now shown on the Team page." });
      }
      onDone();
    } catch {
      toast.error("Something went wrong", { description: "Please try again." });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-6">
      <ImageUploadSingle label="Picture *" value={photo} onChange={setPhoto} folder="team" />
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <Input
          id="t-name"
          label="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g. Muhammad Rehan"
          required
        />
        <Input
          id="t-role"
          label="Role"
          value={role}
          onChange={(e) => setRole(e.target.value)}
          placeholder="e.g. Full-Stack Developer"
          required
        />
      </div>
      <Input
        id="t-experience"
        label="Experience"
        value={experience}
        onChange={(e) => setExperience(e.target.value)}
        placeholder="e.g. 5+ years"
        required
      />

      <div className="flex gap-3 border-t border-white/5 pt-6">
        <Button type="submit" size="lg" disabled={submitting}>
          {submitting ? "Saving..." : isEdit ? "Save Changes" : "Add Member"}
        </Button>
        <Button type="button" variant="ghost" size="lg" onClick={onDone}>
          Cancel
        </Button>
      </div>
    </form>
  );
}
