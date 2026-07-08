"use client";

import { useReveal } from "../../hooks/useReveal";
import StaggerText from "../ui/StaggerText";
import type { Section } from "../../../config/product";

export default function StatementSection({ section }: { section: Section }) {
  const { context, title, description } = section;
  const { ref, isVisible } = useReveal<HTMLDivElement>();

  return (
    <section className="relative min-h-[60vh] flex items-center justify-center px-6 md:px-16 py-32 md:py-40">
      <div
        ref={ref}
        className={`reveal ${isVisible ? "is-visible" : ""} max-w-2xl text-center`}
      >
        <span className="font-mono text-xs text-accent uppercase tracking-[0.2em] mb-6 block">
          {context}
        </span>
        <StaggerText
          text={title}
          as="h2"
          className="font-display italic font-light text-4xl md:text-7xl text-cream leading-[1.05] mb-8 block"
        />
        <p className="text-cream-dim text-base md:text-lg leading-relaxed max-w-lg mx-auto">
          {description}
        </p>
      </div>
    </section>
  );
}