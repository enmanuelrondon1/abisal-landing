type SpecProps = {
  label: string;
  value: string;
  isLast?: boolean;
};

export default function Spec({ label, value, isLast = false }: SpecProps) {
  return (
    <div
      className={`flex flex-col items-center px-4 ${
        !isLast ? "md:border-r md:border-abyss-700" : ""
      }`}
    >
      <dt className="font-mono text-[10px] uppercase tracking-[0.15em] text-cream-dim mb-2">
        {label}
      </dt>
      <dd className="font-display text-accent text-xl">{value}</dd>
    </div>
  );
}