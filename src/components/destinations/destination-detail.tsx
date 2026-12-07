"use client";

import Link from "next/link";
import Image from "next/image";
import { FAVORITES_KEY, TRIP_REGIONS_KEY, SAVED_EVENT, readSlugs, writeSlugs } from "@/lib/saved-items";
import { localeLabels } from "@/lib/locale";
import { useState, useSyncExternalStore } from "react";
import type { Destination, Locale } from "@/lib/destinations";

const labels = {
  az: { back: "Bölgələrə qayıt", about: "Bölgə haqqında", heritage: "Tarix və mədəniyyət", sights: "Görməli yerlər", food: "Yerli mətbəx", gallery: "Fotoqalereya", map: "Xəritədə", tips: "Səyahət tövsiyələri", favorite: "Sevimlilərə əlavə et", favorited: "Sevimlilərdədir", add: "Səyahət planına əlavə et", added: "Planına əlavə edildi", sources: "Məlumat mənbələri", explore: "Rəsmi səyahət məlumatı", brand: "explore azerbaijan", days: "Kiçik addım, böyük xatirə", planTitle: "Bu bölgəni marşrutuna əlavə et", zoom: "Xəritədə aç", list: "Bütün bölgələr", plan: "Planlayıcı", favorites: "Sevimlilər" },
  en: { back: "Back to regions", about: "About the region", heritage: "History & culture", sights: "Places to see", food: "Local cuisine", gallery: "Photo gallery", map: "Find on the map", tips: "Travel tips", favorite: "Add to favourites", favorited: "Saved to favourites", add: "Add to trip plan", added: "Added to your plan", sources: "Information sources", explore: "Official travel information", brand: "explore azerbaijan", days: "A small detour, a lasting memory", planTitle: "Add this region to your journey", zoom: "Open map", list: "All regions", plan: "Trip planner", favorites: "Favourites" },
  ru: { back: "Назад к регионам", about: "О регионе", heritage: "История и культура", sights: "Достопримечательности", food: "Местная кухня", gallery: "Фотогалерея", map: "На карте", tips: "Советы путешественникам", favorite: "В избранное", favorited: "В избранном", add: "Добавить в маршрут", added: "Добавлено в маршрут", sources: "Источники информации", explore: "Официальная информация о поездке", brand: "explore azerbaijan", days: "Небольшой поворот — яркое воспоминание", planTitle: "Добавьте регион в маршрут", zoom: "Открыть карту", list: "Все регионы", plan: "Планировщик", favorites: "Избранное" },
} as const;

const localeNames: Record<Locale, string> = { az: "AZ", en: "EN", ru: "RU" };
const localized = (value: Record<Locale, string>, locale: Locale) => value[locale];
const subscribeToSavedLists = (callback: () => void) => {
  window.addEventListener("storage", callback);
  window.addEventListener(SAVED_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(SAVED_EVENT, callback);
  };
};
const useSavedFlag = (key: string, slug: string) => useSyncExternalStore(
  subscribeToSavedLists,
  () => readSlugs(key).includes(slug),
  () => false,
);

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return <svg aria-hidden="true" viewBox="0 0 24 24" className="destination-arrow"><path d={diagonal ? "M7 17 17 7M7 7h10v10" : "M4 12h15m-6-6 6 6-6 6"} /></svg>;
}

