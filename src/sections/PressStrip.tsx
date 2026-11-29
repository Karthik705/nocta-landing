/** "As seen in" strip. Every publication here is invented for the concept. */
const OUTLETS = [
  { name: 'The Lantern Review', cls: 'font-display text-[1.35rem] tracking-tight' },
  { name: 'HALFMOON', cls: 'font-sans text-[1.05rem] font-extrabold tracking-[0.32em]' },
  { name: 'Field & Pillow', cls: 'font-display italic text-[1.4rem]' },
  { name: 'LOWTIDE DAILY', cls: 'font-sans text-[0.95rem] font-semibold tracking-[0.18em]' },
  { name: 'quietude', cls: 'font-sans text-[1.5rem] font-light lowercase tracking-tight' },
]

export function PressStrip() {
  return (
    <section aria-labelledby="press-title" className="border-y border-line bg-night/50">
      <div className="wrap flex flex-col items-center gap-5 py-9 md:flex-row md:justify-between md:gap-10">
        <h2 id="press-title" className="shrink-0 font-sans text-sm font-semibold text-mist">
          As seen in
        </h2>
        <ul className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4 text-paper/75 md:justify-end">
          {OUTLETS.map((o) => (
            <li key={o.name} className={`whitespace-nowrap leading-none ${o.cls}`}>
              {o.name}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
