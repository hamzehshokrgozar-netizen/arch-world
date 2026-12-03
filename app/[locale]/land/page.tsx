import Link from "next/link";
import type { Locale } from "@/lib/data";

type LandPageProps = {
  params: Promise<{ locale: Locale }>;
};

type LandItem = {
  id: string;
  slug: string;
  title: Record<Locale, string>;
  type: Record<Locale, string>;
  location: Record<Locale, string>;
  area: string;
  status: Record<Locale, string>;
  potential: Record<Locale, string>;
  description: Record<Locale, string>;
};

const lands: LandItem[] = [
  {
    id: "01",
    slug: "gilan-coastal-site",
    title: {
      fa: "سایت ساحلی گیلان",
      en: "Gilan Coastal Site",
      tr: "Gilan Kıyı Alanı",
      ar: "الموقع الساحلي في جيلان",
    },
    type: {
      fa: "زمین ساحلی",
      en: "Coastal Land",
      tr: "Kıyı Arazisi",
      ar: "أرض ساحلية",
    },
    location: {
      fa: "گیلان، ایران",
      en: "Gilan, Iran",
      tr: "Gilan, İran",
      ar: "جيلان، إيران",
    },
    area: "4,800 m²",
    status: {
      fa: "در بررسی",
      en: "Under review",
      tr: "İnceleniyor",
      ar: "قيد المراجعة",
    },
    potential: {
      fa: "توسعه کم‌تراکم",
      en: "Low-density development",
      tr: "Düşük yoğunluklu gelişim",
      ar: "تطوير منخفض الكثافة",
    },
    description: {
      fa: "سایت نمونه برای بررسی هم‌زمان ویژگی‌های مکانی، محیطی، دسترسی و پتانسیل توسعه.",
      en: "A sample site for evaluating location, environmental conditions, access and development potential together.",
      tr: "Konum, çevre koşulları, erişim ve gelişme potansiyelini birlikte değerlendirmek için örnek alan.",
      ar: "موقع نموذجي لتقييم الموقع والظروف البيئية والوصول وإمكانات التطوير بشكل متكامل.",
    },
  },
  {
    id: "02",
    slug: "urban-edge-tehran",
    title: {
      fa: "لبه شهری تهران",
      en: "Tehran Urban Edge",
      tr: "Tahran Kentsel Kenarı",
      ar: "الحافة الحضرية في طهران",
    },
    type: {
      fa: "زمین شهری",
      en: "Urban Land",
      tr: "Kentsel Arazi",
      ar: "أرض حضرية",
    },
    location: {
      fa: "تهران، ایران",
      en: "Tehran, Iran",
      tr: "Tahran, İran",
      ar: "طهران، إيران",
    },
    area: "2,150 m²",
    status: {
      fa: "ارزیابی اولیه",
      en: "Initial assessment",
      tr: "İlk değerlendirme",
      ar: "التقييم الأولي",
    },
    potential: {
      fa: "توسعه شهری",
      en: "Urban development",
      tr: "Kentsel gelişim",
      ar: "تطوير حضري",
    },
    description: {
      fa: "قطعه‌ای شهری برای مطالعه ارتباط میان دسترسی، بافت اطراف و ظرفیت احتمالی ساخت.",
      en: "An urban parcel for studying access, surrounding context and potential development capacity.",
      tr: "Erişim, çevre doku ve olası yapılaşma kapasitesini incelemek için kentsel parsel.",
      ar: "قطعة حضرية لدراسة الوصول والسياق المحيط والقدرة المحتملة على التطوير.",
    },
  },
  {
    id: "03",
    slug: "rural-development-site",
    title: {
      fa: "سایت توسعه روستایی",
      en: "Rural Development Site",
      tr: "Kırsal Gelişim Alanı",
      ar: "موقع التنمية الريفية",
    },
    type: {
      fa: "زمین روستایی",
      en: "Rural Land",
      tr: "Kırsal Arazi",
      ar: "أرض ريفية",
    },
    location: {
      fa: "مازندران، ایران",
      en: "Mazandaran, Iran",
      tr: "Mazandaran, İran",
      ar: "مازندران، إيران",
    },
    area: "8,600 m²",
    status: {
      fa: "مطالعه امکان‌سنجی",
      en: "Feasibility study",
      tr: "Fizibilite çalışması",
      ar: "دراسة جدوى",
    },
    potential: {
      fa: "توسعه گردشگری",
      en: "Tourism development",
      tr: "Turizm gelişimi",
      ar: "تطوير سياحي",
    },
    description: {
      fa: "سایت نمونه برای بررسی ظرفیت‌های طبیعی، دسترسی، چشم‌انداز و محدودیت‌های توسعه.",
      en: "A sample site for studying natural assets, access, landscape and development constraints.",
      tr: "Doğal değerler, erişim, peyzaj ve gelişim kısıtlarını incelemek için örnek alan.",
      ar: "موقع نموذجي لدراسة الموارد الطبيعية والوصول والمناظر الطبيعية وقيود التطوير.",
    },
  },
  {
    id: "04",
    slug: "mixed-use-development-site",
    title: {
      fa: "سایت توسعه چندمنظوره",
      en: "Mixed-Use Development Site",
      tr: "Karma Kullanımlı Gelişim Alanı",
      ar: "موقع تطوير متعدد الاستخدامات",
    },
    type: {
      fa: "زمین توسعه",
      en: "Development Land",
      tr: "Geliştirme Arazisi",
      ar: "أرض تطوير",
    },
    location: {
      fa: "دبی، امارات",
      en: "Dubai, UAE",
      tr: "Dubai, BAE",
      ar: "دبي، الإمارات",
    },
    area: "12,400 m²",
    status: {
      fa: "تحلیل پتانسیل",
      en: "Potential analysis",
      tr: "Potansiyel analizi",
      ar: "تحليل الإمكانات",
    },
    potential: {
      fa: "توسعه چندمنظوره",
      en: "Mixed-use development",
      tr: "Karma kullanımlı gelişim",
      ar: "تطوير متعدد الاستخدامات",
    },
    description: {
      fa: "سایت نمونه برای تحلیل هم‌زمان ظرفیت شهری، برنامه‌ریزی، بازار و توسعه معماری.",
      en: "A sample site for analyzing urban capacity, planning, market conditions and architectural development together.",
      tr: "Kentsel kapasite, planlama, piyasa koşulları ve mimari gelişimi birlikte analiz etmek için örnek alan.",
      ar: "موقع نموذجي لتحليل القدرة الحضرية والتخطيط والسوق والتطوير المعماري بشكل متكامل.",
    },
  },
];

