"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { destinations, type Locale } from "@/lib/destinations";
import { SAVED_EVENT, TRIP_DETAILS_KEY, TRIP_REGIONS_KEY, readSlugs, writeSlugs } from "@/lib/saved-items";
import SiteHeader from "@/components/site/site-header";

type ItineraryDay = { region: string; places: string[] };
type SavedPlan = { duration: number; budget: number; days: ItineraryDay[] };
const copy = {
  az: { title: "Öz marşrutunu qur", intro: "Bölgələrini seç, günlərini planlaşdır və səfər büdcəni təxmini hesabla.", region: "Bölgələr", duration: "Səyahət müddəti (gün)", budget: "Büdcə (AZN)", day: "Gün", add: "Məkan əlavə et", remove: "Sil", saved: "Plan bu cihazda saxlanılır.", estimate: "Təxmini gündəlik xərc: ~120 AZN / nəfər (yerli nəqliyyat, yemək və giriş haqları). Bu, yalnız planlama üçündür; real qiymətlər dəyişir.", total: "Planlanan təxmini xərc", save: "Planı saxla", empty: "Plan yaratmaq üçün ən azı bir bölgə seç.", choose: "Bölgə seç" },
  en: { title: "Build your own itinerary", intro: "Choose destinations, organise your days and estimate a trip budget.", region: "Destinations", duration: "Trip duration (days)", budget: "Budget (AZN)", day: "Day", add: "Add a place", remove: "Remove", saved: "Your plan is saved on this device.", estimate: "Estimated daily spend: ~AZN 120 per person (local transport, meals and entry fees). Planning estimate only; actual prices vary.", total: "Estimated planned cost", save: "Save itinerary", empty: "Choose at least one destination to build a plan.", choose: "Choose a destination" },
  ru: { title: "Составьте свой маршрут", intro: "Выберите направления, распланируйте дни и оцените бюджет поездки.", region: "Направления", duration: "Продолжительность (дней)", budget: "Бюджет (AZN)", day: "День", add: "Добавить место", remove: "Удалить", saved: "План сохранён на этом устройстве.", estimate: "Ориентировочные расходы: ~120 AZN на человека в день (местный транспорт, питание и входные билеты). Это только оценка для планирования; цены меняются.", total: "Ориентировочная стоимость плана", save: "Сохранить маршрут", empty: "Выберите хотя бы одно направление.", choose: "Выберите регион" },
} as const;

function reconcileDays(regions: string[], duration: number, days: ItineraryDay[] = []): ItineraryDay[] {
  return Array.from({ length: duration }, (_, index) => {
    const day = days[index];
    if (day && regions.includes(day.region)) return day;
    return { region: regions[index % regions.length] ?? "", places: [] };
  });
}

const clampDuration = (value: number) => Math.max(1, Math.min(21, Math.trunc(value) || 1));

function restoreDays(value: unknown): ItineraryDay[] {
  if (!Array.isArray(value)) return [];

  return value.slice(0, 21).map((day) => ({
    region: typeof day?.region === "string" ? day.region : "",
    places: Array.isArray(day?.places)
      ? day.places.filter((place: unknown): place is string => typeof place === "string")
      : [],
  }));
}

function readRegions() {
  return readSlugs(TRIP_REGIONS_KEY).filter((slug) => destinations.some((destination) => destination.slug === slug));
}

function attractionFor(region: string, place: string) {
  return destinations.find((destination) => destination.slug === region)?.attractions
    .find((attraction) => Object.values(attraction).includes(place));
}

