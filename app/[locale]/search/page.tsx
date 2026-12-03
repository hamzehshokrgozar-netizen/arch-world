import Link from "next/link";
import { Locale } from "@/lib/i18n/config";

type SearchItem = {
  type: "competition" | "project" | "idea" | "land" | "opportunity";
  slug: string;
  title: Record<Locale, string>;
  description: Record<Locale, string>;
  meta: Record<Locale, string>;
};

const items: SearchItem[] = [
  {
    type: "competition",
    slug: "future-cultural-center",
    title: {
      fa: "مرکز فرهنگی آینده",
      en: "Future Cultural Center",
      tr: "Geleceğin Kültür Merkezi",
      ar: "المركز الثقافي المستقبلي",
    },
    description: {
      fa: "مسابقه طراحی یک مرکز فرهنگی معاصر",
      en: "A competition for a contemporary cultural center",
      tr: "Çağdaş bir kültür merkezi tasarım yarışması",
      ar: "مسابقة لتصميم مركز ثقافي معاصر",
    },
    meta: {
      fa: "مسابقه معماری",
      en: "Architecture Competition",
      tr: "Mimarlık Yarışması",
      ar: "مسابقة معمارية",
    },
  },
  {
    type: "competition",
    slug: "green-city-2050",
    title: {
      fa: "شهر سبز ۲۰۵۰",
      en: "Green City 2050",
      tr: "Yeşil Şehir 2050",
      ar: "المدينة الخضراء 2050",
    },
    description: {
      fa: "چشم‌انداز طراحی شهری پایدار برای آینده",
      en: "A sustainable urban design vision for the future",
      tr: "Gelecek için sürdürülebilir kentsel tasarım vizyonu",
      ar: "رؤية للتصميم الحضري المستدام للمستقبل",
    },
    meta: {
      fa: "طراحی شهری",
      en: "Urban Design",
      tr: "Kentsel Tasarım",
      ar: "تصميم حضري",
    },
  },
  {
    type: "project",
    slug: "coastal-cultural-center",
    title: {
      fa: "مرکز فرهنگی ساحلی",
      en: "Coastal Cultural Center",
      tr: "Kıyı Kültür Merkezi",
      ar: "المركز الثقافي الساحلي",
    },
    description: {
      fa: "پروژه‌ای معماری در ناحیه ساحلی گیلان",
      en: "An architectural project on the coast of Gilan",
      tr: "Gilan kıyısında bir mimari proje",
      ar: "مشروع معماري على ساحل جيلان",
    },
    meta: {
      fa: "پروژه معماری · گیلان",
      en: "Architecture Project · Gilan",
      tr: "Mimari Proje · Gilan",
      ar: "مشروع معماري · جيلان",
    },
  },
  {
    type: "project",
    slug: "urban-mobility-hub",
    title: {
      fa: "مرکز جابه‌جایی شهری",
      en: "Urban Mobility Hub",
      tr: "Kentsel Ulaşım Merkezi",
      ar: "مركز التنقل الحضري",
    },
    description: {
      fa: "یک هاب شهری برای حمل‌ونقل و فضای عمومی",
      en: "An urban hub connecting mobility and public space",
      tr: "Ulaşım ve kamusal alanı birleştiren kentsel merkez",
      ar: "مركز حضري يربط التنقل بالفضاء العام",
    },
    meta: {
      fa: "طراحی شهری · استانبول",
      en: "Urban Design · Istanbul",
      tr: "Kentsel Tasarım · İstanbul",
      ar: "تصميم حضري · إسطنبول",
    },
  },
  {
    type: "idea",
    slug: "living-shore",
    title: {
      fa: "ساحل زنده",
      en: "Living Shore",
      tr: "Yaşayan Kıyı",
      ar: "الساحل الحي",
    },
    description: {
      fa: "ایده‌ای برای بازتعریف رابطه شهر و ساحل",
      en: "An idea for redefining the relationship between city and coast",
      tr: "Şehir ve kıyı ilişkisini yeniden tanımlayan bir fikir",
      ar: "فكرة لإعادة تعريف العلاقة بين المدينة والساحل",
    },
    meta: {
      fa: "ایده شهری",
      en: "Urban Idea",
      tr: "Kentsel Fikir",
      ar: "فكرة حضرية",
    },
  },
  {
    type: "idea",
    slug: "adaptive-public-space",
    title: {
      fa: "فضای عمومی تطبیق‌پذیر",
      en: "Adaptive Public Space",
      tr: "Uyarlanabilir Kamusal Alan",
      ar: "الفضاء العام المتكيف",
    },
    description: {
      fa: "سیستمی برای تغییرپذیری فضاهای عمومی",
      en: "A system for adaptable public spaces",
      tr: "Uyarlanabilir kamusal alanlar için bir sistem",
      ar: "نظام للفضاءات العامة المتكيفة",
    },
    meta: {
      fa: "طراحی شهری",
      en: "Urban Design",
      tr: "Kentsel Tasarım",
      ar: "تصميم حضري",
    },
  },
  {
    type: "land",
    slug: "gilan-coastal-site",
    title: {
      fa: "سایت ساحلی گیلان",
      en: "Gilan Coastal Site",
      tr: "Gilan Kıyı Alanı",
      ar: "الموقع الساحلي في جيلان",
    },
    description: {
      fa: "زمین ساحلی در حال بررسی و ارزیابی",
      en: "A coastal site under review and assessment",
      tr: "İncelenen ve değerlendirilen kıyı arazisi",
      ar: "موقع ساحلي قيد المراجعة والتقييم",
    },
    meta: {
      fa: "زمین · ۴۸۰۰ مترمربع",
      en: "Land · 4,800 m²",
      tr: "Arazi · 4.800 m²",
      ar: "أرض · 4,800 م²",
    },
  },
  {
    type: "land",
    slug: "urban-edge-tehran",
    title: {
      fa: "لبه شهری تهران",
      en: "Tehran Urban Edge",
      tr: "Tahran Kentsel Kenarı",
      ar: "الحافة الحضرية في طهران",
    },
    description: {
      fa: "زمین شهری برای ارزیابی اولیه توسعه",
      en: "Urban land for initial development assessment",
      tr: "İlk gelişim değerlendirmesi için kentsel arazi",
      ar: "أرض حضرية للتقييم الأولي للتطوير",
    },
    meta: {
      fa: "زمین · تهران",
      en: "Land · Tehran",
      tr: "Arazi · Tahran",
      ar: "أرض · طهران",
    },
  },
  {
    type: "opportunity",
    slug: "architectural-design-collaboration",
    title: {
      fa: "همکاری طراحی معماری",
      en: "Architectural Design Collaboration",
      tr: "Mimari Tasarım İş Birliği",
      ar: "تعاون في التصميم المعماري",
    },
    description: {
      fa: "فرصتی برای همکاری حرفه‌ای در یک پروژه معماری",
      en: "A professional collaboration opportunity in architecture",
      tr: "Mimarlık alanında profesyonel iş birliği fırsatı",
      ar: "فرصة للتعاون المهني في مجال العمارة",
    },
    meta: {
      fa: "همکاری · بین‌المللی",
      en: "Collaboration · International",
      tr: "İş Birliği · Uluslararası",
      ar: "تعاون · دولي",
    },
  },
  {
    type: "opportunity",
    slug: "competition-jury-opportunity",
    title: {
      fa: "فرصت عضویت در هیئت داوری",
      en: "Competition Jury Opportunity",
      tr: "Yarışma Jürisi Fırsatı",
      ar: "فرصة للانضمام إلى لجنة تحكيم",
    },
    description: {
      fa: "فراخوان همکاری به عنوان داور مسابقات",
      en: "An opportunity to join an architecture competition jury",
      tr: "Mimarlık yarışması jürisine katılma fırsatı",
      ar: "فرصة للانضمام إلى لجنة تحكيم مسابقة معمارية",
    },
    meta: {
      fa: "داوری · بین‌المللی",
      en: "Jury · International",
      tr: "Jüri · Uluslararası",
      ar: "تحكيم · دولي",
    },
  },
];

