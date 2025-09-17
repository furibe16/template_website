import ContactForm from "@/components/forms/ContactForm";
import { getDictionary, type Locale } from "@/lib/i18n";

export default async function ContactPage({ params }: { params: { lang: Locale } }) {
  const dict = await getDictionary(params.lang);
  const labels = dict.contact;

  return (
    <section className="mx-auto max-w-3xl py-8">
      <h1 className="mb-2 text-3xl font-bold">{labels.title}</h1>
      <p className="mb-8 text-gray-600">{labels.subtitle}</p>
      <ContactForm labels={labels.form} />
    </section>
  );
}
