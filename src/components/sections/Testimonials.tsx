"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import { FiStar } from "react-icons/fi";

gsap.registerPlugin(ScrollTrigger);

const TESTIMONIALS = [
  {
    quote:
      "Ankur picked up editing fast and brought a level of attention to pacing and timing that most editors twice his experience don't have.",
    name: "Client Feedback",
    role: "Remote Video Editing Project",
  },
  {
    quote:
      "What stood out was the discipline — building a full game and a working portfolio site with nothing but a phone and pure persistence.",
    name: "Peer Review",
    role: "Self-Taught Developer Community",
  },
];

export default function Testimonials() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".testimonial-card", {
        opacity: 0,
        y: 40,
        duration: 1,
        stagger: 0.2,
        ease: "power3.out",
        scrollTrigger: { trigger: ref.current, start: "top 75%" },
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} className="relative py-32 px-6 md:px-[6vw]">
      <div className="max-w-5xl mx-auto">
        <p className="eyebrow-label mb-4 text-center">Words</p>
        <h2 className="font-display font-semibold text-[clamp(1.8rem,4vw,3rem)] text-center mb-16">
          What people <span className="text-gradient-gold">say</span>
        </h2>

        <div className="grid md:grid-cols-2 gap-6">
          {TESTIMONIALS.map((t) => (
            <div
              key={t.name}
              className="testimonial-card glass rounded-2xl p-8 relative"
            >
              <div className="flex gap-1 text-gold mb-5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <FiStar key={i} size={14} fill="#d4af37" />
                ))}
              </div>
              <p className="font-display italic text-lg leading-relaxed text-pearl/90 mb-6">
                &ldquo;{t.quote}&rdquo;
              </p>
              <div>
                <span className="text-sm font-medium text-pearl block">
                  {t.name}
                </span>
                <span className="text-xs text-mist">{t.role}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
