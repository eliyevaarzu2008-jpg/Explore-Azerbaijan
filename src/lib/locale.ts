export const locales = ["az", "en", "ru"] as const;
export type Locale = (typeof locales)[number];

export function isLocale(value: string): value is Locale {
  return locales.some((locale) => locale === value);
}

export function localizedPath(locale: Locale, section = "") {
  return locale === "az" && !section ? "/" : `/${locale}${section ? `/${section}` : ""}`;
}

export const localeLabels = {
  az: { navigation: "Əsas naviqasiya", languages: "Dil seçimi", skip: "Əsas məzmuna keç", home: "Ana səhifə" },
  en: { navigation: "Main navigation", languages: "Select language", skip: "Skip to main content", home: "Home" },
  ru: { navigation: "Основная навигация", languages: "Выбор языка", skip: "К основному содержанию", home: "Главная" },
};
