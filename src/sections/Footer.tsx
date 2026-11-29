import { Logo } from '../components/Logo'
import { Signup } from '../components/Signup'

const COLUMNS = [
  {
    title: 'Shop',
    links: [
      { label: 'Sleep gummies', href: '#top' },
      { label: 'Bundles', href: '#pricing' },
      { label: 'Ingredients', href: '#ingredients' },
    ],
  },
  {
    title: 'Help',
    links: [
      { label: 'FAQ', href: '#faq' },
      { label: 'Guarantee', href: '#faq' },
      { label: 'Contact', href: 'mailto:hello@nocta.example' },
    ],
  },
  {
    title: 'Learn',
    links: [
      { label: 'Reviews', href: '#reviews' },
      { label: 'Compare', href: '#compare' },
    ],
  },
]

export function Footer() {
  return (
    <footer className="pb-28 pt-20 md:pb-12">
      <div className="wrap">
        <div className="grid gap-14 lg:grid-cols-[1.2fr_1fr] lg:gap-24">
          <div>
            <Logo />
            <h2 className="mt-8 max-w-[28rem] text-[clamp(1.75rem,1.4rem+1.2vw,2.4rem)]">
              Better nights, sent now and then.
            </h2>
            <p className="mt-3 max-w-[30rem] text-mist">
              Sleep tips and early access to new flavors. One email a month, and 10% off your first order.
            </p>
            <Signup />
          </div>
          <nav aria-label="Footer" className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {COLUMNS.map((c) => (
              <div key={c.title}>
                <h3 className="font-sans text-sm font-semibold text-paper">{c.title}</h3>
                <ul className="mt-3 grid">
                  {c.links.map((l) => (
                    <li key={l.label}>
                      <a href={l.href} className="link-draw inline-flex min-h-11 items-center text-mist">
                        {l.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="mt-16 grid gap-3 border-t border-line pt-8 text-sm text-mist">
          <p>
            These statements have not been evaluated by the Food and Drug Administration. This product is not intended
            to diagnose, treat, cure, or prevent any disease.
          </p>
          <p>Reviews, ratings and the publications in the “As seen in” strip are sample content written for this concept.</p>
          <p className="text-paper">Nocta is a fictional brand created as a design concept by Karthik J.</p>
          <p>© {new Date().getFullYear()} Nocta. Concept site, no orders are taken.</p>
        </div>
      </div>
    </footer>
  )
}
