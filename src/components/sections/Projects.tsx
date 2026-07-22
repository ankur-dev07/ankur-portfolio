"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import { motion } from "framer-motion";
import { FiArrowUpRight } from "react-icons/fi";

gsap.registerPlugin(ScrollTrigger);

const PROJECTS = [
  {
    title: "Terminal Game Engine",
    tag: "Python",
    desc: "A fully playable terminal-based game built from scratch on a mobile Termux environment — logic, state and rendering all in the console.",
  },
  {
    title: "Cinematic Reel Series",
    tag: "CapCut · Alight Motion",
    desc: "A series of short-form edited reels exploring pacing, transitions and motion — crafted frame-by-frame for remote client work.",
  },
  {
    title: "Immersive 3D Portfolio",
    tag: "React · Three.js · GSAP",
    desc: "This very site — a cinematic, particle-driven interactive portfolio built to explore what's possible in the browser.",
  },
];

export default function Projects() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".project-row").forEach((row, i) => {
        gsap.from(row, {
          y: 70,
          opacity: 0,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: {
            trigger: row,
            start: "top 85%",
          },
        });
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section id="projects" ref={ref} className="relative py-32 px-6 md:px-[6vw]">
      <div className="max-w-5xl mx-auto">
        <p className="eyebrow-label mb-4">Selected Work</p>
        <h2 className="font-display font-semibold text-[clamp(1.8rem,4vw,3rem)] mb-16">
          Things I&apos;ve <span className="text-gradient-gold">built</span>
        </h2>

        <div className="flex flex-col">
          {PROJECTS.map((p, i) => (
            <motion.div
              key={p.title}
              data-cursor-hover
              className="project-row group relative border-t border-gold/10 last:border-b py-10 grid md:grid-cols-[80px_1fr_auto] gap-4 md:gap-10 items-center cursor-pointer"
              whileHover="hover"
            >
              <span className="font-display text-mist text-sm">
                0{i + 1}
              </span>

              <div>
                <h3 className="font-display text-2xl md:text-3xl group-hover:text-gold transition-colors duration-300">
                  {p.title}
                </h3>
                <p className="text-mist text-sm mt-2 max-w-md">{p.desc}</p>
                <span className="inline-block mt-3 text-[11px] tracking-[0.15em] uppercase text-gold/70">
                  {p.tag}
                </span>
              </div>

              <motion.div
                variants={{
                  hover: { rotate: 45, scale: 1.15 },
                }}
                className="hidden md:flex w-14 h-14 rounded-full glass items-center justify-center text-gold"
              >
                <FiArrowUpRight size={22} />
              </motion.div>

              <div className="absolute inset-0 -z-10 bg-gradient-to-r from-gold/0 via-gold/[0.03] to-gold/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
