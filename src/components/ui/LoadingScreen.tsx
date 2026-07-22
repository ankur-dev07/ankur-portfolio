"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function LoadingScreen() {
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const start = performance.now();
    const duration = 2200;

    let frame: number;
    const tick = (now: number) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);
      if (pct < 100) {
        frame = requestAnimationFrame(tick);
      } else {
        setExiting(true);
      }
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-[200] bg-obsidian flex flex-col items-center justify-center"
        initial={{ opacity: 1 }}
        animate={{
          opacity: 1,
          clipPath: exiting ? "inset(0 0 100% 0)" : "inset(0 0 0% 0)",
        }}
        transition={{
          clipPath: { duration: 0.9, ease: [0.76, 0, 0.24, 1], delay: exiting ? 0.15 : 0 },
        }}
      >
        <div className="overflow-hidden">
          <motion.span
            className="block font-display text-2xl md:text-3xl tracking-[0.25em] text-pearl/90 uppercase"
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            Ankur
          </motion.span>
        </div>
        <div className="mt-10 w-56 h-px bg-white/10 relative overflow-hidden">
          <motion.div
            className="absolute inset-y-0 left-0 bg-gradient-to-r from-gold-dim via-gold to-gold-light"
            style={{ width: `${progress}%` }}
          />
        </div>
        <span className="loader-num mt-4 text-xs tracking-[0.3em] text-mist">
          {String(progress).padStart(3, "0")}%
        </span>
      </motion.div>
    </AnimatePresence>
  );
}
