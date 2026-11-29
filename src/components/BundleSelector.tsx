import { useId } from 'react'
import { BUNDLES, money, type BundleId } from '../data'

/** Radio-group bundle picker. Native radios keep arrow-key behaviour for free. */
export function BundleSelector({
  value,
  onChange,
  legend = 'Choose your bundle',
}: {
  value: BundleId
  onChange: (id: BundleId) => void
  legend?: string
}) {
  const name = useId()
  return (
    <fieldset className="grid gap-2">
      <legend className="sr-only">{legend}</legend>
      {BUNDLES.map((b) => {
        const checked = b.id === value
        const save = b.compareAt - b.price
        return (
          <label
            key={b.id}
            className={`group relative flex cursor-pointer items-center gap-4 rounded-[var(--radius-ctl)] border px-4 py-3 transition-[border-color,background-color] duration-200 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-moon ${
              checked ? 'border-moon bg-night-2/70' : 'border-line bg-night/60 hover:border-moon/40'
            }`}
          >
            <input
              type="radio"
              name={name}
              value={b.id}
              checked={checked}
              onChange={() => onChange(b.id)}
              className="peer sr-only"
            />
            <span
              aria-hidden="true"
              className={`grid size-5 shrink-0 place-items-center rounded-full border transition-colors duration-200 ${
                checked ? 'border-moon' : 'border-mist/50'
              }`}
            >
              <span
                className={`size-2.5 rounded-full bg-moon transition-transform duration-200 ease-[var(--ease-out)] ${
                  checked ? 'scale-100' : 'scale-0'
                }`}
              />
            </span>
            <span className="flex min-w-0 flex-1 flex-wrap items-center gap-x-2.5 gap-y-1">
              <span className="font-semibold">{b.label}</span>
              {b.badge && (
                <span className="rounded-full bg-moon/15 px-2 py-0.5 text-xs font-semibold text-moon">{b.badge}</span>
              )}
              <span className="w-full text-sm text-mist">
                {b.bottles * 30} nights · {money(b.perBottle)} a bottle
              </span>
            </span>
            <span className="text-right tabular">
              <span className="block font-semibold">{money(b.price)}</span>
              {save > 0 && <span className="block text-sm text-moon">Save {money(save)}</span>}
            </span>
          </label>
        )
      })}
    </fieldset>
  )
}
