"use client";

import Link from "next/link";
import Image from "next/image";
import { localeLabels, localizedPath } from "@/lib/locale";
import { useMemo, useState } from "react";
import type { Locale } from "@/lib/destinations";
import { destinations } from "@/lib/destinations";

const copy = {
  az: { title: "Azərbaycanın bölgələri", intro: "Dağ kəndlərindən Xəzər sahilinə — sənin növbəti hekayən harada başlayacaq?", eyebrow: "Bir ölkə · fərqli dünyalar", discover: "Kəşf et", back: "Ana səhifəyə qayıt", destinationLabel: "istiqamət", search: "Bölgə axtar", categories: ["Hamısı", "Təbiət", "Tarix", "Mədəniyyət", "Mətbəx", "İstirahət"], empty: "Bu seçimə uyğun bölgə tapılmadı.", results: "nəticə" },
  en: { title: "Explore the regions", intro: "From mountain villages to the Caspian shore — where will your next story begin?", eyebrow: "One country · many worlds", discover: "Discover", back: "Back to home", destinationLabel: "destinations", search: "Search regions", categories: ["All", "Nature", "History", "Culture", "Cuisine", "Relaxation"], empty: "No regions match your search.", results: "results" },
  ru: { title: "Откройте регионы", intro: "От горных сёл до Каспийского побережья — где начнётся ваша следующая история?", eyebrow: "Одна страна · разные миры", discover: "Открыть", back: "На главную", destinationLabel: "направлений", search: "Поиск регионов", categories: ["Все", "Природа", "История", "Культура", "Кухня", "Отдых"], empty: "По вашему запросу ничего не найдено.", results: "результатов" },
} as const;

const categoryOrder = ["All", "Nature", "History", "Culture", "Cuisine", "Relaxation"];
const categorySlugs: Record<string, string[]> = {
  Nature: ["gabala", "guba", "lankaran", "nakhchivan", "lahij"], History: ["baku", "sheki", "lahij", "shusha", "ganja", "nakhchivan", "guba"],
  Culture: ["baku", "sheki", "lahij", "shusha", "ganja", "nakhchivan"], Cuisine: ["baku", "sheki", "gabala", "guba", "lankaran", "shusha", "ganja", "nakhchivan"], Relaxation: ["gabala", "guba", "lankaran", "baku"],
} as const;

export default function DestinationDirectory({ locale }: { locale: Locale }) {
  const ui = copy[locale];
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const filtered = useMemo(() => destinations.filter((destination) => {
    const matchesName = destination.name[locale].toLocaleLowerCase(locale).includes(query.trim().toLocaleLowerCase(locale));
    return matchesName && (category === "All" || categorySlugs[category].includes(destination.slug));
  }), [category, locale, query]);
  return (
    <main id="main-content" tabIndex={-1} className="destination-directory">
      <header className="destination-header utility-header">
        <Link className="destination-brand" href={localizedPath(locale)}><span className="destination-brand-mark" aria-hidden="true">e<span>.</span></span><span>explore<br />azerbaijan</span></Link>
        <nav className="destination-nav" aria-label={localeLabels[locale].navigation}><Link href={localizedPath(locale)}>{ui.back}</Link><Link href={`/${locale}/map`}>{locale === "az" ? "Xəritə" : locale === "ru" ? "Карта" : "Map"}</Link><Link href={`/${locale}/cuisine`}>{locale === "az" ? "Mətbəx" : locale === "ru" ? "Кухня" : "Cuisine"}</Link><Link href={`/${locale}/planner`}>{locale === "az" ? "Planlayıcı" : locale === "ru" ? "План" : "Planner"}</Link><Link href={`/${locale}/favorites`}>{locale === "az" ? "Sevimlilər" : locale === "ru" ? "Избранное" : "Favourites"}</Link><span>{String(destinations.length).padStart(2, "0")} {ui.destinationLabel}</span></nav>
        <div className="destination-languages" role="group" aria-label={localeLabels[locale].languages}>{(["az", "en", "ru"] as Locale[]).map((code) => <Link className={locale === code ? "active" : ""} href={`/${code}/destinations`} key={code} hrefLang={code} lang={code} aria-current={locale === code ? "page" : undefined}>{code.toUpperCase()}</Link>)}</div>
      </header>
      <section className="directory-hero"><p className="destination-eyebrow"><span />{ui.eyebrow}</p><h1>{ui.title}</h1><p>{ui.intro}</p></section>
      <section className="directory-tools" aria-label={ui.search}>
        <label className="region-search"><span aria-hidden="true">⌕</span><input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder={ui.search} aria-label={ui.search} /></label>
        <div className="region-filter" role="group" aria-label={locale === "az" ? "Kateqoriya seç" : locale === "ru" ? "Выбрать категорию" : "Choose category"}>{categoryOrder.map((key, index) => <button type="button" className={category === key ? "is-active" : ""} aria-pressed={category === key} key={key} onClick={() => setCategory(key)}>{ui.categories[index]}</button>)}</div>
        <p className="region-result-count" aria-live="polite">{filtered.length} {ui.results}</p>
      </section>
      {filtered.length ? <section className="directory-grid" id="regions">{filtered.map((destination) => <Link className="directory-card" href={`/${locale}/destinations/${destination.slug}`} key={destination.slug}>
        <div className="directory-card-photo"><Image src={destination.cover} alt="" fill unoptimized /></div>
        <span className="directory-card-number">{String(destinations.indexOf(destination) + 1).padStart(2, "0")} / {String(destinations.length).padStart(2, "0")}</span>
        <div className="directory-card-info"><span>{destination.region[locale]}</span><h2>{destination.name[locale]}</h2><span className="directory-card-link">{ui.discover}<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M7 17 17 7M7 7h10v10" /></svg></span></div>
      </Link>)}</section> : <p className="region-empty">{ui.empty}</p>}
      <footer className="destination-footer"><Link href={localizedPath(locale)} className="destination-brand"><span className="destination-brand-mark" aria-hidden="true">e<span>.</span></span><span>explore azerbaijan</span></Link><span>© 2026 · EXPLORE AZERBAIJAN</span></footer>
    </main>
  );
}
