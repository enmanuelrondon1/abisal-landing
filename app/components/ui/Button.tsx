type ButtonProps = {
  children: React.ReactNode;
  variant?: "outline" | "solid";
  onClick?: () => void;
  type?: "button" | "submit";
};

export default function Button({
  children,
  variant = "outline",
  onClick,
  type = "button",
}: ButtonProps) {
  const base =
    "font-mono text-sm uppercase tracking-[0.15em] px-10 py-4 transition-all duration-300 relative overflow-hidden";

  const variants = {
    outline:
      "border border-accent text-accent hover:shadow-[0_0_24px_-4px_var(--color-accent)]",
    solid:
      "bg-accent text-abyss-950 hover:shadow-[0_0_24px_-4px_var(--color-accent)]",
  };

  return (
    <button type={type} onClick={onClick} className={`group ${base} ${variants[variant]}`}>
      <span className="relative z-10 group-hover:text-abyss-950 transition-colors duration-300">
        {children}
      </span>
      <span
        className="absolute inset-0 bg-accent scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300"
        aria-hidden="true"
      />
    </button>
  );
}