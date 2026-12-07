import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { isLocale, localeLabels, locales } from "@/lib/locale";
import "../globals.css";

export { rootMetadata as metadata } from "@/lib/seo";
export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({ children, params }: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  return (
    <html lang={locale}>
      <body>
        <a className="skip-link" href="#main-content">{localeLabels[locale].skip}</a>
        {children}
      </body>
    </html>
  );
}
