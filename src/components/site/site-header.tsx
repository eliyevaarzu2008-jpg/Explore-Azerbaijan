import Link from "next/link";
import { localeLabels, localizedPath } from "@/lib/locale";
import type { Locale } from "@/lib/destinations";

const text = {
  az: { home: "Ana səhifə", regions: "Bölgələr", map: "Xəritə", food: "Mətbəx", plan: "Səyahət planı", favorites: "Sevimlilər" },
  en: { home: "Home", regions: "Regions", map: "Map", food: "Cuisine", plan: "Trip planner", favorites: "Favourites" },
  ru: { home: "Главная", regions: "Регионы", map: "Карта", food: "Кухня", plan: "План поездки", favorites: "Избранное" },
} as const;

export default function SiteHeader({ locale, section }: { locale: Locale; section: "map" | "cuisine" | "planner" | "favorites" }) {
  const t = text[locale];
  return <header className="destination-header utility-header"><Link className="destination-brand" href={`/${locale}/destinations`}><span className="destination-brand-mark">e<span>.</span></span><span>explore<br />azerbaijan</span></Link><nav className="destination-nav" aria-label={localeLabels[locale].navigation}><Link href={localizedPath(locale)}>{t.home}</Link><Link href={`/${locale}/destinations`}>{t.regions}</Link><Link href={`/${locale}/map`}>{t.map}</Link><Link href={`/${locale}/cuisine`}>{t.food}</Link><Link href={`/${locale}/planner`}>{t.plan}</Link><Link href={`/${locale}/favorites`}>{t.favorites}</Link></nav><div className="destination-languages" role="group" aria-label={localeLabels[locale].languages}>{(["az", "en", "ru"] as Locale[]).map((code) => <Link href={`/${code}/${section}`} key={code} hrefLang={code} lang={code} aria-current={locale === code ? "page" : undefined} className={locale === code ? "active" : ""}>{code.toUpperCase()}</Link>)}</div></header>;
}

