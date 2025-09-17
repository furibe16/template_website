interface BannerProps {
  title: string;
  subtitle?: string;
  ctaLabel?: string;
  ctaHref?: string;
  imageUrl?: string; // default: /images/banner.png
}

export default function Banner({
  title,
  subtitle,
  ctaLabel,
  ctaHref,
  imageUrl = "/images/banner.png",
}: BannerProps) {
  return (
    <section
      className="relative isolate overflow-hidden rounded-2xl border border-gray-800 bg-gray-900"
      aria-label="Hero banner"
    >
      {/* Background image as CSS to avoid client handlers */}
      <div
        className="absolute inset-0 -z-10 bg-cover bg-center"
        style={{ backgroundImage: `url('${imageUrl}')` }}
      />

      {/* Gradient overlay for readability */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-gray-900/80 via-gray-900/70 to-gray-900/60" />

      <div className="mx-auto max-w-7xl px-6 py-24 sm:py-28 lg:px-8">
        <div className="max-w-2xl">
          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-6 text-lg leading-8 text-gray-300">{subtitle}</p>
          )}
          {(ctaLabel && ctaHref) && (
            <div className="mt-10 flex items-center gap-x-6">
              <a
                href={ctaHref}
                className="rounded-md bg-white px-4 py-2.5 text-sm font-semibold text-gray-900 shadow-sm hover:bg-gray-100"
              >
                {ctaLabel}
              </a>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
