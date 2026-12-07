import { notFound } from "next/navigation";
import DestinationDirectory from "@/components/destinations/destination-directory";
import { isLocale } from "@/lib/locale";
import { sectionMetadata } from "@/lib/seo";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return sectionMetadata(locale, "destinations");
}

export default async function Page({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <DestinationDirectory locale={locale} />;
}
