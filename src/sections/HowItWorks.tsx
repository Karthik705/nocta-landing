const STEPS = [
  { time: '9:30 pm', title: 'Take two gummies', body: 'Thirty minutes before bed, with or without food. Honey-chamomile flavor, no aftertaste.' },
  { time: '10:00 pm', title: 'Let the day go quiet', body: 'Lights low, phone away. You feel loose and unhurried, not sedated.' },
  { time: '7:00 am', title: 'Wake up clear', body: 'No fog to shake off. Give it a week of nights to settle into the routine.' },
]

/** A night drawn as a timeline: the times carry the sequence, not step numbers. */
export function HowItWorks() {
  return (
    <section aria-labelledby="how-title" className="section">
      <div className="wrap">
        <h2 id="how-title" className="h2 max-w-[40rem]">
          How it works, in one evening.
        </h2>
        <ol className="relative mt-14 grid gap-10 md:grid-cols-3 md:gap-8">
          <span aria-hidden="true" className="absolute left-[7px] top-2 h-[calc(100%-1rem)] w-px bg-line md:left-0 md:top-[7px] md:h-px md:w-full" />
          {STEPS.map((s, i) => (
            <li key={s.time} className="relative pl-10 md:pl-0 md:pt-10">
              <span
                aria-hidden="true"
                className={`absolute left-0 top-1 size-[15px] rounded-full border md:top-0 ${
                  i === 2 ? 'border-moon bg-moon' : 'border-moon bg-ink'
                }`}
              />
              <p className="font-display text-3xl text-moon tabular">{s.time}</p>
              <h3 className="mt-3 font-sans text-lg font-semibold">{s.title}</h3>
              <p className="mt-1.5 max-w-[22rem] text-mist">{s.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
