const INGREDIENTS = [
  { dose: '150', unit: 'mg', name: 'Magnesium bisglycinate', role: 'The gentle form of magnesium. Helps muscles and the nervous system relax, easy on the stomach.' },
  { dose: '200', unit: 'mg', name: 'L‑theanine', role: 'The amino acid that gives green tea its mellow edge, in a full 200 mg dose.' },
  { dose: '80', unit: 'mg', name: 'Lemon balm extract', role: 'A traditional calming herb from the mint family, used for centuries at bedtime.' },
  { dose: '50', unit: 'mg', name: 'Chamomile extract', role: 'The bedtime tea, concentrated. Rounds out the blend with a soft, floral note.' },
]

export function Ingredients() {
  return (
    <section id="ingredients" aria-labelledby="ingredients-title" className="section bg-night/40">
      <div className="wrap">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <h2 id="ingredients-title" className="h2 max-w-[36rem]">
            Four ingredients, every dose listed.
          </h2>
          <p className="lede md:max-w-[24rem]">
            Doses per serving of two gummies. Vegan pectin base, 2 g sugar, no artificial colors, 0 mg melatonin.
          </p>
        </div>

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {INGREDIENTS.map((i) => (
            <li key={i.name} className="panel flex flex-col p-6 transition-[border-color] duration-200 hover:border-moon/40">
              <p className="font-display text-[3.25rem] leading-none text-moon tabular">
                {i.dose}
                <span className="ml-1 font-sans text-lg text-mist">{i.unit}</span>
              </p>
              <h3 className="mt-6 font-sans text-lg font-semibold">{i.name}</h3>
              <p className="mt-2 text-[0.95rem] text-mist">{i.role}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
