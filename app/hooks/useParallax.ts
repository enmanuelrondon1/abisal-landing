"use client";

import { useEffect, useState, RefObject } from "react";

export function useParallax(ref: RefObject<HTMLElement | null>, intensity = 20) {
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const handleScroll = () => {
      const rect = node.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      // progreso de -1 (arriba) a 1 (abajo) relativo al viewport
      const progress = (rect.top - windowHeight / 2) / windowHeight;
      setOffset(progress * intensity);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [ref, intensity]);

  return offset;
}