export default function PlannerPage({ locale }: { locale: Locale }) {
  const t = copy[locale];
  const [selected, setSelected] = useState<string[]>([]);
  const [duration, setDuration] = useState(3);
  const [budget, setBudget] = useState(500);
  const [days, setDays] = useState<ItineraryDay[]>(reconcileDays([], 3));
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const hydrate = () => {
      const stored = readRegions();
      setSelected(stored);
      try {
        const plan = JSON.parse(localStorage.getItem(TRIP_DETAILS_KEY) ?? "null") as SavedPlan | null;
        const duration = typeof plan?.duration === "number" ? clampDuration(plan.duration) : 3;
        setDuration(duration);
        setBudget(typeof plan?.budget === "number" ? Math.max(0, plan.budget) : 500);
        setDays(reconcileDays(stored, duration, restoreDays(plan?.days)));
      } catch {
        setDays(reconcileDays(stored, 3));
      }
      setReady(true);
    };
    const timer = window.setTimeout(hydrate, 0);
    const sync = () => {
      const stored = readRegions();
      setSelected(stored);
      setDays((current) => reconcileDays(stored, current.length, current));
    };
    window.addEventListener(SAVED_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener(SAVED_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);
  const dayEstimate = duration * 120;
  function toggleRegion(slug: string) {
    const next = selected.includes(slug) ? selected.filter((item) => item !== slug) : [...selected, slug];
    writeSlugs(TRIP_REGIONS_KEY, next);
  }
  function changeDuration(value: number) {
    const next = clampDuration(value);
    setDuration(next);
    setDays((current) => reconcileDays(selected, next, current));
  }
  function updateRegion(index: number, slug: string) { setDays((current) => current.map((day, i) => i === index ? { region: slug, places: [] } : day)); }
  function nextAttraction(day: ItineraryDay) {
    const region = destinations.find((place) => place.slug === day.region);
    return region?.attractions.find((attraction) => !day.places.some((place) => attractionFor(day.region, place) === attraction));
  }

  function addPlace(index: number) {
    setDays((current) => current.map((day, i) => {
      if (i !== index) return day;
      const attraction = nextAttraction(day);
      return attraction ? { ...day, places: [...day.places, attraction.en] } : day;
    }));
  }
  function removePlace(dayIndex: number, placeIndex: number) { setDays((current) => current.map((day, i) => i === dayIndex ? { ...day, places: day.places.filter((_, j) => j !== placeIndex) } : day)); }
  function save() { const plan: SavedPlan = { duration, budget, days }; localStorage.setItem(TRIP_DETAILS_KEY, JSON.stringify(plan)); writeSlugs(TRIP_REGIONS_KEY, selected); }
  return <main id="main-content" tabIndex={-1} className="destination-directory utility-page"><SiteHeader locale={locale} section="planner" /><section className="directory-hero"><p className="destination-eyebrow"><span />EXPLORE AZERBAIJAN</p><h1>{t.title}</h1><p>{t.intro}</p></section><div className="planner-shell"><section className="planner-controls"><div className="planner-control"><h2>{t.region}</h2><div className="planner-region-options">{destinations.map((place) => <label key={place.slug}><input type="checkbox" checked={selected.includes(place.slug)} onChange={() => toggleRegion(place.slug)} />{place.name[locale]}</label>)}</div></div><label className="planner-control"><span>{t.duration}</span><input type="number" min="1" max="21" value={duration} onChange={(event) => changeDuration(Number(event.target.value) || 1)} /></label><label className="planner-control"><span>{t.budget}</span><input type="number" min="0" step="50" value={budget} onChange={(event) => setBudget(Math.max(0, Number(event.target.value) || 0))} /></label><p className="planner-estimate">{t.estimate}</p><p className="planner-total">{t.total}: <strong>~{dayEstimate.toLocaleString(locale)} AZN</strong><span>{locale === "az" ? `Ayrılmış büdcə: ${budget} AZN` : locale === "ru" ? `Ваш бюджет: ${budget} AZN` : `Your budget: ${budget} AZN`}</span></p><button className="planner-button" type="button" onClick={save} disabled={!ready}>{t.save}</button><p className="planner-saved">{t.saved}</p></section>
    <section className="planner-itinerary" aria-label={t.title}>{selected.length === 0 ? <div className="empty-state"><p>{t.empty}</p><Link href={`/${locale}/destinations`}>{locale === "az" ? "Bölgələrə bax" : locale === "ru" ? "Все регионы" : "Browse regions"} ↗</Link></div> : days.map((day, index) => { const selectedDestination = destinations.find((place) => place.slug === day.region); const available = nextAttraction(day); return <article className="planner-day" key={index}><div className="planner-day-heading"><span>{t.day} {index + 1}</span><select aria-label={`${t.day} ${index + 1}`} value={day.region} onChange={(event) => updateRegion(index, event.target.value)}>{destinations.filter((place) => selected.includes(place.slug)).map((place) => <option key={place.slug} value={place.slug}>{place.name[locale]}</option>)}</select></div>{day.places.length ? <ul>{day.places.map((place, placeIndex) => <li key={`${place}-${placeIndex}`}><span>{attractionFor(day.region, place)?.[locale] ?? place}</span><button type="button" onClick={() => removePlace(index, placeIndex)} aria-label={`${t.remove}: ${attractionFor(day.region, place)?.[locale] ?? place}`}>×</button></li>)}</ul> : <p className="planner-no-places">{selectedDestination?.name[locale]}</p>}<button type="button" className="planner-add-place" disabled={!available} onClick={() => addPlace(index)}>+ {t.add}</button></article>; })}</section></div></main>;
}

