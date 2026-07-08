import { Fragment } from "react";
import Hero from "./components/Hero";
import MetricCounter from "./components/MetricCounter";
import DynamicSection from "./components/sections";
import ProductMark from "./components/ProductMark";
import Button from "./components/ui/Button";
import Spec from "./components/ui/Spec";
import SectionDivider from "./components/ui/SectionDivider";
import { theme, product } from "../config/active";

export default function Home() {
  return (
    <main className="relative">
      <MetricCounter />
      <Hero />

      {product.sections.map((section, i) => (
        <Fragment key={`${section.marker}-${i}`}>
          {i > 0 && <SectionDivider />}
          <DynamicSection section={section} priority={i === 0} />
        </Fragment>
      ))}

      <section className="relative px-6 md:px-16 py-32 flex flex-col items-center text-center">
        <ProductMark className="w-40 h-40 mb-12" />

        <h2 className="font-display italic text-3xl md:text-5xl text-cream mb-6 max-w-xl">
          {product.closing.title}
        </h2>

        <p className="text-cream-dim max-w-md mb-10 leading-relaxed">
          {product.closing.description}
        </p>

        <dl className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12 max-w-2xl w-full">
          {product.specs.map((spec, i) => (
            <Spec
              key={spec.label}
              label={spec.label}
              value={spec.value}
              isLast={i === product.specs.length - 1}
            />
          ))}
        </dl>

        <Button>{product.ctaLabel}</Button>

        <p className="font-mono text-xs text-cream-dim mt-6">{product.ctaFootnote}</p>
      </section>

      <footer className="px-6 md:px-16 py-10 border-t border-abyss-700 flex flex-col md:flex-row justify-between items-center gap-4">
        <span className="font-display italic text-cream text-lg">{product.brand}</span>
        <span className="font-mono text-xs text-cream-dim">{product.footerNote}</span>
      </footer>
    </main>
  );
}