import en from "./dictionaries/en.json";
import es from "./dictionaries/es.json";

export type Locale = "en" | "es";

export type Dictionary = {
  home: {
    title: string;
    description: string;
  };
  banner: {
    title: string;
    subtitle: string;
    ctaLabel: string;
  };
  common: {
    navigation: {
      home: string;
      contact: string;
    };
  };
  cards: {
    title: string;
    subtitle: string;
    learnMore: string;
    items: Array<{
      title: string;
      desc: string;
    }>;
  };
  reviews: {
    title: string;
    subtitle: string;
    items: Array<{
      name: string;
      role: string;
      quote: string;
      rating: number;
    }>;
  };
  contact: {
    title: string;
    subtitle: string;
    form: {
      name: string;
      email: string;
      message: string;
      submit: string;
      success: string;
    };
  };
};

export async function getDictionary(locale: Locale): Promise<Dictionary> {
  switch (locale) {
    case "en":
      return en;
    case "es":
      return es;
    default:
      return en;
  }
}
 
export const locales: Locale[] = ["en", "es"];

export const localeNames: Record<Locale, string> = {
  en: "English",
  es: "Español",
};
