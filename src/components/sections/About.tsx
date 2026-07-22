"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const paraRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".about-reveal", {
        y: 60,
        opacity: 0,
        duration: 1,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
        },
      });

      gsap.from(".about-frame", {
        scale: 0.85,
        opacity: 0,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 65%",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative py-32 md:py-40 px-6 md:px-[6vw]"
    >
      <div className="grid md:grid-cols-[1fr_1.2fr] gap-16 items-center max-w-6xl mx-auto">
        <div className="about-frame relative aspect-[4/5] rounded-2xl overflow-hidden glass">
          <div className="absolute inset-0 bg-gradient-to-br from-gold/10 via-transparent to-transparent" />
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="font-display text-8xl text-gold/20 select-none">
              A.
            </span>
          </div>
          <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-obsidian to-transparent" />
        </div>

        <div>
          <p className="about-reveal eyebrow-label mb-4">About Me</p>
          <h2 className="about-reveal font-display font-semibold text-[clamp(1.8rem,4vw,3rem)] leading-tight mb-6">
            Building on instinct,
            <br />
            <span className="text-gradient-gold">refined by discipline.</span>
          </h2>
          <p
            ref={paraRef}
            className="about-reveal text-mist leading-relaxed mb-4"
          >
            I&apos;m a self-taught developer and designer from Kandhamal,
            Odisha — currently balancing board-exam preparation with building
            interactive web experiences. There was no formal course, no
            classroom: just curiosity, a phone, and a habit of taking things
            apart to see how they work.
          </p>
          <p className="about-reveal text-mist leading-relaxed mb-8">
            I care about the details most people scroll past — the easing on
            a hover, the timing of a reveal, the feel of a scroll. That
            obsession with craft is what shapes everything I build.
          </p>

          <div className="about-reveal flex gap-10">
            <div>
              <span className="font-display text-3xl text-gold">2+</span>
              <p className="text-xs text-mist mt-1 tracking-wide">
                Years Self-Taught
              </p>
            </div>
            <div>
              <span className="font-display text-3xl text-gold">10+</span>
              <p className="text-xs text-mist mt-1 tracking-wide">
                Tools Mastered
              </p>
            </div>
            <div>
              <span className="font-display text-3xl text-gold">100%</span>
              <p className="text-xs text-mist mt-1 tracking-wide">
                Self-Driven
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
