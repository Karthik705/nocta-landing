export type BundleId = 'one' | 'three' | 'six'

export interface Bundle {
  id: BundleId
  bottles: number
  label: string
  perBottle: number
  price: number
  compareAt: number
  badge?: string
}

export const UNIT_PRICE = 34
export const FREE_SHIPPING_FROM = 50
export const SHIPPING_FEE = 5.95

export const BUNDLES: Bundle[] = [
  { id: 'one', bottles: 1, label: '1 bottle', perBottle: 34, price: 34, compareAt: 34 },
  { id: 'three', bottles: 3, label: '3 bottles', perBottle: 29, price: 87, compareAt: 102, badge: 'Most popular' },
  { id: 'six', bottles: 6, label: '6 bottles', perBottle: 25, price: 150, compareAt: 204, badge: 'Best value' },
]

export const bundleById = (id: BundleId) => BUNDLES.find((b) => b.id === id)!

export const money = (n: number) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: n % 1 ? 2 : 0 }).format(n)

export const RATING = { score: 4.8, count: 2140 }
