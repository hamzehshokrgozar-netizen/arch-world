import Link from "next/link";
import type { Locale } from "@/lib/data";

type IdeasProps = {
  params: Promise<{ locale: Locale }>;
};

type Idea = {
  id: string;
  slug: string;
  title: Record<Locale, string>;
  category: Record<Locale, string>;
  creator: string;
  location: Record<Locale, string>;
  status: Record<Locale, string>;
  description: Record<Locale, string>;
  year: string;
};

const ideas: Idea[] = [
  {
    id: "01",
    slug: "living-shore",
    title: {
      fa: "ساحل زنده",
      en: "Living Shore",
      tr: "Yaşayan Kıyı",
      ar: "الساحل الحي",
    },
    category: {
      fa: "منظر و شهر",
      en: "Landscape & City",
      tr: "Peyzaj ve Şehir",
      ar: "المناظر والمدينة",
    },
    creator: "Nima Rahimi",
    location: {
      fa: "ایران",
      en: "Iran",
      tr: "İran",
      ar: "إيران",
    },
    status: {
      fa: "ایده مفهومی",
      en: "Concept",
      tr: "Konsept",
      ar: "مفهوم",
    },
    description: {
      fa: "بازتعریف لبه ساحل به‌عنوان یک فضای عمومی زنده که میان شهر، طبیعت و جامعه ارتباط ایجاد می‌کند.",
      en: "Reimagining the shoreline as a living public space connecting city, nature and community.",
      tr: "Kıyıyı şehir, doğa ve toplumu bir araya getiren yaşayan bir kamusal alan olarak yeniden düşünmek.",
      ar: "إعادة تصور الساحل كمساحة عامة حية تربط بين المدينة والطبيعة والمجتمع.",
    },
    year: "2026",
  },
  {
    id: "02",
    slug: "micro-city",
    title: {
      fa: "میکرو سیتی",
      en: "Micro City",
      tr: "Mikro Şehir",
      ar: "المدينة المصغرة",
    },
    category: {
      fa: "شهرسازی",
      en: "Urbanism",
      tr: "Şehircilik",
      ar: "التخطيط الحضري",
    },
    creator: "Sara Mohammadi",
    location: {
      fa: "ترکیه",
      en: "Türkiye",
      tr: "Türkiye",
      ar: "تركيا",
    },
    status: {
      fa: "در حال توسعه",
      en: "In development",
      tr: "Geliştirme aşamasında",
      ar: "قيد التطوير",
    },
    description: {
      fa: "مدلی برای فضاهای شهری کوچک و چندمنظوره که خدمات روزمره را در فاصله‌ای قابل پیاده‌روی جمع می‌کند.",
      en: "A model for compact, mixed-use urban spaces that bring everyday services within walking distance.",
      tr: "Günlük hizmetleri yürüme mesafesinde bir araya getiren kompakt ve karma kullanımlı kentsel alan modeli.",
      ar: "نموذج للمساحات الحضرية الصغيرة ومتعددة الاستخدامات التي تجمع الخدمات اليومية ضمن مسافة مشي.",
    },
    year: "2026",
  },
  {
    id: "03",
    slug: "adaptive-public-space",
    title: {
      fa: "فضای عمومی تطبیق‌پذیر",
      en: "Adaptive Public Space",
      tr: "Uyarlanabilir Kamusal Alan",
      ar: "الفضاء العام المتكيف",
    },
    category: {
      fa: "فضای عمومی",
      en: "Public Space",
      tr: "Kamusal Alan",
      ar: "الفضاء العام",
    },
    creator: "Arman Karimi",
    location: {
      fa: "امارات",
      en: "UAE",
      tr: "BAE",
      ar: "الإمارات",
    },
    status: {
      fa: "نمونه اولیه",
      en: "Prototype",
      tr: "Prototip",
      ar: "نموذج أولي",
    },
    description: {
      fa: "سیستم ماژولار برای تبدیل فضاهای شهری خالی به مکان‌های قابل استفاده برای رویداد، استراحت و تعامل.",
      en: "A modular system for transforming underused urban spaces into places for events, rest and interaction.",
      tr: "Kullanılmayan kentsel alanları etkinlik, dinlenme ve etkileşim alanlarına dönüştüren modüler sistem.",
      ar: "نظام معياري لتحويل المساحات الحضرية غير المستغلة إلى أماكن للفعاليات والاستراحة والتفاعل.",
    },
    year: "2025",
  },
  {
    id: "04",
    slug: "zero-waste-material-library",
    title: {
      fa: "کتابخانه مصالح بدون پسماند",
      en: "Zero-Waste Material Library",
      tr: "Sıfır Atık Malzeme Kütüphanesi",
      ar: "مكتبة المواد عديمة الهدر",
    },
    category: {
      fa: "مصالح و ساخت",
      en: "Material & Making",
      tr: "Malzeme ve Yapım",
      ar: "المواد والبناء",
    },
    creator: "Mina Azadi",
    location: {
      fa: "ایران",
      en: "Iran",
      tr: "İran",
      ar: "إيران",
    },
    status: {
      fa: "ایده اولیه",
      en: "Early idea",
      tr: "İlk fikir",
      ar: "فكرة أولية",
    },
    description: {
      fa: "ایجاد یک شبکه برای شناسایی، ذخیره و استفاده مجدد از مصالح قابل بازیافت در پروژه‌های معماری.",
      en: "A network for identifying, storing and reusing recoverable materials across architecture projects.",
      tr: "Mimarlık projelerinde yeniden kullanılabilir malzemeleri belirleyen, depolayan ve dolaşıma sokan bir ağ.",
      ar: "شبكة لتحديد وتخزين وإعادة استخدام المواد القابلة للاسترداد في مشاريع العمارة.",
    },
    year: "2026",
  },
];

