"use client";

import Link from "next/link";
import { destinations, type Locale } from "@/lib/destinations";
import SiteHeader from "@/components/site/site-header";

const text = { az: { title: "Azərbaycanı xəritədə kəşf et", intro: "İstiqaməti seç və bölgə səhifəsinə keç.", inset: "Naxçıvan", caption: "xəritədə ayrıca yerləşir", count: "istiqamət" }, en: { title: "Explore Azerbaijan on the map", intro: "Choose a destination to open its guide.", inset: "Nakhchivan", caption: "shown separately on the map", count: "destinations" }, ru: { title: "Откройте Азербайджан на карте", intro: "Выберите направление, чтобы открыть путеводитель.", inset: "Нахчыван", caption: "показан на карте отдельно", count: "направлений" } } as const;

export default function InteractiveMap({ locale }: { locale: Locale }) {
  const t = text[locale];
  const continental = destinations.filter((place) => place.slug !== "nakhchivan");
  return <main id="main-content" tabIndex={-1} className="destination-directory utility-page"><SiteHeader locale={locale} section="map" /><section className="directory-hero"><p className="destination-eyebrow"><span />EXPLORE AZERBAIJAN</p><h1>{t.title}</h1><p>{t.intro}</p></section><section className="map-explorer" aria-label={t.title}>
    <div className="azerbaijan-map"><svg viewBox="0 0 620 430" role="img" aria-label={t.title}><path className="map-land" d="M88 76 166 60 218 78 256 49 302 75 338 54 377 80 422 71 444 98 487 91 516 119 495 146 518 173 492 195 513 228 484 250 460 285 425 289 400 318 365 307 334 342 300 326 276 350 247 327 222 338 207 311 177 303 168 279 137 274 124 244 103 224 116 197 87 171 104 144 78 119Z" /><path className="map-caspian" d="M520 45c30 50 45 105 29 165-13 50-37 87-57 110l-9-24 21-48-9-35 18-31-14-37 12-37-14-38Z" /><path className="map-nakhchivan" d="M47 319 100 300 132 317 126 353 83 366 50 350Z" /></svg>
      {continental.map((place) => { const x = 16 + ((place.coordinates.lon - 44.9) / 5.9) * 68; const y = 12 + ((42.1 - place.coordinates.lat) / 4.5) * 74; return <Link key={place.slug} className="map-pin" style={{ left: `${x}%`, top: `${y}%` }} href={`/${locale}/destinations/${place.slug}`} title={place.name[locale]}><span />{place.name[locale]}</Link>; })}
      {destinations.filter((place) => place.slug === "nakhchivan").map((place) => <Link key={place.slug} className="map-pin map-pin--nakhchivan" href={`/${locale}/destinations/${place.slug}`}><span />{place.name[locale]}</Link>)}
    </div><p className="map-caption">{t.inset} — {t.caption} · {destinations.length} {t.count}</p>
  </section><section className="map-region-list">{destinations.map((place) => <Link key={place.slug} href={`/${locale}/destinations/${place.slug}`}><span>{place.region[locale]}</span><strong>{place.name[locale]}</strong><span aria-hidden="true">↗</span></Link>)}</section></main>;
}

