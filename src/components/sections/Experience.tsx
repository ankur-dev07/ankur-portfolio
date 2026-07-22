"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const TIMELINE = [
  {
    year: "2024 — Present",
    title: "Self-Taught Development",
    desc: "Learning Python, Java, HTML, CSS and JavaScript independently — building projects on mobile via Termux, with no formal access to a PC.",
  },
  {
    year: "2024 — Present",
    title: "Video Editing & Motion",
    desc: "Freelance-style editing work using CapCut, Node Video and Alight Motion — applying for remote editing roles.",
  },
  {
    year: "2025",
    title: "First Terminal Game",
    desc: "Designed and shipped a complete terminal-based game in Python — my first full project from idea to finish.",
  },
  {
    year: "2026 — Now",
    title: "Board Exam + Building",
    desc: "Preparing for 10th grade HSC board exams while continuing to build and ship interactive web projects on the side.",
  },
];

export default function Experience() {
  const ref = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        lineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: ref.current,
            start: "top 60%",
            end: "bottom 80%",
            scrub: 0.6,
          },
        }
      );

      gsap.utils.toArray<HTMLElement>(".exp-item").forEach((item) => {
        gsap.from(item, {
          x: -40,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: { trigger: item, start: "top 82%" },
        });
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="experience"
      ref={ref}
      className="relative py-32 px-6 md:px-[6vw]"
    >
      <div className="max-w-4xl mx-auto">
        <p className="eyebrow-label mb-4">Journey</p>
        <h2 className="font-display font-semibold text-[clamp(1.8rem,4vw,3rem)] mb-16">
          My <span className="text-gradient-gold">experience</span>
        </h2>

        <div className="relative pl-10">
          <div className="absolute left-0 top-0 bottom-0 w-px bg-white/10">
            <div
              ref={lineRef}
              className="w-full h-full bg-gradient-to-b from-gold-light via-gold to-gold-dim origin-top"
            />
          </div>

          <div className="flex flex-col gap-14">
            {TIMELINE.map((item) => (
              <div key={item.title} className="exp-item relative">
                <div className="absolute -left-[46px] top-1 w-3 h-3 rounded-full bg-gold shadow-[0_0_12px_2px_rgba(212,175,55,0.6)]" />
                <span className="text-xs tracking-[0.15em] uppercase text-gold/70">
                  {item.year}
                </span>
                <h3 className="font-display text-xl md:text-2xl mt-2">
                  {item.title}
                </h3>
                <p className="text-mist text-sm mt-2 max-w-lg leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
