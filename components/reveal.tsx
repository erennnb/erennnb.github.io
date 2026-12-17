"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";

/**
 * Bölüme girerken çok hafif beliren içerik (yalnızca opaklık, 0.5 sn).
 * Konum değiştirmez; prefers-reduced-motion açıksa hiç animasyon yok.
 */
export function Reveal({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}
