import Link from "next/link";
import { competitions, type Locale } from "@/lib/data";

type ExploreProps = {
  params: Promise<{ locale: Locale }>;
  searchParams: Promise<{ q?: string }>;
};

const text = {
  fa: {
    kicker: "ARCH.WORLD / EXPLORE",
    title: "جهان معماری، طراحی و شهرسازی را کاوش کنید.",
    description:
      "مسابقات، پروژه‌ها، ایده‌ها، زمین‌ها و فرصت‌های حرفه‌ای را در یک فضای واحد پیدا کنید.",
    searchPlaceholder: "جستجو در مسابقات، پروژه‌ها، ایده‌ها و فرصت‌ها...",
    search: "جستجو",
    clear: "پاک کردن",
    resultsFor: "نتایج برای",
    noResults: "نتیجه‌ای برای جستجوی شما پیدا نشد.",
    competitions: "مسابقات",
    projects: "پروژه‌ها",
    ideas: "ایده‌ها",
    land: "زمین",
    opportunities: "فرصت‌ها",
    open: "باز",
    upcoming: "به‌زودی",
    featured: "ویژه",
    viewAll: "مشاهده همه",
    exploreMore: "بیشتر کاوش کنید",
    exploreMoreText:
      "از مسابقات معماری تا پروژه‌ها، ایده‌ها و فرصت‌های جدید؛ ARCH.WORLD نقطه شروع شما برای کشف است.",
  },
  en: {
    kicker: "ARCH.WORLD / EXPLORE",
    title: "Explore the world of architecture, design and urbanism.",
    description:
      "Discover competitions, projects, ideas, land opportunities and professional opportunities in one place.",
    searchPlaceholder: "Search competitions, projects, ideas and opportunities...",
    search: "Search",
    clear: "Clear",
    resultsFor: "Results for",
    noResults: "No results found for your search.",
    competitions: "Competitions",
    projects: "Projects",
    ideas: "Ideas",
    land: "Land",
    opportunities: "Opportunities",
    open: "Open",
    upcoming: "Upcoming",
    featured: "Featured",
    viewAll: "View all",
    exploreMore: "Explore more",
    exploreMoreText:
      "From architecture competitions to projects, ideas and new opportunities, ARCH.WORLD is your starting point for discovery.",
  },
  tr: {
    kicker: "ARCH.WORLD / EXPLORE",
    title: "Mimarlık, tasarım ve şehircilik dünyasını keşfedin.",
    description:
      "Yarışmaları, projeleri, fikirleri, arsa fırsatlarını ve profesyonel fırsatları tek bir yerde keşfedin.",
    searchPlaceholder: "Yarışmaları, projeleri, fikirleri ve fırsatları ara...",
    search: "Ara",
    clear: "Temizle",
    resultsFor: "Sonuçlar",
    noResults: "Aramanız için sonuç bulunamadı.",
    competitions: "Yarışmalar",
    projects: "Projeler",
    ideas: "Fikirler",
    land: "Arsa",
    opportunities: "Fırsatlar",
    open: "Açık",
    upcoming: "Yakında",
    featured: "Öne çıkan",
    viewAll: "Tümünü gör",
    exploreMore: "Daha fazlasını keşfedin",
    exploreMoreText:
      "Mimarlık yarışmalarından projelere, fikirlere ve yeni fırsatlara kadar ARCH.WORLD keşif için başlangıç noktanızdır.",
  },
  ar: {
    kicker: "ARCH.WORLD / EXPLORE",
    title: "استكشف عالم العمارة والتصميم والتخطيط الحضري.",
    description:
      "اكتشف المسابقات والمشاريع والأفكار وفرص الأراضي والفرص المهنية في مكان واحد.",
    searchPlaceholder: "ابحث في المسابقات والمشاريع والأفكار والفرص...",
    search: "بحث",
    clear: "مسح",
    resultsFor: "النتائج لـ",
    noResults: "لم يتم العثور على نتائج لبحثك.",
    competitions: "المسابقات",
    projects: "المشاريع",
    ideas: "الأفكار",
    land: "الأراضي",
    opportunities: "الفرص",
    open: "مفتوح",
    upcoming: "قريبًا",
    featured: "مميز",
    viewAll: "عرض الكل",
    exploreMore: "اكتشف المزيد",
    exploreMoreText:
      "من مسابقات العمارة إلى المشاريع والأفكار والفرص الجديدة، ARCH.WORLD هو نقطة انطلاقك للاكتشاف.",
  },
} as const;

