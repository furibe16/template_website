type CardsShowcaseProps = {
  title: string;
  subtitle: string;
  learnMore: string;
  items: Array<{ title: string; desc: string }>;
};

export default function CardsShowcase({ title, subtitle, learnMore, items }: CardsShowcaseProps) {
  const accents = [
    "from-indigo-500 to-sky-500",
    "from-emerald-500 to-lime-500",
    "from-fuchsia-500 to-rose-500",
    "from-amber-500 to-orange-500",
    "from-cyan-500 to-teal-500",
    "from-purple-500 to-indigo-500",
  ];

  return (
    <section aria-labelledby="cards-title" className="space-y-6">
      <div className="space-y-2">
        <h2 id="cards-title" className="text-2xl font-bold tracking-tight text-gray-900">
          {title}
        </h2>
        <p className="text-gray-600">{subtitle}</p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((c, i) => (
          <article
            key={i}
            className="group relative overflow-hidden rounded-2xl border bg-white p-6 shadow-sm transition hover:shadow-lg"
          >
            <div
              className={`pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-gradient-to-br ${accents[i % accents.length]} opacity-20 blur-2xl transition group-hover:opacity-30`}
            />

            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gray-900 text-white shadow-sm">
              <svg
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M12 2a10 10 0 100 20 10 10 0 000-20Zm1 14.5h-2v-2h2v2Zm0-3.5h-2V7h2v6Z" />
              </svg>
            </div>

            <h3 className="mt-4 text-lg font-semibold text-gray-900">{c.title}</h3>
            <p className="mt-2 text-sm leading-6 text-gray-600">{c.desc}</p>

            <div className="mt-4">
              <a href="#" className="inline-flex items-center text-sm font-medium text-gray-900 hover:underline">
                {learnMore}
                <svg className="ml-1 h-4 w-4 transition group-hover:translate-x-0.5" viewBox="0 0 20 20" fill="currentColor">
                  <path
                    fillRule="evenodd"
                    d="M10.293 3.293a1 1 0 011.414 0l5 5a1 1 0 010 1.414l-5 5a1 1 0 11-1.414-1.414L13.586 10H4a1 1 0 110-2h9.586l-3.293-3.293a1 1 0 010-1.414z"
                    clipRule="evenodd"
                  />
                </svg>
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
