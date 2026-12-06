"use client";

import { motion } from "motion/react";
import { EASE_OUT } from "@/lib/motion";

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  /** Seconds. Keep small (≤ 0.25) — delays make the page feel slow. */
  delay?: number;
  /** Start offset in px. */
  y?: number;
};

/**
 * Scroll-in reveal. Use sparingly — one reveal per block, never nest them.
 * Reduced-motion users get a plain fade (handled by <MotionConfig>).
 */
export function Reveal({ children, className, delay = 0, y = 18 }: RevealProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 0.65, ease: EASE_OUT, delay }}
    >
      {children}
    </motion.div>
  );
}
