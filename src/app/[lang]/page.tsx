import { getDictionary, type Locale } from "@/lib/i18n";
import Banner from "@/components/layout/Banner";
import CardsShowcase from "@/components/ui/CardsShowcase";
import Reviews from "@/components/ui/Reviews";

export default async function Home({
  params,
}: {
  params: { lang: Locale };
}) {
  const dict = await getDictionary(params.lang);
  return (
    <section className="space-y-8">
      <Banner
        title={dict.banner.title}
        subtitle={dict.banner.subtitle}
        imageUrl="/images/banner.png"
        ctaLabel={dict.banner.ctaLabel}
        ctaHref={`/${params.lang}/contact`}
      />
      
      <div>
        <h1 className="text-3xl font-bold">{dict.home.title}</h1>
        <p className="mt-2 text-gray-600">{dict.home.description}</p>
      </div>

      <CardsShowcase
        title={dict.cards.title}
        subtitle={dict.cards.subtitle}
        learnMore={dict.cards.learnMore}
        items={dict.cards.items}
      />

      

      <Reviews
        title={dict.reviews.title}
        subtitle={dict.reviews.subtitle}
        items={dict.reviews.items}
      />
    </section>
  );
}
