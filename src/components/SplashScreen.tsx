"use client";

import { motion } from "framer-motion";
import { Lily, Wordmark } from "@/components/BrandArt";

export function SplashScreen() {
  return (
    <motion.div
      className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-leaf px-6"
      role="status"
      aria-live="polite"
      aria-busy="true"
      aria-label="Loading Kamellia"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      <Lily className="w-[min(70vw,300px)] bg-petal" />
      <Wordmark className="mt-6 w-44 bg-white" />
      <p className="mt-3 text-sm text-white/80">The Floral Designer</p>
    </motion.div>
  );
}
