import { notFound } from "next/navigation";
import PlannerPage from "@/components/site/planner-page";
import { isLocale } from "@/lib/locale";
import { sectionMetadata } from "@/lib/seo";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return sectionMetadata(locale, "planner");
}

export default async function Page({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <PlannerPage locale={locale} />;
}
