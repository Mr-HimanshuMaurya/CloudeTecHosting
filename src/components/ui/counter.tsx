"use client";

import { animate, useInView, useReducedMotion } from "motion/react";
import { useEffect, useLayoutEffect, useRef } from "react";
import { cn } from "@/lib/cn";
import { EASE_OUT } from "@/lib/motion";

type CounterProps = {
  value: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  className?: string;
};

function format(n: number, decimals: number, prefix: string, suffix: string) {
  return `${prefix}${n.toFixed(decimals)}${suffix}`;
}

/**
 * Counts up from 0 when scrolled into view.
 * The server renders the FINAL number (good for SEO / no-JS); on the client we
 * reset to 0 before first paint, then animate — so there's no flash.
 */
export function Counter({
  value,
  decimals = 0,
  prefix = "",
  suffix = "",
  className,
}: CounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const reduceMotion = useReducedMotion();

  useLayoutEffect(() => {
    if (reduceMotion || !ref.current) return;
    ref.current.textContent = format(0, decimals, prefix, suffix);
  }, [reduceMotion, decimals, prefix, suffix]);

  useEffect(() => {
    if (!inView || reduceMotion) return;
    const controls = animate(0, value, {
      duration: 1.6,
      ease: EASE_OUT,
      onUpdate: (v) => {
        if (ref.current) {
          ref.current.textContent = format(v, decimals, prefix, suffix);
        }
      },
    });
    return () => controls.stop();
  }, [inView, reduceMotion, value, decimals, prefix, suffix]);

  return (
    <span ref={ref} className={cn("tabular-nums", className)}>
      {format(value, decimals, prefix, suffix)}
    </span>
  );
}