const text: Record<
  Locale,
  {
    kicker: string;
    title: string;
    description: string;
    placeholder: string;
    search: string;
    results: string;
    all: string;
    empty: string;
    clear: string;
    types: Record<SearchItem["type"], string>;
    back: string;
  }
> = {
  fa: {
    kicker: "ARCH.WORLD / SEARCH",
    title: "جستجوی جهانی",
    description: "در تمام لایه‌های ARCH.WORLD جستجو کنید.",
    placeholder: "مسابقه، پروژه، ایده، زمین یا فرصت...",
    search: "جستجو",
    results: "نتایج جستجو",
    all: "همه نتایج",
    empty: "نتیجه‌ای برای این جستجو پیدا نشد.",
    clear: "پاک کردن",
    types: {
      competition: "مسابقات",
      project: "پروژه‌ها",
      idea: "ایده‌ها",
      land: "زمین‌ها",
      opportunity: "فرصت‌ها",
    },
    back: "بازگشت به Explore",
  },
  en: {
    kicker: "ARCH.WORLD / SEARCH",
    title: "Global Search",
    description: "Search across the ARCH.WORLD ecosystem.",
    placeholder: "Competition, project, idea, land or opportunity...",
    search: "Search",
    results: "Search Results",
    all: "All Results",
    empty: "No results found for this search.",
    clear: "Clear",
    types: {
      competition: "Competitions",
      project: "Projects",
      idea: "Ideas",
      land: "Land",
      opportunity: "Opportunities",
    },
    back: "Back to Explore",
  },
  tr: {
    kicker: "ARCH.WORLD / SEARCH",
    title: "Global Arama",
    description: "ARCH.WORLD ekosisteminin tamamında arayın.",
    placeholder: "Yarışma, proje, fikir, arazi veya fırsat...",
    search: "Ara",
    results: "Arama Sonuçları",
    all: "Tüm Sonuçlar",
    empty: "Bu arama için sonuç bulunamadı.",
    clear: "Temizle",
    types: {
      competition: "Yarışmalar",
      project: "Projeler",
      idea: "Fikirler",
      land: "Araziler",
      opportunity: "Fırsatlar",
    },
    back: "Explore'a Dön",
  },
  ar: {
    kicker: "ARCH.WORLD / SEARCH",
    title: "البحث العالمي",
    description: "ابحث عبر منظومة ARCH.WORLD بالكامل.",
    placeholder: "مسابقة، مشروع، فكرة، أرض أو فرصة...",
    search: "بحث",
    results: "نتائج البحث",
    all: "جميع النتائج",
    empty: "لم يتم العثور على نتائج لهذا البحث.",
    clear: "مسح",
    types: {
      competition: "المسابقات",
      project: "المشاريع",
      idea: "الأفكار",
      land: "الأراضي",
      opportunity: "الفرص",
    },
    back: "العودة إلى Explore",
  },
};