const modules = [
  { key: "competitions", href: "competitions", number: "01" },
  { key: "projects", href: "projects", number: "02" },
  { key: "ideas", href: "ideas", number: "03" },
  { key: "land", href: "land", number: "04" },
  { key: "opportunities", href: "opportunities", number: "05" },
] as const;

export default async function ExplorePage({
  params,
  searchParams,
}: ExploreProps) {
  const { locale } = await params;
  const { q } = await searchParams;

  const t = text[locale] ?? text.en;
  const direction = locale === "ar" || locale === "fa" ? "rtl" : "ltr";
  const query = (q ?? "").trim();

  const filteredCompetitions = query
    ? competitions.filter((competition) => {
        const searchable = [
          competition.title[locale],
          competition.description[locale],
          competition.category[locale],
          competition.location[locale],
          competition.organizer[locale],
        ]
          .join(" ")
          .toLocaleLowerCase(locale);

        return searchable.includes(query.toLocaleLowerCase(locale));
      })
    : competitions;

  return (
    <main className="aw-explore" dir={direction} lang={locale}>
      <section className="aw-explore-hero">
        <div className="aw-explore-hero-inner">
          <div className="aw-explore-kicker">{t.kicker}</div>

          <div className="aw-explore-hero-grid">
            <div>
              <h1>{t.title}</h1>
              <p>{t.description}</p>
            </div>

            <div className="aw-explore-index" aria-hidden="true">
              00 / 05
            </div>
          </div>

          <form className="aw-explore-search" method="get">
            <label htmlFor="explore-search" className="sr-only">
              {t.search}
            </label>

            <input
              id="explore-search"
              name="q"
              type="search"
              defaultValue={query}
              placeholder={t.searchPlaceholder}
              autoComplete="off"
            />

            <button type="submit">{t.search}</button>

            {query ? (
              <Link href={`/${locale}/explore`} className="aw-explore-clear">
                {t.clear}
              </Link>
            ) : null}
          </form>
        </div>
      </section>

      <section className="aw-explore-modules">
        <div className="aw-explore-modules-grid">
          {modules.map((module) => (
            <Link
              key={module.key}
              href={`/${locale}/${module.href}`}
              className={`aw-explore-module aw-explore-module-${module.number}`}
            >
              <span>{module.number}</span>
              <strong>
                {t[module.key as keyof typeof t] as string}
              </strong>
              <small>→</small>
            </Link>
          ))}
        </div>
      </section>

      <section className="aw-explore-results">
        <div className="aw-explore-section-head">
          <div>
            <span>01</span>
            <h2>{t.competitions}</h2>
          </div>

          <Link href={`/${locale}/competitions`}>{t.viewAll} →</Link>
        </div>

        {query ? (
          <div className="aw-explore-query">
            {t.resultsFor} <strong>“{query}”</strong>
          </div>
        ) : null}

        {filteredCompetitions.length > 0 ? (
          <div className="aw-explore-competition-grid">
            {filteredCompetitions.map((competition) => (
              <Link
                key={competition.id}
                href={`/${locale}/competitions/${competition.slug}`}
                className="aw-explore-competition"
              >
                <div className="aw-explore-competition-top">
                  <span>{competition.category[locale]}</span>
                  {competition.featured ? (
                    <span>{t.featured}</span>
                  ) : null}
                </div>

                <h3>{competition.title[locale]}</h3>
                <p>{competition.description[locale]}</p>

                <div className="aw-explore-competition-meta">
                  <span>{competition.location[locale]}</span>
                  <span>{competition.deadline[locale]}</span>
                </div>

                <div className="aw-explore-competition-bottom">
                  <span>{competition.prize[locale]}</span>
                  <span>{competition.entry[locale]}</span>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="aw-explore-empty">{t.noResults}</div>
        )}
      </section>

      <section className="aw-explore-final">
        <div>
          <span className="aw-explore-kicker">{t.exploreMore}</span>
          <h2>{t.exploreMore}</h2>
          <p>{t.exploreMoreText}</p>
        </div>

        <div className="aw-explore-final-mark">AW</div>
      </section>
    </main>
  );
}
