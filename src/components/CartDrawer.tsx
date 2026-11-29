import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, m, useReducedMotion } from 'framer-motion'
import { useCart } from '../cart'
import { FREE_SHIPPING_FROM, bundleById, money } from '../data'
import { Bottle } from './Bottle'
import { CloseIcon, MinusIcon, PlusIcon } from './Icons'

const DRAWER_EASE = [0.32, 0.72, 0, 1] as const

export function CartDrawer() {
  const { open, closeCart, lines, setQty, subtotal, shipping, total, count } = useCart()
  const reduce = useReducedMotion()
  const panel = useRef<HTMLDivElement>(null)
  const closeBtn = useRef<HTMLButtonElement>(null)
  const [note, setNote] = useState(false)

  useEffect(() => {
    if (!open) return
    setNote(false)
    closeBtn.current?.focus()
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeCart()
      if (e.key !== 'Tab' || !panel.current) return
      const focusables = panel.current.querySelectorAll<HTMLElement>('button:not([disabled]), a[href]')
      const first = focusables[0]
      const last = focusables[focusables.length - 1]
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
    }
  }, [open, closeCart])

  const toFree = Math.max(0, FREE_SHIPPING_FROM - subtotal)

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50">
          <m.div
            className="absolute inset-0 bg-[#03050c]/70"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={closeCart}
            aria-hidden="true"
          />
          <m.div
            ref={panel}
            role="dialog"
            aria-modal="true"
            aria-labelledby="cart-title"
            className="absolute inset-y-0 right-0 flex w-full max-w-[26rem] flex-col border-l border-line bg-ink shadow-[-24px_0_60px_rgb(0_0_0/0.45)]"
            initial={reduce ? { opacity: 0 } : { x: '100%' }}
            animate={reduce ? { opacity: 1 } : { x: 0 }}
            exit={reduce ? { opacity: 0 } : { x: '100%' }}
            transition={{ duration: 0.42, ease: DRAWER_EASE }}
          >
            <div className="flex items-center justify-between border-b border-line px-6 py-4">
              <h2 id="cart-title" className="text-2xl">
                Your cart{count > 0 && <span className="ml-2 font-sans text-base text-mist tabular">({count})</span>}
              </h2>
              <button
                ref={closeBtn}
                type="button"
                onClick={closeCart}
                aria-label="Close cart"
                className="-mr-2 grid size-11 place-items-center rounded-full transition-colors duration-200 hover:bg-night-2 active:scale-95"
              >
                <CloseIcon />
              </button>
            </div>

            {lines.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-4 px-8 text-center">
                <Bottle className="h-32 w-auto opacity-60" />
                <p className="text-lg">Your cart is empty.</p>
                <p className="text-mist">Most people start with the 3-bottle bundle: 90 nights at $29 a bottle.</p>
                <button type="button" className="btn btn-quiet mt-2" onClick={closeCart}>
                  Keep browsing
                </button>
              </div>
            ) : (
              <>
                <div className="border-b border-line px-6 py-3 text-sm" aria-live="polite">
                  {toFree > 0 ? (
                    <p className="text-mist">
                      Add <span className="font-semibold text-paper tabular">{money(toFree)}</span> more for free shipping.
                    </p>
                  ) : (
                    <p className="text-moon">Your order ships free.</p>
                  )}
                </div>
                <ul className="flex-1 divide-y divide-line overflow-y-auto px-6">
                  {lines.map((l) => {
                    const b = bundleById(l.id)
                    return (
                      <li key={l.id} className="flex gap-4 py-5">
                        <div className="grid size-20 shrink-0 place-items-center rounded-[var(--radius-ctl)] bg-night">
                          <Bottle className="h-16 w-auto" />
                        </div>
                        <div className="flex min-w-0 flex-1 flex-col">
                          <div className="flex justify-between gap-3">
                            <p className="font-semibold">Nocta Sleep Gummies</p>
                            <p className="tabular">{money(b.price * l.qty)}</p>
                          </div>
                          <p className="text-sm text-mist">
                            {b.label} · {money(b.perBottle)} a bottle
                          </p>
                          <div className="mt-auto flex items-center pt-3">
                            <div className="inline-flex items-center rounded-full border border-line">
                              <button
                                type="button"
                                onClick={() => setQty(l.id, l.qty - 1)}
                                aria-label={l.qty === 1 ? `Remove ${b.label} from cart` : `Decrease quantity of ${b.label}`}
                                className="grid size-11 place-items-center rounded-full transition-colors hover:text-moon active:scale-95"
                              >
                                <MinusIcon className="size-4" />
                              </button>
                              <span className="w-8 text-center tabular" aria-live="polite" aria-label={`Quantity ${l.qty}`}>
                                {l.qty}
                              </span>
                              <button
                                type="button"
                                onClick={() => setQty(l.id, l.qty + 1)}
                                aria-label={`Increase quantity of ${b.label}`}
                                className="grid size-11 place-items-center rounded-full transition-colors hover:text-moon active:scale-95"
                              >
                                <PlusIcon className="size-4" />
                              </button>
                            </div>
                          </div>
                        </div>
                      </li>
                    )
                  })}
                </ul>
                <div className="border-t border-line px-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-5">
                  <dl className="grid gap-1.5 text-[0.95rem] tabular">
                    <div className="flex justify-between">
                      <dt className="text-mist">Subtotal</dt>
                      <dd>{money(subtotal)}</dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-mist">Shipping</dt>
                      <dd>{shipping === 0 ? 'Free' : money(shipping)}</dd>
                    </div>
                    <div className="mt-2 flex justify-between border-t border-line pt-3 text-lg font-semibold">
                      <dt>Total</dt>
                      <dd>{money(total)}</dd>
                    </div>
                  </dl>
                  <button type="button" className="btn btn-primary mt-5 w-full" onClick={() => setNote(true)}>
                    Check out · {money(total)}
                  </button>
                  <p role="status" className="mt-3 min-h-5 text-center text-sm text-mist">
                    {note ? 'This is a design concept, so checkout is switched off.' : '30-night money-back guarantee'}
                  </p>
                </div>
              </>
            )}
          </m.div>
        </div>
      )}
    </AnimatePresence>
  )
}
