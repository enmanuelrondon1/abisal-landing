"use client";

import { useReveal } from "../../hooks/useReveal";

type StaggerTextProps = {
  text: string;
  as?: "h1" | "h2" | "h3";
  className?: string;
};

export default function StaggerText({ text, as = "h2", className = "" }: StaggerTextProps) {
  const { ref, isVisible } = useReveal<HTMLHeadingElement>();
  const words = text.split(" ");
  const Tag = as;

  return (
    <Tag ref={ref} className={className}>
      {words.map((word, i) => (
        <span key={i} className="inline-block overflow-hidden align-bottom">
          <span
            className="inline-block"
            style={{
              transform: isVisible ? "translateY(0)" : "translateY(110%)",
              opacity: isVisible ? 1 : 0,
              transition: `transform 0.6s cubic-bezier(0.22, 1, 0.36, 1) ${i * 0.045}s, opacity 0.5s ease-out ${i * 0.045}s`,
            }}
          >
            {word}
            {i < words.length - 1 ? "\u00A0" : ""}
          </span>
        </span>
      ))}
    </Tag>
  );
}