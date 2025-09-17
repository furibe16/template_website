type ReviewsProps = {
  title: string;
  subtitle: string;
  items: Array<{ name: string; role: string; quote: string; rating: number }>;
};

export default function Reviews({ title, subtitle, items }: ReviewsProps) {
  const Star = ({ filled = true }: { filled?: boolean }) => (
    <svg
      viewBox="0 0 20 20"
      fill={filled ? "currentColor" : "none"}
      className={`h-4 w-4 ${filled ? "text-amber-500" : "text-gray-300"}`}
    >
      <path
        fillRule="evenodd"
        d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.803 2.036a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118L10.95 13.78a1 1 0 00-1.175 0l-2.934 2.103c-.784.57-1.838-.197-1.54-1.118l1.07-3.292a1 1 0 00-.364-1.118L3.204 8.72c-.783-.57-.38-1.81.588-1.81h3.462a1 1 0 00.95-.69l1.07-3.292z"
        clipRule="evenodd"
      />
    </svg>
  );

  return (
    <section aria-labelledby="reviews-title" className="space-y-6">
      <div className="space-y-2">
        <h2 id="reviews-title" className="text-2xl font-bold tracking-tight text-gray-900">
          {title}
        </h2>
        <p className="text-gray-600">{subtitle}</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {items.map((r, i) => (
          <figure key={i} className="rounded-2xl border bg-white p-6 shadow-sm">
            <div className="flex items-center gap-1">
              {Array.from({ length: 5 }).map((_, idx) => (
                <Star key={idx} filled={idx < r.rating} />
              ))}
            </div>
            <blockquote className="mt-3 text-sm text-gray-700">“{r.quote}”</blockquote>
            <figcaption className="mt-3 text-sm text-gray-500">
              <span className="font-medium text-gray-900">{r.name}</span> — {r.role}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
