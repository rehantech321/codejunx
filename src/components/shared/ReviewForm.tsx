"use client";

import { useState } from "react";
import { toast } from "sonner";
import { RatingInput } from "@/components/ui/RatingInput";
import { Textarea } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { useStore } from "@/lib/store";
import { useAuth } from "@/lib/auth-context";
import { initialAvatar } from "@/lib/utils";

export function ReviewForm({ projectSlug, onDone }: { projectSlug: string; onDone?: () => void }) {
  const { user } = useAuth();
  const { addProjectReview } = useStore();
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!user) return;
    if (rating === 0) {
      toast.error("Please choose a star rating.");
      return;
    }
    if (!comment.trim()) {
      toast.error("Please write a short comment.");
      return;
    }

    setSubmitting(true);
    try {
      await addProjectReview(projectSlug, {
        userId: user.uid,
        name: user.displayName || "Anonymous",
        avatar: user.photoURL || initialAvatar(user.displayName || "?"),
        rating,
        comment: comment.trim(),
      });
      toast.success("Thanks for your review!");
      setRating(0);
      setComment("");
      onDone?.();
    } catch {
      toast.error("Could not submit your review", { description: "Please try again." });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-white/5 bg-surface p-5"
    >
      <p className="text-sm font-medium text-white">Write a Review</p>
      <p className="mt-1 text-xs text-muted-light">Let others know what you thought of this project.</p>
      <div className="mt-4">
        <RatingInput value={rating} onChange={setRating} />
      </div>
      <Textarea
        id="review-comment"
        className="mt-4"
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        placeholder="Share your experience with this project..."
      />
      <Button type="submit" size="md" className="mt-4" disabled={submitting}>
        {submitting ? "Submitting..." : "Submit Review"}
      </Button>
    </form>
  );
}
