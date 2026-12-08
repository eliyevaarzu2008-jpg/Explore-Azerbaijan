import type { Metadata } from "next";
import { locales, localizedPath, type Locale } from "./locale";

export const siteName = "Explore Azerbaijan";
const configuredOrigin = process.env.SITE_URL || (process.env.NETLIFY === "true" ? process.env.URL : undefined);
export const siteOrigin = configuredOrigin ? new URL(configuredOrigin).origin : undefined;
export const allowIndexing = Boolean(siteOrigin) && (process.env.NETLIFY !== "true" || process.env.CONTEXT === "production");
export const rootMetadata: Metadata = {
  title: { default: siteName, template: `%s | ${siteName}` },
  applicationName: siteName,
  metadataBase: siteOrigin ? new URL(siteOrigin) : undefined,
};

const pageCopy = {
  home: {
    az: ["Azərbaycanı kəşf et", "Azərbaycanın bölgələrini, mətbəxini və görməli yerlərini kəşf et, səfər marşrutunu və büdcəni planlaşdır."],
    en: ["Discover Azerbaijan", "Explore Azerbaijan’s regions, local cuisine and landmarks, and plan your own itinerary and travel budget."],
    ru: ["Откройте Азербайджан", "Откройте регионы, кухню и достопримечательности Азербайджана, составьте маршрут и рассчитайте бюджет поездки."],
  },
  destinations: {
    az: ["Azərbaycanın bölgələri", "Bakıdan Naxçıvana qədər doqquz istiqaməti araşdır. Görməli yerləri, yerli mətbəxi və səyahət tövsiyələrini tap."],
    en: ["Regions of Azerbaijan", "Compare nine destinations from Baku to Nakhchivan, with local food, landmarks and practical travel tips."],
    ru: ["Регионы Азербайджана", "Выберите одно из девяти направлений от Баку до Нахчывана. Советы, местная кухня и достопримечательности."],
  },
  map: {
    az: ["Azərbaycanın səyahət xəritəsi", "Doqquz səyahət istiqamətini xəritədə tap və bölgə bələdçilərinə keç."],
    en: ["Azerbaijan travel map", "Find nine travel destinations on the map of Azerbaijan and open their regional guides."],
    ru: ["Карта путешествий по Азербайджану", "Найдите девять направлений на карте Азербайджана и откройте путеводители по регионам."],
  },
  cuisine: {
    az: ["Azərbaycan mətbəxi", "Azərbaycanın bölgələrinə xas yeməkləri, şirniyyatları və onların mənşəyini kəşf et."],
    en: ["Azerbaijani cuisine", "Discover regional Azerbaijani dishes and sweets and learn where to try them."],
    ru: ["Азербайджанская кухня", "Знакомьтесь с блюдами и сладостями Азербайджана и узнайте, в каких регионах их стоит попробовать."],
  },
  planner: {
    az: ["Səyahət planlayıcısı", "Bölgələri və görməli yerləri seç, günlük marşrutunu qur və səyahət xərclərini hesabla."],
    en: ["Azerbaijan trip planner", "Choose regions and places, build a day-by-day itinerary and estimate your travel costs in AZN."],
    ru: ["Планировщик поездки по Азербайджану", "Выберите регионы и места, составьте маршрут по дням и оцените расходы в манатах."],
  },
  favorites: {
    az: ["Sevimli istiqamətlər", "Brauzerində saxladığın Azərbaycan bölgələrinə bax."],
    en: ["Favourite destinations", "Revisit the destinations you saved in this browser."],
    ru: ["Избранные направления", "Посмотрите направления, сохранённые в этом браузере."],
  },
};

export function alternateLanguages(section = "", origin = siteOrigin) {
  return Object.fromEntries([...locales.map((locale) => [locale, `${origin ?? ""}${localizedPath(locale, section)}`]), ["x-default", `${origin ?? ""}${localizedPath("az", section)}`]]);
}

export function localizedMetadata(locale: Locale, section: string, title: string, description: string, image?: string): Metadata {
  const index = section !== "favorites";
  const url = siteOrigin && `${siteOrigin}${localizedPath(locale, section)}`;
  return {
    title: { absolute: `${title} | ${siteName}` },
    description,
    alternates: url && index ? { canonical: url, languages: alternateLanguages(section) } : undefined,
    robots: index && allowIndexing ? undefined : { index: false, follow: true },
    openGraph: {
      title: `${title} | ${siteName}`, description, url, siteName, type: "website",
      locale: { az: "az_AZ", en: "en_GB", ru: "ru_RU" }[locale],
      images: image ? [{ url: image, alt: title }] : undefined,
    },
    twitter: { card: image ? "summary_large_image" : "summary", title, description, images: image ? [image] : undefined },
  };
}

export function sectionMetadata(locale: Locale, section: keyof typeof pageCopy) {
  const [title, description] = pageCopy[section][locale];
  const image = section === "home"
    ? "https://images.unsplash.com/photo-1752758511284-047849e9cee8?auto=format&fit=crop&w=1280&q=80"
    : undefined;
  return localizedMetadata(locale, section === "home" ? "" : section, title, description, image);
}
