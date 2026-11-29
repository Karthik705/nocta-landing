import { useId, useState } from 'react'
import { AnimatePresence, m } from 'framer-motion'
import { ChevronIcon } from '../components/Icons'

const FAQS = [
  {
    q: 'Will Nocta make me groggy in the morning?',
    a: 'Nocta has no melatonin and no sedating antihistamines. Magnesium and L‑theanine help you relax rather than knocking you out, so there is nothing to sleep off.',
  },
  {
    q: 'How long does it take to work?',
    a: 'Take two gummies about 30 minutes before bed. Many people feel calmer the first night; give it a week of regular use to judge it fairly.',
  },
  {
    q: 'Can I take it every night?',
    a: 'Yes. The serving is in line with everyday supplement use, and there is no hormone involved. If you are pregnant, nursing or on medication, check with your doctor first.',
  },
  {
    q: 'Can I take it with melatonin or other supplements?',
    a: 'Many people switch from melatonin to Nocta. If you combine it with other supplements or medicines, ask your doctor or pharmacist first.',
  },
  {
    q: 'Is it vegan?',
    a: 'Yes. Nocta uses a fruit pectin base instead of gelatin, with natural flavors and colors. It is also gluten-free.',
  },
  {
    q: 'What if it doesn’t work for me?',
    a: 'Try it for 30 nights. If you are not sleeping better, email us and we refund your first order in full, even if the bottle is empty.',
  },
]

function Item({ q, a, open, onToggle }: { q: string; a: string; open: boolean; onToggle: () => void }) {
  const id = useId()
  return (
    <li className="border-b border-line">
      <h3 className="font-sans">
        <button
          type="button"
          id={`${id}-q`}
          aria-expanded={open}
          aria-controls={`${id}-a`}
          onClick={onToggle}
          className="flex min-h-16 w-full items-center justify-between gap-6 py-5 text-left text-lg font-semibold transition-colors duration-200 hover:text-moon"
        >
          {q}
          <ChevronIcon
            className={`shrink-0 text-moon transition-transform duration-300 ease-[var(--ease-out)] ${open ? 'rotate-180' : ''}`}
          />
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {open && (
          <m.div
            id={`${id}-a`}
            role="region"
            aria-labelledby={`${id}-q`}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.23, 1, 0.32, 1] }}
            className="overflow-hidden"
          >
            <p className="max-w-[44rem] pb-6 text-mist">{a}</p>
          </m.div>
        )}
      </AnimatePresence>
    </li>
  )
}

export function Faq() {
  const [open, setOpen] = useState<number | null>(0)
  return (
    <section id="faq" aria-labelledby="faq-title" className="section bg-night/40">
      <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
        <div>
          <h2 id="faq-title" className="h2">
            Questions before bed.
          </h2>
          <p className="lede mt-5">
            Anything else? Email{' '}
            <a href="mailto:hello@nocta.example" className="text-moon underline">
              hello@nocta.example
            </a>
            . A real person answers within a day.
          </p>
        </div>
        <ul className="border-t border-line">
          {FAQS.map((f, i) => (
            <Item key={f.q} q={f.q} a={f.a} open={open === i} onToggle={() => setOpen(open === i ? null : i)} />
          ))}
        </ul>
      </div>
    </section>
  )
}
