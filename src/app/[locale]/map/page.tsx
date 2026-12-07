import { notFound } from "next/navigation";
import InteractiveMap from "@/components/site/interactive-map";
import { isLocale } from "@/lib/locale";
import { sectionMetadata } from "@/lib/seo";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return sectionMetadata(locale, "map");
}

export default async function Page({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <InteractiveMap locale={locale} />;
}
