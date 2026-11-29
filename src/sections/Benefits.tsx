import type { ComponentType, SVGProps } from 'react'
import { DriftIcon, QuietMindIcon, SunriseIcon } from '../components/Icons'
import { Gummy } from '../components/Bottle'

/** "0 mg" set as a numeral reads faster than any drawn symbol for zero melatonin. */
const ZeroMg: ComponentType<SVGProps<SVGSVGElement>> = ({ className }) => (
  <span aria-hidden="true" className={`block h-10 font-display text-[2.1rem] leading-10 ${className ?? ''}`}>
    0<span className="ml-0.5 font-sans text-base">mg</span>
  </span>
)

const BENEFITS = [
  { icon: QuietMindIcon, title: 'Fewer racing thoughts at bedtime', body: 'L‑theanine takes the edge off the thought loop, so you stop rehearsing tomorrow.' },
  { icon: DriftIcon, title: 'Drift off sooner', body: 'Relaxed muscles and a slower head make it easier to fall asleep and stay there.' },
  { icon: SunriseIcon, title: 'Wake up clear', body: 'There is no hormone dose to wear off, so mornings start clear.' },
  { icon: ZeroMg, title: 'Zero melatonin', body: 'Nothing that resets your body clock. Take it tonight, skip it tomorrow, no fuss.' },
]

export function Benefits() {
  return (
    <section aria-labelledby="benefits-title" className="section bg-night/40">
      <div className="wrap grid items-center gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div aria-hidden="true" className="relative order-2 mx-auto grid aspect-square w-full max-w-[26rem] place-items-center lg:order-1">
          <div className="absolute inset-0 rounded-full bg-night-2/50" />
          <div className="relative flex items-end gap-[6%]">
            <Gummy className="w-[42%] -rotate-12 drop-shadow-[0_18px_22px_rgb(0_0_0/0.5)]" />
            <Gummy className="w-[42%] translate-y-[8%] rotate-[160deg] drop-shadow-[0_18px_22px_rgb(0_0_0/0.5)]" tone="#d99a4a" />
          </div>
        </div>

        <div className="order-1 lg:order-2">
          <h2 id="benefits-title" className="h2">
            What two gummies do for your night.
          </h2>
          <ul className="mt-10 grid gap-x-10 gap-y-9 sm:grid-cols-2">
            {BENEFITS.map(({ icon: Icon, title, body }) => (
              <li key={title}>
                <Icon className="text-moon" />
                <h3 className="mt-4 font-sans text-lg font-semibold">{title}</h3>
                <p className="mt-1.5 text-mist">{body}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
