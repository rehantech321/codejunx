"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useMotionValue, useSpring } from "framer-motion";

/**
 * Renders the FINAL `value` in the server HTML, so the stats band never shows
 * "0+" on first paint (or with JS off / before hydration). The count-up is a
 * progressive enhancement: `display` stays `null` — i.e. the real number is
 * shown — until the element scrolls into view, at which point the spring takes
 * over. Users who prefer reduced motion keep the static number.
 */
export function Counter({ value, suffix = "" }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const motionValue = useMotionValue(0);
  const spring = useSpring(motionValue, { duration: 1600, bounce: 0 });
  const [display, setDisplay] = useState<string | null>(null);

  useEffect(() => {
    if (!inView) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const unsub = spring.on("change", (latest) => {
      setDisplay(Math.round(latest).toLocaleString());
    });
    motionValue.set(value);
    return unsub;
  }, [inView, value, motionValue, spring]);

  return (
    <span ref={ref}>
      {display ?? value.toLocaleString()}
      {suffix}
    </span>
  );
}
