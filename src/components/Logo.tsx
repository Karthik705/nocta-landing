/** Nocta wordmark: a crescent tucked against the N. */
export function Logo({ className = '' }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 text-paper ${className}`}>
      <svg viewBox="0 0 24 24" className="size-5 text-moon" aria-hidden="true">
        <path d="M14 3a9 9 0 1 0 7 13A7.5 7.5 0 1 1 14 3Z" fill="currentColor" />
      </svg>
      <span className="font-display text-[1.45rem] leading-none tracking-[0.06em]">Nocta</span>
    </span>
  )
}
