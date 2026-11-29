const PROBLEMS = [
  { title: 'Your body is tired but your head keeps going.', body: 'The day replays the second the lights go off. Tomorrow’s list starts writing itself.' },
  { title: 'Screens keep you switched on.', body: 'Late scrolling keeps your brain in daytime mode long after you put the phone down.' },
  { title: 'Melatonin can leave a hangover.', body: 'Many people wake groggy after melatonin, a hormone dose designed for jet lag.' },
]

/** The busy-mind line becomes a calm line: the mechanism, drawn. */
function MindLine() {
  return (
    <svg viewBox="0 0 520 226" className="h-auto w-full" role="img" aria-label="A jagged line for a racing mind that smooths into a slow wave for winding down">
      <path
        d="M0 100 L20 26 L36 170 L52 40 L66 176 L84 18 L98 150 L114 44 L128 160 L144 60 L160 140 L178 72 L196 124 L214 84 L232 110 L250 96"
        fill="none"
        stroke="#a3abc2"
        strokeOpacity="0.55"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M250 96 C 290 78, 310 116, 350 102 S 420 88, 450 98 S 500 104, 520 98"
        fill="none"
        stroke="#efd6a2"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <circle cx="250" cy="96" r="5" fill="#efd6a2" />
      <text x="0" y="222" fill="#a3abc2" fontSize="19" fontFamily="Hanken Grotesk Variable, sans-serif">
        A racing mind
      </text>
      <text x="520" y="222" textAnchor="end" fill="#efd6a2" fontSize="19" fontFamily="Hanken Grotesk Variable, sans-serif">
        Winding down
      </text>
    </svg>
  )
}

export function ProblemSolution() {
  return (
    <section aria-labelledby="problem-title" className="section">
      <div className="wrap">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <div>
            <h2 id="problem-title" className="h2">
              Lying awake is a racing-mind problem.
            </h2>
            <ul className="mt-10 grid gap-7">
              {PROBLEMS.map((p) => (
                <li key={p.title} className="border-t border-line pt-6">
                  <h3 className="font-sans text-lg font-semibold">{p.title}</h3>
                  <p className="mt-1.5 text-mist">{p.body}</p>
                </li>
              ))}
            </ul>
          </div>

          <div className="panel flex flex-col justify-center gap-10 self-start p-7 md:p-10 lg:mt-3">
            <div>
              <h3 className="text-[clamp(1.75rem,1.4rem+1.4vw,2.5rem)]">
                Nocta turns the volume down, so sleep can arrive.
              </h3>
              <p className="mt-4 text-mist">
                Magnesium helps your muscles and nervous system relax. L‑theanine, the amino acid found in green tea,
                is linked to the alpha brain waves of a relaxed mind. Together they help you wind down so sleep can take over.
              </p>
            </div>
            <MindLine />
          </div>
        </div>
      </div>
    </section>
  )
}