const text = {
  fa: {
    kicker: "ARCH.WORLD / IDEAS",
    title: "ایده‌ها",
    description:
      "ایده‌هایی را کشف کنید که می‌توانند به پروژه، همکاری، محصول یا فرصت جدید تبدیل شوند.",
    all: "همه ایده‌ها",
    architecture: "معماری",
    urban: "شهرسازی",
    public: "فضای عمومی",
    material: "مصالح و ساخت",
    creator: "ایده‌پرداز",
    view: "مشاهده ایده",
  },
  en: {
    kicker: "ARCH.WORLD / IDEAS",
    title: "Ideas",
    description:
      "Discover ideas that can become projects, collaborations, products or new opportunities.",
    all: "All ideas",
    architecture: "Architecture",
    urban: "Urbanism",
    public: "Public Space",
    material: "Material & Making",
    creator: "Creator",
    view: "View idea",
  },
  tr: {
    kicker: "ARCH.WORLD / IDEAS",
    title: "Fikirler",
    description:
      "Projeye, iş birliğine, ürüne veya yeni fırsatlara dönüşebilecek fikirleri keşfedin.",
    all: "Tüm fikirler",
    architecture: "Mimarlık",
    urban: "Şehircilik",
    public: "Kamusal Alan",
    material: "Malzeme ve Yapım",
    creator: "Üretici",
    view: "Fikri görüntüle",
  },
  ar: {
    kicker: "ARCH.WORLD / IDEAS",
    title: "الأفكار",
    description:
      "اكتشف الأفكار التي يمكن أن تتحول إلى مشاريع أو تعاونات أو منتجات أو فرص جديدة.",
    all: "جميع الأفكار",
    architecture: "العمارة",
    urban: "التخطيط الحضري",
    public: "الفضاء العام",
    material: "المواد والبناء",
    creator: "صاحب الفكرة",
    view: "عرض الفكرة",
  },
} as const;

export default async function IdeasPage({ params }: IdeasProps) {
  const { locale } = await params;
  const t = text[locale] ?? text.en;
  const direction = locale === "fa" || locale === "ar" ? "rtl" : "ltr";

  return (
    <main className="aw-ideas" dir={direction} lang={locale}>
      <section className="aw-ideas-hero">
        <div className="aw-ideas-hero-inner">
          <div className="aw-ideas-kicker">{t.kicker}</div>

          <div className="aw-ideas-hero-grid">
            <div>
              <h1>{t.title}</h1>
              <p>{t.description}</p>
            </div>

            <div className="aw-ideas-index" aria-hidden="true">
              03 / 05
            </div>
          </div>
        </div>
      </section>

      <section className="aw-ideas-content">
        <div className="aw-ideas-filter">
          <span className="active">{t.all}</span>
          <span>{t.architecture}</span>
          <span>{t.urban}</span>
          <span>{t.public}</span>
          <span>{t.material}</span>
        </div>

        <div className="aw-ideas-grid">
          {ideas.map((idea) => (
            <Link
              key={idea.id}
              href={`/${locale}/ideas/${idea.slug}`}
              className="aw-idea-card"
            >
              <div className="aw-idea-visual">
                <span>{idea.id}</span>
                <div className="aw-idea-symbol">
                  <i />
                  <i />
                  <i />
                </div>
              </div>

              <div className="aw-idea-body">
                <div className="aw-idea-meta">
                  <span>{idea.category[locale]}</span>
                  <span>{idea.status[locale]}</span>
                </div>

                <h2>{idea.title[locale]}</h2>
                <p>{idea.description[locale]}</p>

                <div className="aw-idea-footer">
                  <span>
                    {t.creator}: {idea.creator}
                  </span>
                  <span>{idea.year}</span>
                </div>

                <div className="aw-idea-link">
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
