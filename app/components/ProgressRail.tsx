"use client";

import { useEffect, useState } from "react";
import { product } from "../../config/product";

export default function ProgressRail() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const scrolled = window.scrollY;
      setProgress(scrollable > 0 ? Math.min(scrolled / scrollable, 1) : 0);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const markers = product.sections.map((s, i) => ({
    label: s.marker,
    position: 0.08 + (i / (product.sections.length - 1)) * 0.75,
  }));

  return (
    <div
      className="fixed left-4 md:left-8 top-0 h-screen w-px z-30 hidden sm:block"
      aria-hidden="true"
    >
      <div className="relative h-full">
        <div className="absolute inset-0 bg-abyss-700" />

        <div
          className="absolute top-0 left-0 w-px bg-gradient-to-b from-accent to-accent-dim transition-[height] duration-150 ease-out"
          style={{ height: `${progress * 100}%` }}
        />

        <div
          className="absolute left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-accent shadow-[0_0_8px_var(--color-accent)] transition-[top] duration-150 ease-out"
          style={{ top: `${progress * 100}%` }}
        />

        {markers.map((m) => (
          <div
            key={m.label}
            className="absolute left-0 flex items-center gap-2"
            style={{ top: `${m.position * 100}%` }}
          >
            <div className="w-1.5 h-px bg-cream-dim" />
            <span className="font-mono text-[9px] tracking-wider text-cream-dim uppercase whitespace-nowrap">
              {m.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}