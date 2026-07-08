"use client";

import { useEffect, useState, RefObject } from "react";

/** Progreso de 0 a 1 de cuánto se ha hecho scroll a través de un elemento */
export function useScrollProgress(ref: RefObject<HTMLElement | null>) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const handleScroll = () => {
      const rect = node.getBoundingClientRect();
      const height = rect.height || window.innerHeight;
      // 0 cuando el top del elemento está en la parte superior del viewport
      // 1 cuando ya se hizo scroll una altura completa del elemento
      const raw = -rect.top / height;
      setProgress(Math.min(Math.max(raw, 0), 1));
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [ref]);

  return progress;
}