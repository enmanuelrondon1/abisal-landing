type BadgeProps = {
  marker: string;
  context: string;
  align?: "left" | "right";
};

export default function Badge({ marker, context, align = "left" }: BadgeProps) {
  return (
    <div
      className={`flex items-baseline gap-3 mb-4 ${
        align === "right" ? "justify-end" : ""
      }`}
    >
      <span className="font-mono text-accent text-sm tabular-nums">{marker}</span>
      <span className="h-px w-8 bg-accent-dim" aria-hidden="true" />
      <span className="font-mono text-xs text-cream-dim uppercase tracking-[0.15em]">
        {context}
      </span>
    </div>
  );
}