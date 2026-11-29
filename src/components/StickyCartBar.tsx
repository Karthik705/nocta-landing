import { useEffect, useState } from 'react'
import { AnimatePresence, m, useReducedMotion } from 'framer-motion'
import { useCart } from '../cart'
import { bundleById, money } from '../data'

/** Phone-only bar that appears once the hero's Add to cart has scrolled away. */
export function StickyCartBar() {
  const { selected, add, open } = useCart()
  const [show, setShow] = useState(false)
  const reduce = useReducedMotion()
  const bundle = bundleById(selected)

  useEffect(() => {
    const target = document.getElementById('hero-cta')
    if (!target) return
    const io = new IntersectionObserver(([entry]) => {
      // Only show once the button is above the viewport, not before reaching it.
      setShow(!entry.isIntersecting && entry.boundingClientRect.top < 0)
    })
    io.observe(target)
    return () => io.disconnect()
  }, [])

  return (
    <AnimatePresence>
      {show && !open && (
        <m.div
          initial={reduce ? { opacity: 0 } : { y: '100%' }}
          animate={reduce ? { opacity: 1 } : { y: 0 }}
          exit={reduce ? { opacity: 0 } : { y: '100%' }}
          transition={{ duration: 0.32, ease: [0.23, 1, 0.32, 1] }}
          className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-ink/95 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur-md md:hidden"
        >
          <div className="flex items-center gap-3">
            <div className="min-w-0 flex-1 leading-tight">
              <p className="truncate text-sm font-semibold">{bundle.label}</p>
              <p className="text-sm text-moon tabular">{money(bundle.price)}</p>
            </div>
            <button type="button" className="btn btn-primary min-h-12 px-5" onClick={() => add(selected)}>
              Add to cart
            </button>
          </div>
        </m.div>
      )}
    </AnimatePresence>
  )
}