const text = {
  fa: {
    kicker: "ARCH.WORLD / LAND",
    title: "زمین",
    description:
      "سایت‌ها و زمین‌هایی را ببینید که می‌توانند از منظر موقعیت، ریسک، کاربری و پتانسیل توسعه بررسی شوند.",
    all: "همه سایت‌ها",
    type: "نوع",
    location: "موقعیت",
    area: "مساحت",
    potential: "پتانسیل",
    view: "مشاهده سایت",
  },
  en: {
    kicker: "ARCH.WORLD / LAND",
    title: "Land",
    description:
      "Explore sites that can be evaluated through location, risk, land use and development potential.",
    all: "All sites",
    type: "Type",
    location: "Location",
    area: "Area",
    potential: "Potential",
    view: "View site",
  },
  tr: {
    kicker: "ARCH.WORLD / LAND",
    title: "Arazi",
    description:
      "Konum, risk, kullanım ve gelişim potansiyeli üzerinden değerlendirilebilecek alanları keşfedin.",
    all: "Tüm alanlar",
    type: "Tür",
    location: "Konum",
    area: "Alan",
    potential: "Potansiyel",
    view: "Alanı görüntüle",
  },
  ar: {
    kicker: "ARCH.WORLD / LAND",
    title: "الأراضي",
    description:
      "استكشف المواقع التي يمكن تقييمها من حيث الموقع والمخاطر والاستخدام وإمكانات التطوير.",
    all: "جميع المواقع",
    type: "النوع",
    location: "الموقع",
    area: "المساحة",
    potential: "الإمكانات",
    view: "عرض الموقع",
  },
} as const;

export default async function LandPage({ params }: LandPageProps) {
  const { locale } = await params;
  const t = text[locale] ?? text.en;
  const direction = locale === "fa" || locale === "ar" ? "rtl" : "ltr";

  return (
    <main className="aw-land" dir={direction} lang={locale}>
      <section className="aw-land-hero">
        <div className="aw-land-hero-inner">
          <div className="aw-land-kicker">{t.kicker}</div>

          <div className="aw-land-hero-grid">
            <div>
              <h1>{t.title}</h1>
              <p>{t.description}</p>
            </div>

            <div className="aw-land-index" aria-hidden="true">
              04 / 05
            </div>
          </div>
        </div>
      </section>

      <section className="aw-land-content">
        <div className="aw-land-filter">
          <span className="active">{t.all}</span>
        </div>

        <div className="aw-land-grid">
          {lands.map((land) => (
            <Link
              key={land.id}
              href={`/${locale}/land/${land.slug}`}
              className="aw-land-card"
            >
              <div className="aw-land-map">
                <span>{land.id}</span>

                <div className="aw-land-grid-lines">
                  <i />
                  <i />
                  <i />
                  <i />
                </div>

                <div className="aw-land-point" />
              </div>

              <div className="aw-land-body">
                <div className="aw-land-meta">
                  <span>{land.type[locale]}</span>
                  <span>{land.status[locale]}</span>
                </div>

                <h2>{land.title[locale]}</h2>
                <p>{land.description[locale]}</p>

                <div className="aw-land-facts">
                  <div>
                    <span>{t.location}</span>
                    <strong>{land.location[locale]}</strong>
                  </div>

                  <div>
                    <span>{t.area}</span>
                    <strong>{land.area}</strong>
                  </div>

                  <div>
                    <span>{t.potential}</span>
                    <strong>{land.potential[locale]}</strong>
                  </div>
                </div>

                <div className="aw-land-link">
                  {t.view} <span>→</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
