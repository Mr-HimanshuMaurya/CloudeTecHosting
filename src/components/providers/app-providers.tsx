"use client";

import { MotionConfig } from "motion/react";
import { EASE_OUT } from "@/lib/motion";
import { SmoothScroll } from "./smooth-scroll";

/** App-wide client providers. Add future providers (theme, analytics…) here. */
export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig
      // Honour the OS "reduce motion" setting everywhere.
      reducedMotion="user"
      transition={{ duration: 0.35, ease: EASE_OUT }}
    >
      <SmoothScroll />
      {children}
    </MotionConfig>
  );
}
