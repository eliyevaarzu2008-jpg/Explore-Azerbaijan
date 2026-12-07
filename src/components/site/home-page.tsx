"use client";

import { useState } from "react";
import Image from "next/image";
import { localeLabels, locales, localizedPath, type Locale } from "@/lib/locale";

const copy = {
  az: {
    nav: ["Kəşf et", "Bölgələr", "Mətbəx", "Səyahət planı"],
    kicker: "Xəzərin sahilindən Qafqaz zirvələrinə",
    title: "Bir ölkə.\nMin hekayə.",
    intro: "Qədim yollar, sakit dağ kəndləri və hər süfrədə bir hekayə. Azərbaycanın ruhunu öz ritminlə kəşf et.",
    explore: "Səyahətə başla", plan: "Marşrutunu qur", note: "49° 52′ ş.u. · 40° 24′ şm.e.",
    scroll: "Kəşfə davam et", eyebrow: "Ölkəni hiss et", section: "Səni nə cəlb edir?",
    sub: "Səyahətinə bir istiqamət seç. Qalanını Azərbaycan özü danışacaq.",
    regions: "Bölgələr", culture: "Mədəniyyət", taste: "Dadlar", nature: "Təbiət",
    discover: "Kəşf et", moments: "Yolun yadda qalan anları", view: "Hamısına bax",
    bAfter: "Dənizkənarı şəhər həyatı", sheki: "Şəkinin ipək nəfəsi", gabala: "Dağların sakit ritmi", guba: "Qafqazın dağ kəndləri",
    quote: "Bəzən ən gözəl marşrut xəritədə deyil, bir stəkan çayın ətrafında başlayır.",
    quoteBy: "Azərbaycan qonaqpərvərliyi", footer: "Azərbaycanın hər guşəsində yeni bir hekayə var.",
    menu: "Menyu", badge: "AZƏRBAYCAN · 2026", city: "Bakı, Azərbaycan", backToTop: "Yuxarı qayıt", signoff: "Səyahət ruhu",
  },
  en: {
    nav: ["Discover", "Regions", "Cuisine", "Plan your trip"],
    kicker: "From the Caspian shore to the Caucasus peaks",
    title: "One country.\nA thousand stories.",
    intro: "Ancient paths, quiet mountain villages, and a story at every table. Find the spirit of Azerbaijan at your own pace.",
    explore: "Start exploring", plan: "Plan your journey", note: "49° 52′ E · 40° 24′ N",
    scroll: "Scroll to discover", eyebrow: "Feel the country", section: "What draws you in?",
    sub: "Choose a direction for your journey. Azerbaijan will tell you the rest.",
    regions: "Regions", culture: "Culture", taste: "Flavours", nature: "Nature",
    discover: "Discover", moments: "Moments along the way", view: "View all",
    bAfter: "Life by the Caspian", sheki: "The silk spirit of Sheki", gabala: "A slower mountain rhythm", guba: "Villages of the Caucasus",
    quote: "Sometimes the loveliest journey begins not on a map, but around a glass of tea.",
    quoteBy: "Azerbaijani hospitality", footer: "Every corner of Azerbaijan holds a new story.",
    menu: "Menu", badge: "AZERBAIJAN · 2026", city: "Baku, Azerbaijan", backToTop: "Back to top", signoff: "Made to wander",
  },
  ru: {
    nav: ["Откройте", "Регионы", "Кухня", "Мой маршрут"],
    kicker: "От берегов Каспия до вершин Кавказа",
    title: "Одна страна.\nТысячи историй.",
    intro: "Древние тропы, тихие горные сёла и история за каждым столом. Откройте дух Азербайджана в своём ритме.",
    explore: "Начать путешествие", plan: "Составить маршрут", note: "49° 52′ в.д. · 40° 24′ с.ш.",
    scroll: "Листайте, чтобы открыть", eyebrow: "Почувствуйте страну", section: "Что вас вдохновляет?",
    sub: "Выберите направление путешествия. Остальное расскажет сам Азербайджан.",
    regions: "Регионы", culture: "Культура", taste: "Вкусы", nature: "Природа",
    discover: "Открыть", moments: "Моменты в пути", view: "Смотреть всё",
    bAfter: "Город у Каспия", sheki: "Шёлковое дыхание Шеки", gabala: "Ритм гор", guba: "Горные сёла Кавказа",
    quote: "Порой самый красивый маршрут начинается не на карте, а за чашкой чая.",
    quoteBy: "Азербайджанское гостеприимство", footer: "В каждом уголке Азербайджана — новая история.",
    menu: "Меню", badge: "АЗЕРБАЙДЖАН · 2026", city: "Баку, Азербайджан", backToTop: "Наверх", signoff: "Дух путешествий",
  },
};

