import { Quote } from "lucide-react";
import { testimonials } from "@/lib/data";
import { Rating } from "@/components/ui/Rating";
import { Avatar } from "@/components/shared/Avatar";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { AutoGrid } from "@/components/shared/AutoGrid";
import { Reveal } from "@/components/shared/Reveal";

/**
 * A grid of testimonial cards (3-up on desktop) rather than the old single
 * narrow carousel card, which left a large empty gutter on either side and
 * hid most of the social proof behind an auto-advancing slide.
 */
export function TestimonialsCarousel() {
  // Keep the desktop grid in complete rows of three: with 4 quotes we show 3
  // rather than leaving a lone card beside two empty cells.
  const items =
    testimonials.length > 3
      ? testimonials.slice(0, Math.min(6, Math.floor(testimonials.length / 3) * 3))
      : testimonials;

  if (items.length === 0) return null;

  return (
    <section id="testimonials" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <SectionHeading eyebrow="Testimonials" title="Loved by developers worldwide" />

      <AutoGrid count={items.length} className="mt-12">
        {items.map((testimonial, i) => (
          <Reveal key={testimonial.id} delay={i * 0.08} className="h-full">
            <figure className="relative flex h-full flex-col rounded-2xl border border-white/8 bg-surface p-6 transition-all duration-300 hover:-translate-y-1 hover:border-teal/40 hover:shadow-card-hover">
              <Quote className="h-7 w-7 shrink-0 text-teal/25" aria-hidden="true" />

              <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-muted-light">
                &ldquo;{testimonial.quote}&rdquo;
              </blockquote>

              <Rating value={testimonial.rating} className="mt-5" />

              <figcaption className="mt-4 flex items-center gap-3 border-t border-white/8 pt-4">
                <Avatar src={testimonial.avatar} name={testimonial.name} size={44} />
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-heading">{testimonial.name}</p>
                  <p className="truncate text-xs text-muted-light">{testimonial.role}</p>
                </div>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </AutoGrid>
    </section>
  );
}
