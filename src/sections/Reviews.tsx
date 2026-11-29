import { RATING } from '../data'
import { Stars } from '../components/Icons'

/* Sample reviews written for the concept; the footer says so. */
const REVIEWS = [
  { name: 'Bea R.', score: 5, title: 'My brain finally shuts up', body: 'I used to lie there replaying every meeting. Now I take two, read a few pages, and I’m gone.' },
  { name: 'Marek K.', score: 5, title: 'No more melatonin hangover', body: 'Melatonin left me foggy until noon. With Nocta I wake up and actually feel like getting up.' },
  { name: 'Ruth A.', score: 4, title: 'Gentle, which is the point', body: 'It doesn’t knock me out. It just makes it easier to stop fighting sleep. Wish the bottle were bigger.' },
  { name: 'Femi W.', score: 5, title: 'Night-shift approved', body: 'I sleep at odd hours. These help me wind down at 9 am the same as at 11 pm.' },
  { name: 'Hana M.', score: 5, title: 'Tastes like a treat', body: 'Honey and chamomile, not medicine. My partner keeps stealing them, so we went with the 6-pack.' },
  { name: 'Glenn O.', score: 5, title: 'Calmer evenings overall', body: 'Took about a week to notice, but my evenings feel slower now. I’m on my third bottle.' },
]

const DISTRIBUTION = [
  { stars: 5, pct: 84 },
  { stars: 4, pct: 11 },
  { stars: 3, pct: 3 },
  { stars: 2, pct: 1 },
  { stars: 1, pct: 1 },
]

const initials = (name: string) =>
  name
    .split(/\s+/)
    .map((p) => p[0])
    .join('')
    .replace(/[^A-Z]/gi, '')

export function Reviews() {
  return (
    <section id="reviews" aria-labelledby="reviews-title" className="section bg-night/40">
      <div className="wrap">
        <div className="grid gap-10 lg:grid-cols-[1fr_22rem] lg:items-end lg:gap-20">
          <h2 id="reviews-title" className="h2 max-w-[36rem]">
            Reviews from people who sleep now.
          </h2>
          <div className="flex items-center gap-6">
            <p className="font-display text-7xl leading-none text-moon tabular">{RATING.score}</p>
            <div className="flex-1">
              <Stars score={RATING.score} className="size-5" />
              <p className="mt-1 text-sm text-mist">{RATING.count.toLocaleString('en-US')} reviews</p>
              <dl className="mt-3 grid gap-1">
                {DISTRIBUTION.map((d) => (
                  <div key={d.stars} className="grid grid-cols-[1.5rem_1fr_2.5rem] items-center gap-2 text-xs text-mist">
                    <dt>
                      {d.stars}
                      <span className="sr-only"> stars</span>
                    </dt>
                    <dd className="h-1.5 overflow-hidden rounded-full bg-night-2" aria-hidden="true">
                      <span className="block h-full rounded-full bg-moon" style={{ width: `${d.pct}%` }} />
                    </dd>
                    <dd className="text-right tabular">{d.pct}%</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>

        <ul className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {REVIEWS.map((r) => (
            <li key={r.name} className="panel flex p-6">
              <figure className="flex flex-1 flex-col">
                <div className="flex items-center justify-between gap-4">
                  <Stars score={r.score} />
                  <span className="sr-only">{r.score} out of 5 stars</span>
                </div>
                <blockquote className="mt-4">
                  <p className="font-display text-xl leading-snug">{r.title}</p>
                  <p className="mt-2 text-mist">{r.body}</p>
                </blockquote>
                <figcaption className="mt-auto flex items-center gap-3 pt-5 text-sm">
                  <span
                    aria-hidden="true"
                    className="grid size-9 place-items-center rounded-full bg-night-2 text-xs font-bold tracking-wide text-moon"
                  >
                    {initials(r.name)}
                  </span>
                  {r.name}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