function getHref(locale: Locale, item: SearchItem) {
  return `/${locale}/${item.type === "competition" ? "competitions" : item.type === "project" ? "projects" : item.type === "idea" ? "ideas" : item.type === "land" ? "land" : "opportunities"}/${item.slug}`;
}

export default async function SearchPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: Locale }>;
  searchParams: Promise<{ q?: string }>;
}) {
  const { locale } = await params;
  const { q = "" } = await searchParams;

  const currentLocale: Locale = ["fa", "en", "tr", "ar"].includes(locale)
    ? locale
    : "en";

  const t = text[currentLocale];
  const query = q.trim();

  const normalizedQuery = query.toLocaleLowerCase();

  const filtered = query
    ? items.filter((item) => {
        const searchable = [
          item.title[currentLocale],
          item.description[currentLocale],
          item.meta[currentLocale],
        ]
          .join(" ")
          .toLocaleLowerCase();

        return searchable.includes(normalizedQuery);
      })
    : items;

  const grouped = (
    ["competition", "project", "idea", "land", "opportunity"] as const
  )
    .map((type) => ({
      type,
      items: filtered.filter((item) => item.type === type),
    }))
    .filter((group) => group.items.length > 0);

  return (
    <main className="aw-global-search-page" dir={currentLocale === "ar" || currentLocale === "fa" ? "rtl" : "ltr"}>
      <section className="aw-global-search-hero">
        <div className="aw-global-search-hero-inner">
          <Link href={`/${currentLocale}/explore`} className="aw-global-search-back">
            ← {t.back}
          </Link>

          <div className="aw-global-search-kicker">{t.kicker}</div>

          <h1>{t.title}</h1>

          <p className="aw-global-search-description">{t.description}</p>

          <form className="aw-global-search-form" method="get">
            <input
              name="q"
              defaultValue={query}
              placeholder={t.placeholder}
              aria-label={t.placeholder}
            />
            <button type="submit">{t.search}</button>
          </form>

          {query ? (
            <div className="aw-global-search-query">
              <span>
                {t.results}: <strong>“{query}”</strong>
              </span>
              <Link href={`/${currentLocale}/search`}>{t.clear}</Link>
            </div>
          ) : null}
        </div>
      </section>

      <section className="aw-global-search-results">
        <div className="aw-global-search-results-head">
          <span>{t.kicker}</span>
          <h2>{query ? t.results : t.all}</h2>
        </div>

        {grouped.length === 0 ? (
          <div className="aw-global-search-empty">
            <div className="aw-global-search-empty-code">00</div>
            <h3>{t.empty}</h3>
          </div>
        ) : (
          <div className="aw-global-search-groups">
            {grouped.map((group) => (
              <section className="aw-global-search-group" key={group.type}>
                <div className="aw-global-search-group-head">
                  <h3>{t.types[group.type]}</h3>
                  <span>{String(group.items.length).padStart(2, "0")}</span>
                </div>

                <div className="aw-global-search-grid">
                  {group.items.map((item) => (
                    <Link
                      href={getHref(currentLocale, item)}
                      className="aw-global-search-card"
                      key={`${item.type}-${item.slug}`}
                    >
                      <div className="aw-global-search-card-type">
                        {t.types[item.type]}
                      </div>

                      <h4>{item.title[currentLocale]}</h4>

                      <p>{item.description[currentLocale]}</p>

                      <div className="aw-global-search-card-meta">
                        <span>{item.meta[currentLocale]}</span>
                        <span>↗</span>
                      </div>
                    </Link>
                  ))}
                </div>
              </section>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}

