import { m } from 'framer-motion'
import { useCart } from '../cart'
import { RATING, bundleById, money } from '../data'
import { BottleStage } from '../components/BottleStage'
import { BundleSelector } from '../components/BundleSelector'
import { LeafIcon, ShieldIcon, Stars, TruckIcon } from '../components/Icons'
import { StarField } from '../components/StarField'

const enter = (delay: number) => ({
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: [0.23, 1, 0.32, 1] as const, delay },
})

const TRUST = [
  { icon: ShieldIcon, label: '30-night guarantee' },
  { icon: TruckIcon, label: 'Free shipping over $50' },
  { icon: LeafIcon, label: 'Vegan, gelatin-free' },
]

export function Hero() {
  const { selected, select, add } = useCart()
  const bundle = bundleById(selected)

  return (
    <section id="top" aria-labelledby="hero-title" className="relative overflow-hidden">
      <StarField className="absolute inset-0 h-full w-full" />
      <div className="wrap relative grid gap-x-14 gap-y-8 pb-16 pt-8 lg:grid-cols-2 lg:grid-rows-[auto_1fr] lg:gap-y-6 lg:pb-20 lg:pt-8">
        <div className="lg:col-start-1 lg:self-end">
          <m.h1 id="hero-title" {...enter(0)} className="text-[clamp(2.9rem,2rem+3.4vw,4.6rem)]">
            Fall asleep,
            <br />
            <span className="text-moon">not apart.</span>
          </m.h1>
          <m.p {...enter(0.06)} className="mt-4 max-w-[34rem] text-lg text-mist">
            Two magnesium and L‑theanine gummies, thirty minutes before bed. Your mind slows down, sleep comes
            sooner, and you wake without the melatonin fog.
          </m.p>
        </div>

        <m.div
          {...enter(0.15)}
          className="mx-auto w-full max-w-[28rem] lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:max-w-none lg:self-center"
        >
          <BottleStage square bottles={bundle.bottles} label={`${bundle.label} of Nocta sleep gummies under a low moon`} />
        </m.div>

        <m.div {...enter(0.12)} className="lg:col-start-1 lg:row-start-2">
          <a href="#reviews" className="inline-flex min-h-11 items-center gap-2.5 text-sm text-mist hover:text-paper">
            <Stars score={RATING.score} />
            <span>
              <strong className="font-semibold text-paper">{RATING.score}</strong> from{' '}
              {RATING.count.toLocaleString('en-US')} reviews
            </span>
          </a>

          <p className="mb-3 mt-1 flex flex-wrap items-baseline gap-x-3 gap-y-1 tabular">
            <span className="font-display text-4xl text-moon">{money(bundle.price)}</span>
            {bundle.compareAt > bundle.price && (
              <s className="text-mist">
                <span className="sr-only">was </span>
                {money(bundle.compareAt)}
              </s>
            )}
            <span className="text-sm text-mist">{money(bundle.perBottle)} a bottle · 30 nights each</span>
          </p>

          <BundleSelector value={selected} onChange={select} />

          <button
            id="hero-cta"
            type="button"
            className="btn btn-primary mt-4 w-full text-[1.05rem]"
            onClick={() => add(selected)}
          >
            Add {bundle.label} to cart · {money(bundle.price)}
          </button>

          <ul className="mt-5 grid grid-cols-3 gap-3 text-center text-[0.8rem] leading-snug text-mist sm:text-sm">
            {TRUST.map(({ icon: Icon, label }) => (
              <li key={label} className="flex flex-col items-center gap-1.5">
                <Icon className="text-moon" />
                {label}
              </li>
            ))}
          </ul>
        </m.div>
      </div>
    </section>
  )
}
