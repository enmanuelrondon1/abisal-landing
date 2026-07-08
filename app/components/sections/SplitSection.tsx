// app/components/sections/SplitSection.tsx

"use client";

import Image from "next/image";
import { useRef } from "react";
import { useReveal } from "../../hooks/useReveal";
import { useParallax } from "../../hooks/useParallax";
import { useTilt } from "../../hooks/useTilt";
import Badge from "../ui/Badge";
import StaggerText from "../ui/StaggerText";
import type { Section } from "../../../config/product";

export default function SplitSection({
  section,
  priority = false,
}: {
  section: Section;
  priority?: boolean;
}) {
  const { marker, context, title, description, align, image, imageAlt } = section;
  const { ref, isVisible } = useReveal<HTMLDivElement>();
  const imageWrapRef = useRef<HTMLDivElement>(null);
  const offset = useParallax(imageWrapRef, 24);
  const tilt = useTilt(6);

  return (
    <section className="relative min-h-[80vh] flex items-center px-6 md:px-16 py-20 md:py-28">
      <div
        ref={ref}
        className={`reveal ${isVisible ? "is-visible" : ""} max-w-lg w-full ${
          align === "right" ? "ml-auto text-right" : ""
        }`}
      >
        {image && (
          <div
            ref={(node) => {
              imageWrapRef.current = node;
              tilt.ref.current = node;
            }}
            onMouseMove={tilt.handleMouseMove}
            onMouseLeave={tilt.handleMouseLeave}
            className="group relative w-full aspect-[4/3] overflow-hidden mb-6"
            style={{ transformStyle: "preserve-3d", ...tilt.style }}
          >
            <div
              className="absolute inset-0 transition-transform duration-300 ease-out group-hover:scale-105"
              style={{ transform: `translateY(${offset}px)` }}
            >
              <Image
                src={image}
                alt={imageAlt ?? ""}
                fill
                priority={priority}
                className="object-cover brightness-[1.05] contrast-[1.05]"
                sizes="(max-width: 768px) 100vw, 32rem"
              />
            </div>
            <div
              className="absolute inset-0 ring-1 ring-inset ring-abyss-700/40 pointer-events-none"
              aria-hidden="true"
            />
          </div>
        )}

        <Badge marker={marker} context={context} align={align} />

        <StaggerText
          text={title}
          as="h2"
          className="font-display font-normal text-2xl md:text-4xl text-cream leading-tight mb-4"
        />

        <p className="text-cream-dim text-base md:text-lg leading-relaxed">
          {description}
        </p>
      </div>
    </section>
  );
}