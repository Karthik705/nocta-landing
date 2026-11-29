import { DriftIcon, NoHormoneIcon, QuietMindIcon, SunriseIcon } from '../components/Icons'
import { Gummy } from '../components/Bottle'

const BENEFITS = [
  { icon: QuietMindIcon, title: 'A quieter mind at bedtime', body: 'L‑theanine takes the edge off the thought loop, so you stop rehearsing tomorrow.' },
  { icon: DriftIcon, title: 'Drift off sooner', body: 'Relaxed muscles and a calm head make it easier to fall asleep and stay there.' },
  { icon: SunriseIcon, title: 'Wake up clear', body: 'No hormone dose to wear off. Mornings start with your head, not a haze.' },
  { icon: NoHormoneIcon, title: 'Zero melatonin', body: 'Nothing that resets your body clock. Take it tonight, skip it tomorrow, no fuss.' },
]

export function Benefits() {
  return (
    <section aria-labelledby="benefits-title" className="section bg-night/40">
      <div className="wrap grid items-center gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div className="relative order-2 mx-auto aspect-square w-full max-w-[30rem] lg:order-1">
          {/* A close look at the gummies themselves. */}
          <div aria-hidden="true" className="absolute inset-[8%] rounded-full border border-line" />
          <div aria-hidden="true" className="absolute inset-[22%] rounded-full border border-line" />
          <Gummy className="absolute left-[24%] top-[20%] w-[42%] rotate-[-12deg] drop-shadow-[0_20px_24px_rgb(0_0_0/0.5)]" />
          <Gummy className="absolute bottom-[16%] right-[14%] w-[30%] rotate-[150deg] drop-shadow-[0_16px_20px_rgb(0_0_0/0.5)]" tone="#e2bd78" />
          <Gummy className="absolute bottom-[22%] left-[14%] w-[20%] rotate-[60deg] drop-shadow-[0_12px_16px_rgb(0_0_0/0.5)]" />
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
