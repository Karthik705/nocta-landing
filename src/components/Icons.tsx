import type { SVGProps } from 'react'

type P = SVGProps<SVGSVGElement>

const base = (p: P) => ({
  width: 24,
  height: 24,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.5,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true,
  ...p,
})

export const BagIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="M5 8h14l-1 12H6L5 8Z" />
    <path d="M9 8V6a3 3 0 0 1 6 0v2" />
  </svg>
)
export const ShieldIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="M12 3 5 6v5c0 4.5 3 8 7 10 4-2 7-5.5 7-10V6l-7-3Z" />
    <path d="m9 12 2 2 4-4" />
  </svg>
)
export const TruckIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="M3 6h11v10H3zM14 10h4l3 3v3h-7" />
    <circle cx="7" cy="17.5" r="1.8" />
    <circle cx="17.5" cy="17.5" r="1.8" />
  </svg>
)
export const LeafIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="M5 19c0-8 5-13 14-14 0 9-5 14-13 14" />
    <path d="M5 19 13 11" />
  </svg>
)
export const PlusIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="M12 5v14M5 12h14" />
  </svg>
)
export const MinusIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="M5 12h14" />
  </svg>
)
export const CloseIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="M6 6l12 12M18 6 6 18" />
  </svg>
)
export const CheckIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="m5 12.5 4.5 4.5L19 7.5" />
  </svg>
)
export const DashIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="M7 12h10" />
  </svg>
)
export const ChevronIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="m6 9 6 6 6-6" />
  </svg>
)
export const ArrowIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
)

export function Star({ filled = 1, className }: { filled?: number; className?: string }) {
  // filled: 0..1 portion of the star painted.
  const pct = Math.round(filled * 100)
  return (
    <svg viewBox="0 0 20 20" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`star-${pct}`}>
          <stop offset={`${pct}%`} stopColor="currentColor" />
          <stop offset={`${pct}%`} stopColor="currentColor" stopOpacity="0.25" />
        </linearGradient>
      </defs>
      <path
        d="M10 1.8l2.5 5.2 5.7.8-4.1 4 1 5.6L10 14.7l-5.1 2.7 1-5.6-4.1-4 5.7-.8z"
        fill={`url(#star-${pct})`}
      />
    </svg>
  )
}

export function Stars({ score, className = 'size-4' }: { score: number; className?: string }) {
  return (
    <span className="inline-flex gap-0.5 text-moon">
      {[0, 1, 2, 3, 4].map((i) => (
        <Star key={i} filled={Math.max(0, Math.min(1, score - i))} className={className} />
      ))}
    </span>
  )
}

/* Larger, two-tone benefit icons (40px). */
const big = (p: P) => ({ ...base(p), width: 40, height: 40, viewBox: '0 0 40 40', strokeWidth: 1.4 })

export const QuietMindIcon = (p: P) => (
  <svg {...big(p)}>
    <path d="M4 14c3-4 5 4 8 0s5 4 8 0 5 4 8 0 5 4 8 0" opacity="0.45" />
    <path d="M4 26c4-2 8-2 12 0s8 2 12 0 6-2 8-1" />
  </svg>
)
export const DriftIcon = (p: P) => (
  <svg {...big(p)}>
    <path d="M22 6a12 12 0 1 0 12 17A10 10 0 1 1 22 6Z" />
    <path d="M6 33h10M10 29h4" opacity="0.45" />
  </svg>
)
export const SunriseIcon = (p: P) => (
  <svg {...big(p)}>
    <path d="M10 27a10 10 0 0 1 20 0" />
    <path d="M4 31h32M20 9v5M8.5 15.5l3 3M31.5 15.5l-3 3" opacity="0.45" />
  </svg>
)
export const NoHormoneIcon = (p: P) => (
  <svg {...big(p)}>
    <circle cx="20" cy="20" r="14" />
    <path d="M10 30 30 10" opacity="0.45" />
    <path d="M15 20h10M20 15v10" />
  </svg>
)
