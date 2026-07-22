"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import { FiCode, FiFilm, FiLayout } from "react-icons/fi";

gsap.registerPlugin(ScrollTrigger);

const SERVICES = [
  {
    icon: FiCode,
    title: "Web Development",
    desc: "Building fast, interactive websites with React, Next.js and modern tooling — from simple pages to fully animated experiences.",
  },
  {
    icon: FiLayout,
    title: "UI/UX Design",
    desc: "Designing clean, intentional interfaces where every interaction has a purpose and every detail is considered.",
  },
  {
    icon: FiFilm,
    title: "Video Editing",
    desc: "Editing short-form and long-form video with an eye for pacing, transitions and rhythm using CapCut and Alight Motion.",
  },
];

export default function Services() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".service-card", {
        y: 50,
        opacity: 0,
        duration: 0.9,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: { trigger: ref.current, start: "top 75%" },
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section id="services" ref={ref} className="relative py-32 px-6 md:px-[6vw]">
      <div className="max-w-6xl mx-auto">
        <p className="eyebrow-label mb-4 text-center">What I Offer</p>
        <h2 className="font-display font-semibold text-[clamp(1.8rem,4vw,3rem)] text-center mb-16">
          Services &amp; <span className="text-gradient-gold">craft</span>
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          {SERVICES.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              data-cursor-hover
              className="service-card glass rounded-2xl p-8 hover:border-gold/40 hover:-translate-y-2 transition-all duration-400"
            >
              <div className="w-14 h-14 rounded-full glass flex items-center justify-center mb-6 text-gold">
                <Icon size={24} />
              </div>
              <h3 className="font-display text-xl mb-3">{title}</h3>
              <p className="text-mist text-sm leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
