"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X, Expand } from "lucide-react";
import { cn, shouldBypassImageOptimizer } from "@/lib/utils";

export function ScreenshotCarousel({ images, title }: { images: string[]; title: string }) {
  const [index, setIndex] = useState(0);
  const [lightbox, setLightbox] = useState(false);

  const next = () => setIndex((i) => (i + 1) % images.length);
  const prev = () => setIndex((i) => (i - 1 + images.length) % images.length);

  return (
    <div>
      <div className="group relative aspect-video w-full overflow-hidden rounded-2xl border border-white/8 bg-navy-dark">
        <Image
          src={images[index]}
          alt={`${title} screenshot ${index + 1}`}
          fill
          priority
          unoptimized={shouldBypassImageOptimizer(images[index])}
          sizes="(max-width: 1024px) 100vw, 60vw"
          className="object-cover"
        />
        <button
          onClick={() => setLightbox(true)}
          aria-label="Expand screenshot"
          className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-navy-dark/70 text-white opacity-0 backdrop-blur transition-opacity group-hover:opacity-100"
        >
          <Expand className="h-4 w-4" />
        </button>
        {images.length > 1 && (
          <>
            <button
              onClick={prev}
              aria-label="Previous screenshot"
              className="absolute left-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-navy-dark/70 text-white backdrop-blur transition-colors hover:text-teal"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              onClick={next}
              aria-label="Next screenshot"
              className="absolute right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-navy-dark/70 text-white backdrop-blur transition-colors hover:text-teal"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </>
        )}
      </div>

      {images.length > 1 && (
        <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
          {images.map((img, i) => (
            <button
              key={img}
              onClick={() => setIndex(i)}
              aria-label={`View screenshot ${i + 1}`}
              className={cn(
                "relative h-16 w-24 shrink-0 overflow-hidden rounded-lg border-2 transition-colors",
                i === index ? "border-teal" : "border-transparent opacity-60 hover:opacity-100"
              )}
            >
              <Image src={img} alt="" fill sizes="96px" unoptimized={shouldBypassImageOptimizer(img)} className="object-cover" />
            </button>
          ))}
        </div>
      )}

      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-navy-dark/95 p-4 backdrop-blur-sm"
            onClick={() => setLightbox(false)}
            role="dialog"
            aria-modal="true"
            aria-label="Screenshot lightbox"
          >
            <button
              onClick={() => setLightbox(false)}
              aria-label="Close lightbox"
              className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full bg-white/5 text-white hover:text-teal"
            >
              <X className="h-5 w-5" />
            </button>
            <motion.div
              initial={{ scale: 0.94 }}
              animate={{ scale: 1 }}
              className="relative h-full max-h-[80vh] w-full max-w-4xl"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={images[index]}
                alt={`${title} screenshot ${index + 1}`}
                fill
                unoptimized={shouldBypassImageOptimizer(images[index])}
                className="object-contain"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
