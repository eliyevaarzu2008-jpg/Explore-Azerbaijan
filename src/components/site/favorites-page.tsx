"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { destinations, type Locale } from "@/lib/destinations";
import { FAVORITES_KEY, SAVED_EVENT, readSlugs, writeSlugs } from "@/lib/saved-items";
import SiteHeader from "@/components/site/site-header";

const copy = { az: { title: "Sevimli istiqamətlərin", intro: "Saxladığın bölgələrə buradan qayıt.", empty: "Hələ sevimli bölgən yoxdur.", remove: "Sevimlilərdən sil", open: "Bölgəni kəşf et", back: "Bölgələrə bax" }, en: { title: "Your favourite places", intro: "Return to the destinations you saved.", empty: "You have no saved destinations yet.", remove: "Remove from favourites", open: "Explore destination", back: "Browse regions" }, ru: { title: "Ваши избранные места", intro: "Вернитесь к сохранённым направлениям.", empty: "Пока нет сохранённых направлений.", remove: "Удалить из избранного", open: "Открыть путеводитель", back: "Все регионы" } } as const;

export default function FavoritesPage({ locale }: { locale: Locale }) {
  const [saved, setSaved] = useState<string[]>([]);
  const t = copy[locale];
  useEffect(() => { const sync = () => setSaved(readSlugs(FAVORITES_KEY)); sync(); window.addEventListener("storage", sync); window.addEventListener(SAVED_EVENT, sync); return () => { window.removeEventListener("storage", sync); window.removeEventListener(SAVED_EVENT, sync); }; }, []);
  const items = destinations.filter((destination) => saved.includes(destination.slug));
  function remove(slug: string) { const next = saved.filter((item) => item !== slug); writeSlugs(FAVORITES_KEY, next); setSaved(next); }
  return <main id="main-content" tabIndex={-1} className="destination-directory utility-page"><SiteHeader locale={locale} section="favorites" /><section className="directory-hero"><p className="destination-eyebrow"><span />EXPLORE AZERBAIJAN</p><h1>{t.title}</h1><p>{t.intro}</p></section>{items.length ? <section className="saved-grid">{items.map((place) => <article className="saved-card" key={place.slug}><Link href={`/${locale}/destinations/${place.slug}`} className="saved-card-image" style={{ backgroundImage: `linear-gradient(0deg,rgba(20,28,24,.65),transparent),url('${place.cover}')` }} aria-label={`${t.open}: ${place.name[locale]}`}><strong>{place.name[locale]}</strong></Link><button type="button" onClick={() => remove(place.slug)}>{t.remove} <span aria-hidden="true">×</span></button></article>)}</section> : <section className="empty-state"><p>{t.empty}</p><Link className="planner-button" href={`/${locale}/destinations`}>{t.back} ↗</Link></section>}</main>;
}

