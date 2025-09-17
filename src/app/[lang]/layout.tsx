import type { ReactNode } from "react";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import type { Locale } from "@/lib/i18n";
import { getDictionary } from "@/lib/i18n";

export default async function LangLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: { lang: Locale };
}) {
  const dict = await getDictionary(params.lang);
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader lang={params.lang} labels={dict.common.navigation} />
      <main className="container mx-auto flex-1 p-4">{children}</main>
      <SiteFooter />
    </div>
  );
}
