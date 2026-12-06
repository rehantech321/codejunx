import type { Review } from "@/types";
import { Rating } from "@/components/ui/Rating";
import { Avatar } from "@/components/shared/Avatar";

export function ReviewsSection({ reviews, rating, count }: { reviews: Review[]; rating: number; count: number }) {
  return (
    <div>
      <div className="flex items-center gap-4">
        <span className="num text-4xl font-semibold text-gold">{rating.toFixed(1)}</span>
        <div>
          <Rating value={rating} size="md" />
          <p className="mt-1 text-sm text-muted-light">Based on {count} reviews</p>
        </div>
      </div>

      <div className="mt-8 space-y-6">
        {reviews.map((review) => (
          <div key={review.id} className="flex gap-4 border-b border-white/8 pb-6 last:border-0">
            <Avatar src={review.avatar} name={review.name} size={44} />
            <div className="flex-1">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-medium text-white">{review.name}</p>
                <span className="text-xs text-muted">{review.date}</span>
              </div>
              <Rating value={review.rating} className="mt-1" />
              <p className="mt-2 text-sm leading-relaxed text-muted-light">{review.comment}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
