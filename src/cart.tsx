import { createContext, useCallback, useContext, useMemo, useRef, useState, type ReactNode } from 'react'
import { BUNDLES, FREE_SHIPPING_FROM, SHIPPING_FEE, bundleById, type BundleId } from './data'

interface CartLine {
  id: BundleId
  qty: number
}

interface CartState {
  lines: CartLine[]
  open: boolean
  selected: BundleId
  count: number
  subtotal: number
  shipping: number
  total: number
  select: (id: BundleId) => void
  add: (id: BundleId) => void
  setQty: (id: BundleId, qty: number) => void
  openCart: () => void
  closeCart: () => void
}

const CartContext = createContext<CartState | null>(null)

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([])
  const [open, setOpen] = useState(false)
  const [selected, setSelected] = useState<BundleId>('three')
  const returnFocus = useRef<HTMLElement | null>(null)

  const openCart = useCallback(() => {
    returnFocus.current = document.activeElement as HTMLElement | null
    setOpen(true)
  }, [])

  const closeCart = useCallback(() => {
    setOpen(false)
    requestAnimationFrame(() => returnFocus.current?.focus())
  }, [])

  const add = useCallback(
    (id: BundleId) => {
      setLines((prev) => {
        const hit = prev.find((l) => l.id === id)
        if (hit) return prev.map((l) => (l.id === id ? { ...l, qty: l.qty + 1 } : l))
        // Keep cart lines in the same order as the bundle list.
        return [...prev, { id, qty: 1 }].sort(
          (a, b) => BUNDLES.findIndex((x) => x.id === a.id) - BUNDLES.findIndex((x) => x.id === b.id),
        )
      })
      openCart()
    },
    [openCart],
  )

  const setQty = useCallback((id: BundleId, qty: number) => {
    setLines((prev) => (qty <= 0 ? prev.filter((l) => l.id !== id) : prev.map((l) => (l.id === id ? { ...l, qty } : l))))
  }, [])

  const value = useMemo<CartState>(() => {
    const subtotal = lines.reduce((sum, l) => sum + bundleById(l.id).price * l.qty, 0)
    const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING_FROM ? 0 : SHIPPING_FEE
    return {
      lines,
      open,
      selected,
      count: lines.reduce((n, l) => n + l.qty, 0),
      subtotal,
      shipping,
      total: subtotal + shipping,
      select: setSelected,
      add,
      setQty,
      openCart,
      closeCart,
    }
  }, [lines, open, selected, add, setQty, openCart, closeCart])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used inside CartProvider')
  return ctx
}
