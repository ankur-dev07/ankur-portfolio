"use client";

import { useEffect, useState } from "react";

export default function ScrollProgress() {
  const [scale, setScale] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setScale(docHeight > 0 ? scrollTop / docHeight : 0);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="fixed top-0 left-0 right-0 h-[2px] z-[90] bg-transparent">
      <div
        className="h-full bg-gradient-to-r from-gold-dim via-gold to-gold-light origin-left transition-transform duration-100 ease-linear"
        style={{ transform: `scaleX(${scale})` }}
      />
    </div>
  );
}
