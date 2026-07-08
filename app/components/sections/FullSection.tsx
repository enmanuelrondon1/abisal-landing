"use client";

import Image from "next/image";
import { useReveal } from "../../hooks/useReveal";
import Badge from "../ui/Badge";
import StaggerText from "../ui/StaggerText";
import type { Section } from "../../../config/product";

export default function FullSection({
  section,
  priority = false,
}: {
  section: Section;
  priority?: boolean;
}) {
  const { marker, context, title, description, align, image, imageAlt } = section;
  const { ref, isVisible } = useReveal<HTMLDivElement>();

  return (
    <section
      ref={ref}
      className={`reveal ${isVisible ? "is-visible" : ""} relative min-h-screen flex items-end overflow-hidden`}
    >
      {image && (
        <Image
          src={image}
          alt={imageAlt ?? ""}
          fill
          priority={priority}
          className="object-cover"
          sizes="100vw"
        />
      )}

      <div
        className="absolute inset-0 bg-gradient-to-t from-abyss-950 via-abyss-950/40 to-transparent"
        aria-hidden="true"
      />

      <div
        className={`relative z-10 w-full px-6 md:px-16 pb-20 md:pb-28 max-w-2xl ${
          align === "right" ? "ml-auto text-right" : ""
        }`}
      >
        <Badge marker={marker} context={context} align={align} />
        <StaggerText
          text={title}
          as="h2"
          className="font-display font-normal text-5xl md:text-7xl text-cream leading-[0.95] mb-4"
        />
        <p className="text-cream-dim text-base md:text-lg leading-relaxed max-w-md ml-0 mr-auto md:max-w-lg">
          {description}
        </p>
      </div>
    </section>
  );
}