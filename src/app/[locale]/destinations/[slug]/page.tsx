import type { Metadata } from "next";
import { notFound } from "next/navigation";
import DestinationDetail from "@/components/destinations/destination-detail";
import { destinations, destinationBySlug } from "@/lib/destinations";

import { isLocale } from "@/lib/locale";
import { localizedMetadata } from "@/lib/seo";
type RouteParams = { locale: string; slug: string };

export const dynamicParams = false;

export function generateStaticParams() {
  return destinations.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<RouteParams> }): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const destination = destinationBySlug(slug);
  if (!destination) notFound();
  return localizedMetadata(locale, `destinations/${slug}`, destination.name[locale], destination.intro[locale], destination.cover);
}

export default async function DestinationPage({ params }: { params: Promise<RouteParams> }) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const destination = destinationBySlug(slug);
  if (!destination) notFound();
  return <DestinationDetail destination={destination} locale={locale} />;
}