const heroImage = (width: number) => `https://images.unsplash.com/photo-1752758511284-047849e9cee8?auto=format&fit=crop&w=${width}&q=80`;

const experiences = [
  { slug: "baku", name: "Baku", az: "Bakı", ru: "Баку", tag: "01 / 09", image: "https://images.unsplash.com/photo-1744640633027-d64783d93dbd?auto=format&fit=crop&w=1200&q=85", className: "experience-card--large" },
  { slug: "sheki", name: "Sheki", az: "Şəki", ru: "Шеки", tag: "02 / 09", image: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fc/Shaki_khan_palace_fa%C3%A7ade.jpg/960px-Shaki_khan_palace_fa%C3%A7ade.jpg", className: "" },
  { slug: "gabala", name: "Gabala", az: "Qəbələ", ru: "Габала", tag: "03 / 09", image: "https://azerbaijan.travel/resize3000/center/pages/343/skiing-tufandag-mountain-resorts-01.jpg", className: "" },
  { slug: "guba", name: "Guba", az: "Quba", ru: "Губа", tag: "04 / 09", image: "https://azerbaijan.travel/resize3000/center/pages/329/khinalig-witness-life-remote-mountain-villages-09.jpg", className: "" },
];

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return <svg aria-hidden="true" viewBox="0 0 24 24" className="arrow-icon"><path d={diagonal ? "M7 17 17 7M7 7h10v10" : "M4 12h15m-6-6 6 6-6 6"} /></svg>;
}

