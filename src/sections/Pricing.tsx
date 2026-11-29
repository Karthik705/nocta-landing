import { useCart } from '../cart'
import { BUNDLES, money } from '../data'
import { Bottle } from '../components/Bottle'
import { CheckIcon } from '../components/Icons'

/** The offer again for scrollers: three bundles, each one picture of what arrives. */
export function Pricing() {
  const { add, select } = useCart()
  return (
    <section id="pricing" aria-labelledby="pricing-title" className="section">
      <div className="wrap">
        <h2 id="pricing-title" className="h2 max-w-[38rem]">
          Pick a supply and save up to $54.
        </h2>

        <ul className="mt-12 grid gap-4 lg:grid-cols-3">
          {BUNDLES.map((b) => {
            const featured = b.id === 'three'
            const save = b.compareAt - b.price
            return (
              <li
                key={b.id}
                className={`relative flex flex-col rounded-[var(--radius-card)] border p-7 ${
                  featured ? 'border-moon bg-night-2' : 'border-line bg-night'
                }`}
              >
                {b.badge && (
                  <span
                    className={`absolute right-5 top-5 rounded-full px-2.5 py-1 text-xs font-semibold ${
                      featured ? 'bg-moon text-ink' : 'bg-moon/15 text-moon'
                    }`}
                  >
                    {b.badge}
                  </span>
                )}
                <div aria-hidden="true" className="flex h-40 items-end justify-center gap-1.5">
                  {Array.from({ length: Math.min(b.bottles, 6) }, (_, i) => (
                    <Bottle key={i} className="h-auto min-w-0 max-w-[4.6rem] flex-1" />
                  ))}
                </div>
                <h3 className="mt-6 font-sans text-xl font-semibold">{b.label}</h3>
                <p className="text-sm text-mist">{b.bottles * 30}-night supply</p>
                <p className="mt-5 flex items-baseline gap-2.5 tabular">
                  <span className="font-display text-5xl text-moon">{money(b.price)}</span>
                  {save > 0 && (
                    <s className="text-mist">
                      <span className="sr-only">was </span>
                      {money(b.compareAt)}
                    </s>
                  )}
                </p>
                <ul className="mt-5 grid gap-2 text-[0.95rem]">
                  <li className="flex gap-2.5">
                    <CheckIcon className="size-5 shrink-0 text-moon" />
                    {money(b.perBottle)} a bottle{save > 0 ? `, you save ${money(save)}` : ''}
                  </li>
                  <li className="flex gap-2.5">
                    <CheckIcon className="size-5 shrink-0 text-moon" />
                    {b.price >= 50 ? 'Free shipping' : 'Ships for $5.95'}
                  </li>
                  <li className="flex gap-2.5">
                    <CheckIcon className="size-5 shrink-0 text-moon" />
                    30-night money-back guarantee
                  </li>
                </ul>
                <button
                  type="button"
                  className={`btn mt-7 w-full ${featured ? 'btn-primary' : 'btn-quiet'}`}
                  onClick={() => {
                    select(b.id)
                    add(b.id)
                  }}
                >
                  Add {b.label} to cart
                </button>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
