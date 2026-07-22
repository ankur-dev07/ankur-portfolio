"use client";

import { useEffect, useRef, useState, FormEvent } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import MagneticButton from "@/components/ui/MagneticButton";
import { FiMail, FiSend } from "react-icons/fi";

gsap.registerPlugin(ScrollTrigger);

export default function Contact() {
  const ref = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<"idle" | "sent">("idle");
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".contact-reveal", {
        y: 50,
        opacity: 0,
        duration: 1,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: { trigger: ref.current, start: "top 75%" },
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    // Hook this up to an email service (e.g. Resend, Formspree) in production.
    setStatus("sent");
  };

  return (
    <section id="contact" ref={ref} className="relative py-32 px-6 md:px-[6vw]">
      <div className="max-w-3xl mx-auto text-center">
        <p className="contact-reveal eyebrow-label mb-4">Get In Touch</p>
        <h2 className="contact-reveal font-display font-semibold text-[clamp(2rem,5vw,3.5rem)] mb-6">
          Let&apos;s build something
          <br />
          <span className="text-gradient-gold">worth remembering.</span>
        </h2>
        <p className="contact-reveal text-mist max-w-md mx-auto mb-12">
          Open to remote video editing work and collaborative web projects.
          Reach out below.
        </p>

        <form
          onSubmit={handleSubmit}
          className="contact-reveal glass rounded-2xl p-8 text-left grid gap-5"
        >
          <div className="grid md:grid-cols-2 gap-5">
            <input
              required
              type="text"
              placeholder="Your name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="bg-white/5 border border-white/10 focus:border-gold/60 rounded-lg px-4 py-3 text-sm outline-none transition-colors placeholder:text-mist/60"
            />
            <input
              required
              type="email"
              placeholder="Your email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="bg-white/5 border border-white/10 focus:border-gold/60 rounded-lg px-4 py-3 text-sm outline-none transition-colors placeholder:text-mist/60"
            />
          </div>
          <textarea
            required
            rows={4}
            placeholder="Tell me about your project..."
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            className="bg-white/5 border border-white/10 focus:border-gold/60 rounded-lg px-4 py-3 text-sm outline-none transition-colors resize-none placeholder:text-mist/60"
          />

          <MagneticButton
            className="justify-self-start inline-flex items-center gap-2 px-7 py-3 rounded-full bg-gold text-obsidian text-xs tracking-[0.15em] uppercase font-medium hover:bg-gold-light transition-colors duration-300"
          >
            {status === "sent" ? "Message Sent" : "Send Message"}
            {status === "sent" ? <FiMail size={14} /> : <FiSend size={14} />}
          </MagneticButton>
        </form>
      </div>
    </section>
  );
}
