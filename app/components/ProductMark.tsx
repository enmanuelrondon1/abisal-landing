export default function ProductMark({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 240 240"
      className={className}
      role="img"
      aria-label="Esfera del reloj Abisal en movimiento"
    >
      <defs>
        <radialGradient id="dial-gradient" cx="50%" cy="40%" r="70%">
          <stop offset="0%" stopColor="#0E1B1F" />
          <stop offset="100%" stopColor="#060B0E" />
        </radialGradient>
        <linearGradient id="bezel-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#9AA0A6" />
          <stop offset="50%" stopColor="#5C6166" />
          <stop offset="100%" stopColor="#9AA0A6" />
        </linearGradient>
      </defs>

      <circle cx="120" cy="120" r="118" fill="url(#bezel-gradient)" />
      <circle cx="120" cy="120" r="110" fill="url(#dial-gradient)" stroke="#1A2E33" strokeWidth="1" />
      <circle cx="120" cy="120" r="98" fill="none" stroke="#1A2E33" strokeWidth="1" />

      {Array.from({ length: 60 }).map((_, i) => {
        const isHour = i % 5 === 0;
        const angle = (i * 6 * Math.PI) / 180;
        const outer = 98;
        const inner = isHour ? 84 : 92;
        const x1 = Number((120 + Math.sin(angle) * outer).toFixed(3));
        const y1 = Number((120 - Math.cos(angle) * outer).toFixed(3));
        const x2 = Number((120 + Math.sin(angle) * inner).toFixed(3));
        const y2 = Number((120 - Math.cos(angle) * inner).toFixed(3));
        return (
          <line
            key={i}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke={isHour ? "var(--color-accent)" : "#5C6166"}
            strokeWidth={isHour ? 2.5 : 1}
            strokeLinecap="round"
          />
        );
      })}

      <rect x="150" y="113" width="16" height="14" rx="2" fill="#E8E4D9" opacity="0.9" />
      <text x="158" y="124" fontSize="9" fontFamily="monospace" textAnchor="middle" fill="#060B0E">
        18
      </text>

      <text x="120" y="78" fontSize="9" letterSpacing="1.5" textAnchor="middle" fill="#9A968B" fontFamily="monospace">
        ABISAL
      </text>
      <text x="120" y="160" fontSize="6.5" letterSpacing="1" textAnchor="middle" fill="#5C6166" fontFamily="monospace">
        300M AUTOMATIC
      </text>

      <g>
        <line x1="120" y1="120" x2="120" y2="68" stroke="#E8E4D9" strokeWidth="4" strokeLinecap="round" />
        <animateTransform attributeName="transform" type="rotate" from="0 120 120" to="360 120 120" dur="43200s" repeatCount="indefinite" />
      </g>

      <g>
        <line x1="120" y1="120" x2="120" y2="42" stroke="#E8E4D9" strokeWidth="3" strokeLinecap="round" />
        <animateTransform attributeName="transform" type="rotate" from="0 120 120" to="360 120 120" dur="3600s" repeatCount="indefinite" />
      </g>

      <g>
        <line x1="120" y1="138" x2="120" y2="34" stroke="var(--color-accent)" strokeWidth="1.25" strokeLinecap="round" />
        <circle cx="120" cy="138" r="3.5" fill="var(--color-accent)" />
        <animateTransform attributeName="transform" type="rotate" from="0 120 120" to="360 120 120" dur="60s" repeatCount="indefinite" />
      </g>

      <circle cx="120" cy="120" r="4.5" fill="#060B0E" stroke="var(--color-accent)" strokeWidth="1.5" />
    </svg>
  );
}