export default function Home({ locale }: { locale: Locale }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const t = copy[locale];
  const labels = localeLabels[locale];

  return (
    <main lang={locale} id="main-content" tabIndex={-1}>
      {locale === "az" && <a className="skip-link" href="#discover">{labels.skip}</a>}
      <section className="hero" id="top">
        <div className="hero-photo">
          {/* eslint-disable-next-line @next/next/no-img-element -- Unsplash already provides width-specific images. */}
          <img src={heroImage(1280)} srcSet={[640, 960, 1280, 1920, 2400].map((width) => `${heroImage(width)} ${width}w`).join(", ")} sizes="(max-width: 700px) 120vw, 100vw" alt="" fetchPriority="high" />
        </div>
        <div className="hero-grain" />
        <header className="site-header" onKeyDown={(event) => { if (event.key === "Escape") { setMenuOpen(false); event.currentTarget.querySelector<HTMLButtonElement>(".menu-toggle")?.focus(); } }}>
          <a className="brand" href="#top">
            <span className="brand-mark" aria-hidden="true">e<span>.</span></span>
            <span className="brand-name">explore<br />azerbaijan</span>
          </a>
          <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label={t.menu} aria-expanded={menuOpen} aria-controls="home-navigation">
            <span /><span />
          </button>
          <nav className={`main-nav${menuOpen ? " is-open" : ""}`} aria-label={labels.navigation} id="home-navigation">
            {t.nav.map((item, index) => <a key={item} href={["#discover", `/${locale}/destinations`, `/${locale}/cuisine`, `/${locale}/planner`][index]} onClick={() => setMenuOpen(false)}>{item}</a>)}
          </nav>
          <div className="header-actions">
            <div className="language-switch" role="group" aria-label={labels.languages}>
              {locales.map((lang) => (
                <a key={lang} href={localizedPath(lang)} hrefLang={lang} lang={lang} className={locale === lang ? "active" : ""} aria-current={locale === lang ? "page" : undefined}>{lang.toUpperCase()}</a>
              ))}
            </div>
          <a className="header-cta" href={`/${locale}/planner`}><span>{t.plan}</span><Arrow diagonal /></a>
          </div>
        </header>

        <div className="hero-content">
          <p className="eyebrow"><span className="eyebrow-line" />{t.kicker}</p>
          <h1>{t.title.split("\n").map((line, i) => <span key={line} className={i === 1 ? "serif-line" : ""}>{line}</span>)}</h1>
          <p className="hero-intro">{t.intro}</p>
          <div className="hero-buttons">
            <a className="button button--light" href="#discover">{t.explore}<Arrow /></a>
            <a className="text-link" href={`/${locale}/planner`}>{t.plan}<Arrow diagonal /></a>
          </div>
        </div>

        <div className="hero-bottom">
          <span className="coordinate">{t.note}</span>
          <a className="scroll-cue" href="#discover"><span className="scroll-line" />{t.scroll}</a>
          <span className="hero-index">01 <i /> 04</span>
        </div>
        <div className="hero-caption"><span className="caption-dot" /> {t.city}</div>
      </section>

      <section className="intro-section" id="discover" tabIndex={-1}>
        <div className="section-heading">
          <p className="eyebrow eyebrow--dark"><span className="eyebrow-line" />{t.eyebrow}</p>
          <h2>{t.section}</h2>
          <p className="section-sub">{t.sub}</p>
        </div>
        <div className="category-row" id="regions">
          {(["regions", "culture", "taste", "nature"] as const).map((key, i) => (
            <a key={key} className="category-item" href={i === 0 ? `/${locale}/destinations` : i === 2 ? `/${locale}/cuisine` : i === 1 ? `/${locale}/map` : "#moments"}>
              <span className="category-number">0{i + 1}</span><span className="category-name">{t[key]}</span><Arrow diagonal />
            </a>
          ))}
        </div>
      </section>

      <section className="moments-section" id="moments">
        <div className="moments-top"><div><p className="eyebrow eyebrow--dark"><span className="eyebrow-line" />{t.badge}</p><h2>{t.moments}</h2></div><a href={`/${locale}/destinations`} className="view-all">{t.view}<Arrow /></a></div>
        <div className="experience-grid">
          {experiences.map((item, i) => <a className={`experience-card ${item.className}`} href={`/${locale}/destinations/${item.slug}`} key={item.name}>
            <Image className="experience-image" src={item.image} alt="" fill unoptimized />
            <span className="experience-tag">{item.tag}</span>
            <div className="experience-copy"><span>{[t.bAfter, t.sheki, t.gabala, t.guba][i]}</span><h3>{locale === "az" ? item.az : locale === "ru" ? item.ru : item.name}</h3><span className="experience-link">{t.discover}<Arrow diagonal /></span></div>
          </a>)}
        </div>
      </section>

      <section className="quote-section" id="flavours">
        <span className="quote-mark">“</span><blockquote>{t.quote}</blockquote><span className="quote-by">— {t.quoteBy}</span>
      </section>

      <footer className="site-footer" id="plan">
        <div className="footer-brand"><span className="brand-mark">e<span>.</span></span><span className="footer-tagline">{t.footer}</span></div>
        <div className="footer-bottom"><span>© 2026 EXPLORE AZERBAIJAN</span><span>{t.signoff}</span><a href="#top">{t.backToTop} ↑</a></div>
      </footer>
    </main>
  );
}
