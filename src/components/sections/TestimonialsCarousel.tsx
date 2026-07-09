"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { testimonials } from "@/lib/data";
import { Rating } from "@/components/ui/Rating";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { cn } from "@/lib/utils";

export function TestimonialsCarousel() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  const next = useCallback(() => {
    setDirection(1);
    setIndex((i) => (i + 1) % testimonials.length);
  }, []);

  const prev = () => {
    setDirection(-1);
    setIndex((i) => (i - 1 + testimonials.length) % testimonials.length);
  };

  useEffect(() => {
    const id = setInterval(next, 6000);
    return () => clearInterval(id);
  }, [next]);

  const current = testimonials[index];

  return (
    <section className="mx-auto max-w-4xl px-4 py-20 sm:px-6 lg:px-8">
      <SectionHeading eyebrow="Testimonials" title="Loved by developers worldwide" />

      <div className="relative mt-12 min-h-[280px]">
        <Quote className="absolute -top-4 left-1/2 h-10 w-10 -translate-x-1/2 text-teal/20" aria-hidden="true" />
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={current.id}
            custom={direction}
            initial={{ opacity: 0, x: direction * 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -direction * 40 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="flex flex-col items-center rounded-2xl border border-white/5 bg-surface px-6 py-10 text-center sm:px-12"
          >
            <Image
              src={current.avatar}
              alt={current.name}
              width={64}
              height={64}
              className="h-16 w-16 rounded-full border-2 border-teal/30"
            />
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/90">&ldquo;{current.quote}&rdquo;</p>
            <Rating value={current.rating} className="mt-4" />
            <div className="mt-3">
              <p className="font-semibold text-white">{current.name}</p>
              <p className="text-sm text-muted-light">{current.role}</p>
            </div>
          </motion.div>
        </AnimatePresence>

        <button
          onClick={prev}
          aria-label="Previous testimonial"
          className="absolute left-0 top-1/2 hidden -translate-x-4 -translate-y-1/2 rounded-full border border-white/10 bg-navy p-2 text-muted-light transition-colors hover:text-teal sm:flex"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          onClick={next}
          aria-label="Next testimonial"
          className="absolute right-0 top-1/2 hidden -translate-y-1/2 translate-x-4 rounded-full border border-white/10 bg-navy p-2 text-muted-light transition-colors hover:text-teal sm:flex"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>

      <div className="mt-6 flex justify-center gap-2">
        {testimonials.map((t, i) => (
          <button
            key={t.id}
            onClick={() => {
              setDirection(i > index ? 1 : -1);
              setIndex(i);
            }}
            aria-label={`Go to testimonial ${i + 1}`}
            className={cn(
              "h-2 rounded-full transition-all",
              i === index ? "w-6 bg-teal" : "w-2 bg-white/15 hover:bg-white/30"
            )}
          />
        ))}
      </div>
    </section>
  );
}
