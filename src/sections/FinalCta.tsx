import { useCart } from '../cart'
import { bundleById, money } from '../data'
import { StarField } from '../components/StarField'

function GuaranteeSeal() {
  return (
    <svg viewBox="0 0 160 160" className="size-40 shrink-0 md:size-56" role="img" aria-label="30-night money-back guarantee seal">
      <defs>
        <path id="seal-arc" d="M80 80 m-58 0 a58 58 0 1 1 116 0 a58 58 0 1 1 -116 0" />
      </defs>
      <circle cx="80" cy="80" r="76" fill="none" stroke="#efd6a2" strokeOpacity="0.5" />
      <circle cx="80" cy="80" r="44" fill="#efd6a2" />
      <text fontFamily="Hanken Grotesk Variable, sans-serif" fontSize="11" fontWeight="700" letterSpacing="3.2" fill="#efd6a2">
        <textPath href="#seal-arc">MONEY-BACK GUARANTEE · SLEEP OR REFUND ·</textPath>
      </text>
      <text x="80" y="84" textAnchor="middle" fontFamily="Gloock, Georgia, serif" fontSize="34" fill="#0a0f1e">
        30
      </text>
      <text x="80" y="102" textAnchor="middle" fontFamily="Hanken Grotesk Variable, sans-serif" fontSize="10" fontWeight="700" letterSpacing="2" fill="#0a0f1e">
        NIGHTS
      </text>
    </svg>
  )
}

export function FinalCta() {
  const { selected, add } = useCart()
  const bundle = bundleById(selected)
  return (
    <section aria-labelledby="final-title" className="relative overflow-hidden border-y border-line bg-night">
      <StarField className="absolute inset-0 h-full w-full" />
      <div className="wrap relative flex flex-col items-start gap-10 py-20 md:flex-row md:items-center md:justify-between md:py-28">
        <div className="max-w-[40rem]">
          <h2 id="final-title" className="h2">
            Thirty nights to sleep better, or your money back.
          </h2>
          <p className="lede mt-5">
            Try Nocta for 30 nights. If you are not falling asleep easier, email us and we refund your first order.
            No forms, no returns, keep the bottle.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <button type="button" className="btn btn-primary" onClick={() => add(selected)}>
              Add {bundle.label} to cart · {money(bundle.price)}
            </button>
            <a href="#pricing" className="btn btn-quiet">
              Compare bundles
            </a>
          </div>
        </div>
        <GuaranteeSeal />
      </div>
    </section>
  )
}