export default function DestinationDetail({ destination, locale }: { destination: Destination; locale: Locale }) {
  const favorite = useSavedFlag(FAVORITES_KEY, destination.slug);
  const added = useSavedFlag(TRIP_REGIONS_KEY, destination.slug);
  const [toast, setToast] = useState("");
  const ui = labels[locale];
  const name = localized(destination.name, locale);
  const coordinates = destination.coordinates;
  const mapUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${coordinates.lon - 0.16}%2C${coordinates.lat - 0.12}%2C${coordinates.lon + 0.16}%2C${coordinates.lat + 0.12}&layer=mapnik&marker=${coordinates.lat}%2C${coordinates.lon}`;
  const mapLink = `https://www.openstreetmap.org/?mlat=${coordinates.lat}&mlon=${coordinates.lon}#map=11/${coordinates.lat}/${coordinates.lon}`;

  function toggleFavorite() {
    const current = readSlugs(FAVORITES_KEY);
    const next = current.includes(destination.slug) ? current.filter((slug) => slug !== destination.slug) : [...current, destination.slug];
    writeSlugs(FAVORITES_KEY, next);
    setToast(next.includes(destination.slug) ? ui.favorited : ui.favorite);
    window.setTimeout(() => setToast(""), 2200);
  }

  function addToPlan() {
    const current = readSlugs(TRIP_REGIONS_KEY);
    const next = current.includes(destination.slug) ? current : [...current, destination.slug];
    writeSlugs(TRIP_REGIONS_KEY, next);
    setToast(ui.added);
    window.setTimeout(() => setToast(""), 2200);
  }

  return (
    <main id="main-content" tabIndex={-1} className="destination-page">
      <header className="destination-header">
        <Link className="destination-brand" href={`/${locale}/destinations`}><span className="destination-brand-mark" aria-hidden="true">e<span>.</span></span><span>{ui.brand}</span></Link>
        <nav className="destination-nav" aria-label={localeLabels[locale].navigation}><Link href={`/${locale}/destinations`}>{ui.list}</Link><a href="#food">{ui.food}</a><a href="#map">{ui.map}</a><a href="#travel-tips">{ui.tips}</a><Link href={`/${locale}/planner`}>{ui.plan}</Link><Link href={`/${locale}/favorites`}>{ui.favorites}</Link></nav>
        <div className="destination-languages" role="group" aria-label={localeLabels[locale].languages}>{(["az", "en", "ru"] as Locale[]).map((code) => <Link className={locale === code ? "active" : ""} href={`/${code}/destinations/${destination.slug}`} key={code} hrefLang={code} lang={code} aria-current={locale === code ? "page" : undefined}>{localeNames[code]}</Link>)}</div>
      </header>

      <section className="destination-cover">
        <Image className="destination-cover-image" src={destination.cover} alt="" fill unoptimized loading="eager" fetchPriority="high" />
        <div className="destination-cover-content">
          <Link href={`/${locale}/destinations`} className="destination-back"><Arrow diagonal />{ui.back}</Link>
          <p className="destination-kicker"><span />{localized(destination.region, locale)}</p>
          <h1>{name}</h1>
          <p>{localized(destination.intro, locale)}</p>
          <div className="destination-actions">
            <button className={`destination-action destination-action--light${favorite ? " is-active" : ""}`} onClick={toggleFavorite} aria-pressed={favorite}><span aria-hidden="true">{favorite ? "♥" : "♡"}</span>{favorite ? ui.favorited : ui.favorite}</button>
            <button className={`destination-action${added ? " is-active" : ""}`} onClick={addToPlan}><span aria-hidden="true">{added ? "✓" : "+"}</span>{added ? ui.added : ui.add}</button>
          </div>
        </div>
        <span className="destination-coordinates">{coordinates.lat.toFixed(4)}° N · {coordinates.lon.toFixed(4)}° E</span>
      </section>

      <div className="destination-layout">
        <aside className="destination-aside"><span>EXPLORE<br />AZERBAIJAN</span><i />{localized(destination.region, locale)}</aside>
        <article className="destination-content">
          <section className="destination-overview"><p className="destination-eyebrow">01 / {ui.about}</p><h2>{name}<br /><em>{ui.days}</em></h2><p>{localized(destination.about, locale)}</p></section>
          <section className="destination-heritage"><p className="destination-eyebrow">02 / {ui.heritage}</p><p>{localized(destination.heritage, locale)}</p></section>

          <section className="destination-section"><div className="destination-section-title"><p className="destination-eyebrow">03 / {ui.sights}</p><h2>{ui.sights}</h2></div><div className="destination-sights">{destination.attractions.map((sight, index) => <div className="destination-sight" key={index}><span>0{index + 1}</span><h3>{localized(sight, locale)}</h3><Arrow diagonal /></div>)}</div></section>

          <section className="destination-food" id="food"><p className="destination-eyebrow">04 / {ui.food}</p><h2>{ui.food}</h2><div className="destination-food-list">{destination.cuisine.map((dish, index) => <span key={index}><i />{localized(dish, locale)}</span>)}</div></section>

          <section className="destination-section destination-gallery-section"><div className="destination-section-title"><p className="destination-eyebrow">05 / {ui.gallery}</p><h2>{ui.gallery}</h2></div><div className="destination-gallery">{destination.gallery.map((image, index) => <div className={`destination-gallery-image gallery-${index + 1}`} key={image}><Image src={image} fill unoptimized alt={`${name} — ${ui.gallery} ${index + 1}`} /></div>)}</div></section>

          <section className="destination-map-section" id="map"><div><p className="destination-eyebrow">06 / {ui.map}</p><h2>{ui.map}</h2><p>{coordinates.lat.toFixed(4)}° N<br />{coordinates.lon.toFixed(4)}° E</p><a className="destination-map-link" href={mapLink} target="_blank" rel="noreferrer">{ui.zoom}<Arrow diagonal /></a></div><iframe title={`${ui.map} — ${name}`} src={mapUrl} loading="lazy" referrerPolicy="no-referrer" />
          </section>

          <section className="destination-tips" id="travel-tips"><p className="destination-eyebrow">07 / {ui.tips}</p><h2>{ui.tips}</h2><ul>{destination.tips.map((tip, index) => <li key={index}><span>0{index + 1}</span>{localized(tip, locale)}</li>)}</ul></section>

          <section className="destination-bottom-cta"><div><p className="destination-eyebrow">{ui.planTitle}</p><h2>{name}</h2></div><button className="destination-action destination-action--light" onClick={addToPlan}><span>{added ? "✓" : "+"}</span>{added ? ui.added : ui.add}<Arrow /></button></section>

          <section className="destination-sources"><p className="destination-eyebrow">{ui.sources}</p>{destination.sources.map((source) => <a href={source.url} key={source.url} target="_blank" rel="noreferrer">{localized(source.label, locale)}<Arrow diagonal /></a>)}</section>
          <Link className="destination-return" href={`/${locale}/destinations`}><Arrow diagonal />{ui.back}</Link>
        </article>
      </div>

      {toast && <div className="destination-toast" role="status">{toast}</div>}
      <footer className="destination-footer"><Link href={`/${locale}/destinations`} className="destination-brand"><span className="destination-brand-mark" aria-hidden="true">e<span>.</span></span><span>{ui.brand}</span></Link><span>© 2026 · EXPLORE AZERBAIJAN</span></footer>
    </main>
  );
}
