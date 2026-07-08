//app/components/Hero.tsx

"use client";

import { useRef } from "react";
import { useScrollProgress } from "../hooks/useScrollProgress";
import ProductMark from "./ProductMark";
import { product } from "../../config/product";

export default function Hero() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const progress = useScrollProgress(sectionRef);

  const sinkY = progress * 80;
  const blur = progress * 6;
  const opacity = 1 - progress * 0.9;
  const scale = 1 - progress * 0.08;

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-6"
    >
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 50% 45%, var(--color-abyss-800) 0%, var(--color-abyss-900) 55%, var(--color-abyss-950) 100%)",
        }}
        aria-hidden="true"
      />

      <Bubbles />

      <div
        className="relative z-10 flex flex-col items-center"
        style={{
          transform: `translateY(${sinkY}px) scale(${scale})`,
          filter: `blur(${blur}px)`,
          opacity,
        }}
      >
        <p className="font-mono text-xs tracking-[0.25em] text-cream-dim uppercase mb-8 animate-fade-in">
          {product.certificationLabel}
        </p>

        <h1 className="text-center font-display font-light italic text-[clamp(2.75rem,9vw,7rem)] leading-[0.95] text-cream animate-fade-in-slow">
          {product.brand}
        </h1>

        <p className="max-w-md text-center text-cream-dim text-base md:text-lg mt-6 leading-relaxed animate-fade-in-slow">
          {product.description}
        </p>

        <ProductMark className="w-24 h-24 mt-10 animate-fade-in-slower" />

        <div className="mt-8 flex flex-col items-center gap-2 animate-fade-in-slower">
          <div className="w-px h-10 bg-gradient-to-b from-accent-dim to-transparent" />
          <span className="font-mono text-[10px] tracking-[0.2em] text-cream-dim uppercase">
            {product.scrollCta}
          </span>
        </div>
      </div>
    </section>
  );
}

function Bubbles() {
  const bubbles = Array.from({ length: 14 });
  return (
    <div className="absolute inset-0 z-[1] pointer-events-none" aria-hidden="true">
      {bubbles.map((_, i) => {
        const left = (i * 137) % 100;
        const size = 2 + (i % 4);
        const duration = 10 + (i % 6) * 2;
        const delay = (i % 7) * 1.3;
        return (
          <span
            key={i}
            className="absolute rounded-full bg-accent/20"
            style={{
              left: `${left}%`,
              bottom: "-10px",
              width: size,
              height: size,
              animation: `bubble-rise ${duration}s linear ${delay}s infinite`,
            }}
          />
        );
      })}
    </div>
  );
}