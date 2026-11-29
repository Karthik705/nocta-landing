import { CheckIcon, DashIcon } from '../components/Icons'

type Mark = boolean | string
const COLS = ['Nocta', 'Melatonin', 'Doing nothing'] as const
const ROWS: { label: string; values: [Mark, Mark, Mark] }[] = [
  { label: 'Hormone-free', values: [true, false, true] },
  { label: 'Calms a racing mind', values: [true, false, false] },
  { label: 'Wake up without grogginess', values: [true, 'Often not', true] },
  { label: 'Fine to take every night', values: [true, 'Short-term use', true] },
  { label: 'Vegan and gelatin-free', values: [true, 'Varies', '—'] },
  { label: 'Cost per night', values: ['From $0.83', '$0.10–0.40', 'Free, but costly'] },
]

function Cell({ v, lead }: { v: Mark; lead: boolean }) {
  if (v === true)
    return (
      <span className={`inline-flex items-center gap-2 ${lead ? 'text-moon' : 'text-paper'}`}>
        <CheckIcon />
        <span className="sr-only">Yes</span>
      </span>
    )
  if (v === false)
    return (
      <span className="inline-flex items-center text-mist/70">
        <DashIcon />
        <span className="sr-only">No</span>
      </span>
    )
  return <span className={lead ? 'font-semibold text-moon' : 'text-mist'}>{v}</span>
}

export function Comparison() {
  return (
    <section id="compare" aria-labelledby="compare-title" className="section">
      <div className="wrap">
        <h2 id="compare-title" className="h2 max-w-[40rem]">
          Nocta, melatonin, or another night of staring at the ceiling.
        </h2>

        <div className="mt-12 overflow-hidden rounded-[var(--radius-card)] border border-line">
          <table className="w-full table-fixed border-collapse text-left text-sm sm:text-base">
            <caption className="sr-only">How Nocta compares with melatonin and with taking nothing</caption>
            <thead>
              <tr className="border-b border-line">
                <th scope="col" className="w-[34%] px-3 py-5 font-sans text-sm font-semibold text-mist sm:px-5 md:px-7">
                  <span className="sr-only">Feature</span>
                </th>
                {COLS.map((c, i) => (
                  <th
                    key={c}
                    scope="col"
                    className={`px-2 py-5 align-bottom leading-tight sm:px-5 md:px-7 ${i === 0 ? 'bg-night-2 font-display text-xl text-moon sm:text-2xl' : 'font-sans font-semibold sm:text-lg'}`}
                  >
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {ROWS.map((r) => (
                <tr key={r.label} className="border-b border-line last:border-b-0">
                  <th scope="row" className="px-3 py-4 font-sans font-normal leading-snug sm:px-5 md:px-7">
                    {r.label}
                  </th>
                  {r.values.map((v, i) => (
                    <td key={i} className={`px-2 py-4 leading-snug tabular sm:px-5 md:px-7 ${i === 0 ? 'bg-night-2' : ''}`}>
                      <Cell v={v} lead={i === 0} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-sm text-mist">
          Melatonin is a hormone that shifts your body clock. It is mainly meant for short-term use, such as jet lag.
        </p>
      </div>
    </section>
  )
}
