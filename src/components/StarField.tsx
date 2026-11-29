/** A still, sparse star field. Positions come from a fixed seed so every render matches. */
function rand(seed: number) {
  let s = seed
  return () => {
    s = (s * 16807) % 2147483647
    return s / 2147483647
  }
}

const r = rand(42)
const STARS = Array.from({ length: 70 }, () => ({
  x: r() * 100,
  y: r() * 100,
  size: r() < 0.85 ? 0.07 : 0.13,
  o: 0.2 + r() * 0.45,
}))

export function StarField({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      {STARS.map((s, i) => (
        <circle key={i} cx={s.x} cy={s.y} r={s.size} fill="#f1ece2" opacity={s.o} />
      ))}
    </svg>
  )
}
