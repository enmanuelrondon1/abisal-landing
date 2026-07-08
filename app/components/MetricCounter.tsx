"use client";

import { useEffect, useState } from "react";
import { product } from "../../config/product";

export default function MetricCounter() {
  const [value, setValue] = useState(0);

  useEffect(() => {
    function onScroll() {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const progress = scrollable > 0 ? window.scrollY / scrollable : 0;
      setValue(Math.round(progress * product.metricMax));
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className="fixed bottom-6 right-6 z-50 flex items-baseline gap-1.5 font-mono text-cream-dim"
      aria-hidden="true"
    >
      <span className="text-accent text-lg tabular-nums">{value}</span>
      <span className="text-xs">{product.metricUnit}</span>
    </div>
  );
}