import { notFound, permanentRedirect } from "next/navigation";
import Home from "@/components/site/home-page";
import { isLocale } from "@/lib/locale";
import { sectionMetadata } from "@/lib/seo";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return sectionMetadata(locale, "home");
}

export default async function Page({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  if (locale === "az") permanentRedirect("/");
  return <Home locale={locale} />;
}
