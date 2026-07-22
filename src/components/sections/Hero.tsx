"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";

const HeroScene = dynamic(() => import("@/components/3d/HeroScene"), {
  ssr: false,
});

const textReveal = {
  hidden: { y: "110%" },
  visible: (i: number) => ({
    y: "0%",
    transition: { duration: 1.1, delay: 2.9 + i * 0.12, ease: [0.16, 1, 0.3, 1] },
  }),
};

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-[100svh] flex flex-col justify-center overflow-hidden"
    >
      <div className="absolute inset-0">
        <HeroScene />
      </div>

      <div className="relative z-10 px-6 md:px-[6vw]">
        <div className="overflow-hidden">
          <motion.p
            custom={0}
            variants={textReveal}
            initial="hidden"
            animate="visible"
            className="eyebrow-label mb-5"
          >
            Creative Developer · Kandhamal, India
          </motion.p>
        </div>

        <div className="overflow-hidden">
          <motion.h1
            custom={1}
            variants={textReveal}
            initial="hidden"
            animate="visible"
            className="font-display font-bold leading-[0.95] text-[clamp(2.6rem,8vw,6.5rem)]"
          >
            Hi, I&apos;m Ankur
          </motion.h1>
        </div>

        <div className="overflow-hidden mt-3">
          <motion.h2
            custom={2}
            variants={textReveal}
            initial="hidden"
            animate="visible"
            className="font-display italic text-gradient-gold text-[clamp(1.4rem,4vw,2.6rem)]"
          >
            Creative Web Developer &amp; UI/UX Designer
          </motion.h2>
        </div>

        <div className="overflow-hidden mt-8 max-w-md">
          <motion.p
            custom={3}
            variants={textReveal}
            initial="hidden"
            animate="visible"
            className="text-mist text-sm md:text-base leading-relaxed"
          >
            I design and build cinematic, high-craft web experiences —
            self-taught from the ground up, obsessed with detail, motion and
            precision.
          </motion.p>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3.6, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-3"
      >
        <span className="text-[10px] tracking-[0.3em] uppercase text-mist">
          Scroll
        </span>
        <div className="w-px h-10 bg-gradient-to-b from-gold to-transparent animate-pulse" />
      </motion.div>
    </section>
  );
}
