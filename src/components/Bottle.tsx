import { useId } from 'react'

/** Amber-glass Nocta bottle with a paper label, drawn in SVG. */
export function Bottle({ className, title }: { className?: string; title?: string }) {
  const uid = useId().replace(/:/g, '')
  const glass = `glass-${uid}`
  const label = `label-${uid}`
  const cap = `cap-${uid}`
  return (
    <svg
      viewBox="0 0 200 320"
      className={className}
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      <defs>
        <linearGradient id={glass} x1="0" x2="1">
          <stop offset="0" stopColor="#3f1f08" />
          <stop offset="0.18" stopColor="#7a4214" />
          <stop offset="0.42" stopColor="#b9742c" />
          <stop offset="0.6" stopColor="#94561c" />
          <stop offset="1" stopColor="#3a1c07" />
        </linearGradient>
        <linearGradient id={label} x1="0" x2="1">
          <stop offset="0" stopColor="#c9c1b2" />
          <stop offset="0.25" stopColor="#f1ece2" />
          <stop offset="0.6" stopColor="#f4efe6" />
          <stop offset="1" stopColor="#b8b0a1" />
        </linearGradient>
        <linearGradient id={cap} x1="0" x2="1">
          <stop offset="0" stopColor="#121a33" />
          <stop offset="0.35" stopColor="#2a3766" />
          <stop offset="0.65" stopColor="#1c2750" />
          <stop offset="1" stopColor="#0d1428" />
        </linearGradient>
      </defs>

      {/* cap */}
      <rect x="56" y="6" width="88" height="50" rx="9" fill={`url(#${cap})`} />
      {Array.from({ length: 10 }, (_, i) => (
        <line key={i} x1={64 + i * 8} x2={64 + i * 8} y1="12" y2="50" stroke="#ffffff" strokeOpacity="0.07" strokeWidth="2" />
      ))}
      {/* neck */}
      <rect x="64" y="54" width="72" height="14" fill="#4a250a" />
      {/* body */}
      <path
        d="M38 100 Q38 70 68 66 L132 66 Q162 70 162 100 L162 288 Q162 314 136 314 L64 314 Q38 314 38 288 Z"
        fill={`url(#${glass})`}
      />
      <path d="M52 92 Q54 80 66 78" stroke="#fff" strokeOpacity="0.25" strokeWidth="4" fill="none" strokeLinecap="round" />
      <rect x="50" y="104" width="7" height="190" rx="3.5" fill="#fff" opacity="0.13" />

      {/* label */}
      <rect x="38" y="132" width="124" height="142" fill={`url(#${label})`} />
      <path
        d="M100 150 a11 11 0 1 0 9 17 a9 9 0 1 1 -9 -17 z"
        fill="#0a0f1e"
        transform="translate(-4 0)"
      />
      <text x="100" y="200" textAnchor="middle" fontFamily="Gloock, Georgia, serif" fontSize="27" fill="#0a0f1e" letterSpacing="2">
        NOCTA
      </text>
      <text x="100" y="218" textAnchor="middle" fontFamily="Hanken Grotesk Variable, sans-serif" fontSize="8.5" fontWeight="700" fill="#0a0f1e" letterSpacing="2.4">
        SLEEP GUMMIES
      </text>
      <line x1="66" x2="134" y1="230" y2="230" stroke="#0a0f1e" strokeOpacity="0.25" />
      <text x="100" y="246" textAnchor="middle" fontFamily="Hanken Grotesk Variable, sans-serif" fontSize="8" fill="#0a0f1e" fillOpacity="0.8">
        Magnesium + L-Theanine
      </text>
      <text x="100" y="260" textAnchor="middle" fontFamily="Hanken Grotesk Variable, sans-serif" fontSize="7" fill="#0a0f1e" fillOpacity="0.6">
        60 gummies · 0 mg melatonin
      </text>
    </svg>
  )
}

/** A half-moon gummy: matte, slightly translucent pectin with a dusting of sugar. */
const SUGAR = [
  [22, 14], [14, 24], [12, 36], [20, 46], [31, 52], [26, 30], [18, 18], [16, 42], [36, 54], [24, 22], [10, 30],
]

export function Gummy({ className, tone = '#c98a3e' }: { className?: string; tone?: string }) {
  const uid = useId().replace(/:/g, '')
  const shape = 'M30 6 a24 24 0 1 0 22 33 a19 19 0 1 1 -22 -33 z'
  return (
    <svg viewBox="0 0 60 60" className={className} aria-hidden="true">
      <defs>
        <radialGradient id={`g-${uid}`} cx="0.3" cy="0.55" r="0.75">
          <stop offset="0" stopColor="#f0c27c" />
          <stop offset="0.55" stopColor={tone} />
          <stop offset="1" stopColor="#8a4f1c" />
        </radialGradient>
        <clipPath id={`c-${uid}`}>
          <path d={shape} />
        </clipPath>
      </defs>
      <path d={shape} fill={`url(#g-${uid})`} />
      {/* light passing through the thin inner edge */}
      <path d="M33 10 a19 19 0 0 0 17 28" fill="none" stroke="#f6d49a" strokeOpacity="0.35" strokeWidth="2.5" clipPath={`url(#c-${uid})`} />
      <g fill="#fff4e0" clipPath={`url(#c-${uid})`}>
        {SUGAR.map(([x, y], i) => (
          <rect key={i} x={x} y={y} width="1.4" height="1.4" rx="0.3" opacity={0.45 + (i % 3) * 0.15} transform={`rotate(${i * 37} ${x} ${y})`} />
        ))}
      </g>
    </svg>
  )
}
