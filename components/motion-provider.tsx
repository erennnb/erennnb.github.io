"use client";

import { MotionConfig } from "motion/react";
import type { ReactNode } from "react";

/** prefers-reduced-motion açıksa animasyonları kapatır. */
export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
