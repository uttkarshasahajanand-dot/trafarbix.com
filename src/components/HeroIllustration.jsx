/**
 * Hero illustration: decorative revenue-growth chart panel. Purely illustrative, no text or figures.
 */
export default function HeroIllustration() {
  return (
    <div className="relative mx-auto w-full max-w-lg" aria-hidden="true">
      <svg viewBox="0 0 560 460" className="h-auto w-full" aria-hidden="true">
        <defs>
          <linearGradient id="hi-panel" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#1f2937" />
            <stop offset="100%" stopColor="#7c2d12" />
          </linearGradient>
          <linearGradient id="hi-gap" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fb923c" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#fb923c" stopOpacity="0.05" />
          </linearGradient>
        </defs>
        <rect width="560" height="460" rx="24" fill="url(#hi-panel)" />

        {/* chart card */}
        <rect x="32" y="32" width="496" height="260" rx="16" fill="#0f172a" fillOpacity="0.75" />
        <rect x="56" y="56" width="110" height="9" rx="4.5" fill="#9ca3af" />
        <rect x="56" y="74" width="70" height="9" rx="4.5" fill="#6b7280" />
        {[130, 170, 210, 250].map((y) => (
          <line key={y} x1="56" x2="504" y1={y} y2={y} stroke="#374151" strokeWidth="1" />
        ))}
        {/* gap area between revenue and cost */}
        <path d="M64 232 L172 212 L280 196 L388 150 L496 112 L496 202 L388 196 L280 206 L172 214 L64 218 Z" fill="url(#hi-gap)" />
        {/* cost line */}
        <polyline points="64,218 172,214 280,206 388,196 496,202" fill="none" stroke="#9ca3af" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="2 9" />
        {/* revenue line */}
        <polyline points="64,232 172,212 280,196 388,150 496,112" fill="none" stroke="#fb923c" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="496" cy="112" r="8" fill="#fb923c" />
        <circle cx="496" cy="112" r="14" fill="#fb923c" fillOpacity="0.25" />

        {/* three step cards */}
        {[
          { x: 32, id: 'a', fill: '#9ca3af' },
          { x: 202, id: 'b', fill: '#fb923c' },
          { x: 372, id: 'c', fill: '#ffffff' },
        ].map((c) => (
          <g key={c.id}>
            <rect x={c.x} y="316" width="156" height="112" rx="14" fill="#0f172a" fillOpacity="0.75" />
            <circle cx={c.x + 28} cy="348" r="10" fill={c.fill} />
            <rect x={c.x + 18} y="372" width="90" height="8" rx="4" fill="#6b7280" />
            <rect x={c.x + 18} y="392" width="60" height="6" rx="3" fill="#4b5563" />
          </g>
        ))}
      </svg>
    </div>
  )
}
