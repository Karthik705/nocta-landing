import { useCart } from '../cart'
import { BagIcon } from '../components/Icons'
import { Logo } from '../components/Logo'

const LINKS = [
  { href: '#ingredients', label: 'Ingredients' },
  { href: '#compare', label: 'Compare' },
  { href: '#reviews', label: 'Reviews' },
  { href: '#faq', label: 'FAQ' },
]

/** Sticky announcement bar and minimal nav, one unit. */
export function Header() {
  const { count, openCart } = useCart()
  return (
    <header className="sticky top-0 z-40">
      <p className="border-b border-line bg-night py-2 text-center text-sm text-mist">
        Free shipping on orders over <span className="font-semibold text-paper">$50</span>
      </p>
      <div className="border-b border-line bg-ink/85 backdrop-blur-md">
        <nav aria-label="Main" className="wrap flex h-16 items-center justify-between gap-6">
          <a href="#top" className="-mx-2 flex min-h-11 items-center px-2" aria-label="Nocta, back to top">
            <Logo />
          </a>
          <ul className="hidden items-center gap-8 text-[0.95rem] text-mist md:flex">
            {LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="link-draw py-2">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <button
            type="button"
            onClick={openCart}
            className="relative -mr-2 grid size-11 place-items-center rounded-full transition-colors duration-200 hover:bg-night-2 active:scale-95"
            aria-label={`Open cart, ${count} ${count === 1 ? 'item' : 'items'}`}
          >
            <BagIcon />
            {count > 0 && (
              <span className="absolute right-0.5 top-0.5 grid min-w-5 place-items-center rounded-full bg-moon px-1 text-xs font-bold leading-5 text-ink tabular">
                {count}
              </span>
            )}
          </button>
        </nav>
      </div>
    </header>
  )
}
