import Link from "next/link";
import type { Locale } from "@/lib/data";

type IdeaDetailProps = {
  params: Promise<{ locale: Locale; slug: string }>;
};

type Idea = {
  slug: string;
  title: Record<Locale, string>;
  category: Record<Locale, string>;
  creator: string;
  location: Record<Locale, string>;
  status: Record<Locale, string>;
  year: string;
  description: Record<Locale, string>;
  intent: Record<Locale, string>;
  approach: Record<Locale, string>;
};

const ideas: Idea[] = [
  {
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
    year: "2026",
    description: {
      fa: "بازتعریف لبه ساحل به‌عنوان یک فضای عمومی زنده که میان شهر، طبیعت و جامعه ارتباط ایجاد می‌کند.",
      en: "Reimagining the shoreline as a living public space connecting city, nature and community.",
      tr: "Kıyıyı şehir, doğa ve toplumu bir araya getiren yaşayan bir kamusal alan olarak yeniden düşünmek.",
      ar: "إعادة تصور الساحل كمساحة عامة حية تربط بين المدينة والطبيعة والمجتمع.",
    },
    intent: {
      fa: "هدف این ایده ایجاد یک لایه عمومی پیوسته در امتداد ساحل است؛ فضایی که فقط برای عبور نباشد و بتواند به بخشی از زندگی روزمره شهر تبدیل شود.",
      en: "The idea proposes a continuous public layer along the shoreline: a space that is more than a passage and becomes part of everyday urban life.",
      tr: "Fikir, kıyı boyunca kesintisiz bir kamusal katman öneriyor; yalnızca geçiş alanı olmayan ve günlük kent yaşamının parçasına dönüşen bir mekan.",
      ar: "تقترح الفكرة طبقة عامة متصلة على امتداد الساحل، لتكون أكثر من مجرد ممر وتصبح جزءاً من الحياة اليومية للمدينة.",
    },
    approach: {
      fa: "رویکرد پروژه بر ترکیب مسیر پیاده، فضاهای مکث، پوشش گیاهی، نقاط دید و برنامه‌های عمومی کوچک استوار است. سیستم می‌تواند با شرایط مختلف ساحلی تطبیق پیدا کند.",
      en: "The approach combines pedestrian paths, pause points, vegetation, viewpoints and small public programs. The system can adapt to different coastal conditions.",
      tr: "Yaklaşım; yaya yolları, duraklama alanları, bitki örtüsü, seyir noktaları ve küçük kamusal programları bir araya getiriyor. Sistem farklı kıyı koşullarına uyarlanabilir.",
      ar: "يجمع النهج بين مسارات المشاة ونقاط التوقف والنباتات ونقاط المشاهدة والبرامج العامة الصغيرة، مع إمكانية التكيف مع ظروف ساحلية مختلفة.",
    },
  },
  {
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
    year: "2026",
    description: {
      fa: "مدلی برای فضاهای شهری کوچک و چندمنظوره که خدمات روزمره را در فاصله‌ای قابل پیاده‌روی جمع می‌کند.",
      en: "A model for compact, mixed-use urban spaces that bring everyday services within walking distance.",
      tr: "Günlük hizmetleri yürüme mesafesinde bir araya getiren kompakt ve karma kullanımlı kentsel alan modeli.",
      ar: "نموذج للمساحات الحضرية الصغيرة ومتعددة الاستخدامات التي تجمع الخدمات اليومية ضمن مسافة مشي.",
    },
    intent: {
      fa: "ایده به دنبال کاهش وابستگی به سفرهای طولانی و تقویت هویت محلی در مقیاس محله است.",
      en: "The idea aims to reduce dependency on long trips while strengthening local identity at neighborhood scale.",
      tr: "Fikir, uzun yolculuklara bağımlılığı azaltırken mahalle ölçeğinde yerel kimliği güçlendirmeyi amaçlıyor.",
      ar: "تهدف الفكرة إلى تقليل الاعتماد على الرحلات الطويلة وتعزيز الهوية المحلية على مستوى الحي.",
    },
    approach: {
      fa: "ترکیب کاربری‌های روزمره، فضای عمومی و اتصال پیاده در یک ساختار فشرده، هسته اصلی رویکرد است.",
      en: "Combining everyday uses, public space and pedestrian connectivity within a compact structure forms the core approach.",
      tr: "Günlük kullanımların, kamusal alanın ve yaya bağlantılarının kompakt bir yapı içinde birleştirilmesi temel yaklaşımı oluşturuyor.",
      ar: "يشكل دمج الاستخدامات اليومية والفضاء العام والربط بالمشاة ضمن بنية مدمجة جوهر الفكرة.",
    },
  },
  {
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
    year: "2025",
    description: {
      fa: "سیستم ماژولار برای تبدیل فضاهای شهری خالی به مکان‌های قابل استفاده برای رویداد، استراحت و تعامل.",
      en: "A modular system for transforming underused urban spaces into places for events, rest and interaction.",
      tr: "Kullanılmayan kentsel alanları etkinlik, dinlenme ve etkileşim alanlarına dönüştüren modüler sistem.",
      ar: "نظام معياري لتحويل المساحات الحضرية غير المستغلة إلى أماكن للفعاليات والاستراحة والتفاعل.",
    },
    intent: {
      fa: "هدف، ایجاد زیرساختی سبک و قابل جابه‌جایی برای فعال‌کردن فضاهایی است که در حال حاضر استفاده محدودی دارند.",
      en: "The goal is to create a lightweight and movable infrastructure for activating spaces that currently have limited use.",
      tr: "Amaç, şu anda sınırlı kullanılan alanları aktive etmek için hafif ve taşınabilir bir altyapı oluşturmaktır.",
      ar: "الهدف هو إنشاء بنية خفيفة وقابلة للنقل لتنشيط المساحات ذات الاستخدام المحدود حالياً.",
    },
    approach: {
      fa: "ماژول‌های مستقل می‌توانند در ترکیب‌های مختلف کنار هم قرار بگیرند و بر اساس رویداد یا نیاز محلی تغییر کنند.",
      en: "Independent modules can be combined in different configurations and adapted to local needs or events.",
      tr: "Bağımsız modüller farklı kombinasyonlarda bir araya getirilebilir ve yerel ihtiyaçlara veya etkinliklere göre değiştirilebilir.",
      ar: "يمكن دمج الوحدات المستقلة بتكوينات مختلفة وتكييفها وفق الاحتياجات المحلية أو الفعاليات.",
    },
  },
  {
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
    year: "2026",
    description: {
      fa: "ایجاد یک شبکه برای شناسایی، ذخیره و استفاده مجدد از مصالح قابل بازیافت در پروژه‌های معماری.",
      en: "A network for identifying, storing and reusing recoverable materials across architecture projects.",
      tr: "Mimarlık projelerinde yeniden kullanılabilir malzemeleri belirleyen, depolayan ve dolaşıma sokan bir ağ.",
      ar: "شبكة لتحديد وتخزين وإعادة استخدام المواد القابلة للاسترداد في مشاريع العمارة.",
    },
    intent: {
      fa: "ایده می‌خواهد فاصله میان مصالح باقی‌مانده یک پروژه و نیاز پروژه‌ای دیگر را کاهش دهد.",
      en: "The idea aims to reduce the gap between materials left over from one project and the needs of another.",
      tr: "Fikir, bir projeden kalan malzemeler ile başka bir projenin ihtiyaçları arasındaki boşluğu azaltmayı amaçlıyor.",
      ar: "تهدف الفكرة إلى تقليل الفجوة بين المواد المتبقية من مشروع واحتياجات مشروع آخر.",
    },
    approach: {
      fa: "ثبت دیجیتال مصالح، دسته‌بندی، ارزیابی وضعیت و ایجاد امکان کشف و مبادله، هسته این ایده را تشکیل می‌دهد.",
      en: "Digital material registration, categorization, condition assessment and discovery form the core of the idea.",
      tr: "Dijital malzeme kaydı, sınıflandırma, durum değerlendirmesi ve keşif olanakları fikrin temelini oluşturuyor.",
      ar: "يشكل التسجيل الرقمي للمواد وتصنيفها وتقييم حالتها وإمكانية اكتشافها جوهر الفكرة.",
    },
  },
];

const text = {
  fa: {
    kicker: "ARCH.WORLD / IDEA",
    back: "بازگشت به ایده‌ها",
    overview: "نمای کلی",
    intent: "هدف ایده",
    approach: "رویکرد",
    creator: "ایده‌پرداز",
    category: "دسته‌بندی",
    location: "موقعیت",
    status: "وضعیت",
    year: "سال",
    connect: "این ایده را دنبال کنید",
    future: "همکاری و توسعه ایده در نسخه‌های آینده فعال خواهد شد.",
    related: "ایده‌های مرتبط",
    notFound: "ایده موردنظر پیدا نشد.",
  },
  en: {
    kicker: "ARCH.WORLD / IDEA",
    back: "Back to ideas",
    overview: "Overview",
    intent: "Idea intent",
    approach: "Approach",
    creator: "Creator",
    category: "Category",
    location: "Location",
    status: "Status",
    year: "Year",
    connect: "Follow this idea",
    future: "Idea collaboration and development will be enabled in future versions.",
    related: "Related ideas",
    notFound: "The requested idea was not found.",
  },
  tr: {
    kicker: "ARCH.WORLD / IDEA",
    back: "Fikirlere dön",
    overview: "Genel Bakış",
    intent: "Fikrin amacı",
    approach: "Yaklaşım",
    creator: "Üretici",
    category: "Kategori",
    location: "Konum",
    status: "Durum",
    year: "Yıl",
    connect: "Bu fikri takip et",
    future: "Fikir iş birliği ve geliştirme özellikleri gelecek sürümlerde açılacaktır.",
    related: "İlgili fikirler",
    notFound: "İstenen fikir bulunamadı.",
  },
  ar: {
    kicker: "ARCH.WORLD / IDEA",
    back: "العودة إلى الأفكار",
    overview: "نظرة عامة",
    intent: "هدف الفكرة",
    approach: "النهج",
    creator: "صاحب الفكرة",
    category: "الفئة",
    location: "الموقع",
    status: "الحالة",
    year: "السنة",
    connect: "تابع هذه الفكرة",
    future: "سيتم تفعيل التعاون وتطوير الأفكار في الإصدارات القادمة.",
    related: "أفكار ذات صلة",
    notFound: "لم يتم العثور على الفكرة المطلوبة.",
  },
} as const;

export default async function IdeaDetailPage({ params }: IdeaDetailProps) {
  const { locale, slug } = await params;
  const t = text[locale] ?? text.en;
  const direction = locale === "fa" || locale === "ar" ? "rtl" : "ltr";

  const idea = ideas.find((item) => item.slug === slug);

  if (!idea) {
    return (
      <main className="aw-idea-detail" dir={direction} lang={locale}>
        <section className="aw-idea-detail-empty">
          <div className="aw-idea-detail-kicker">{t.kicker}</div>
          <h1>{t.notFound}</h1>
          <Link href={`/${locale}/ideas`}>{t.back}</Link>
        </section>
      </main>
    );
  }

  const relatedIdeas = ideas.filter((item) => item.slug !== idea.slug).slice(0, 2);

  return (
    <main className="aw-idea-detail" dir={direction} lang={locale}>
      <section className="aw-idea-detail-hero">
        <div className="aw-idea-detail-inner">
          <Link href={`/${locale}/ideas`} className="aw-idea-back">
            ← {t.back}
          </Link>

          <div className="aw-idea-detail-kicker">{t.kicker}</div>

          <div className="aw-idea-detail-heading">
            <div>
              <div className="aw-idea-detail-category">
                {idea.category[locale]}
              </div>
              <h1>{idea.title[locale]}</h1>
              <p>{idea.description[locale]}</p>
            </div>

            <div className="aw-idea-detail-number">IDEA / 00{ideas.indexOf(idea) + 1}</div>
          </div>
        </div>
      </section>

      <section className="aw-idea-detail-main">
        <div className="aw-idea-detail-visual">
          <span>ARCH.WORLD</span>
          <div className="aw-detail-symbol">
            <i />
            <i />
            <i />
          </div>
        </div>

        <div className="aw-idea-detail-grid">
          <article className="aw-idea-detail-copy">
            <div className="aw-detail-section">
              <span className="aw-detail-label">01</span>
              <div>
                <h2>{t.overview}</h2>
                <p>{idea.description[locale]}</p>
              </div>
            </div>

            <div className="aw-detail-section">
              <span className="aw-detail-label">02</span>
              <div>
                <h2>{t.intent}</h2>
                <p>{idea.intent[locale]}</p>
              </div>
            </div>

            <div className="aw-detail-section">
              <span className="aw-detail-label">03</span>
              <div>
                <h2>{t.approach}</h2>
                <p>{idea.approach[locale]}</p>
              </div>
            </div>
          </article>

          <aside className="aw-idea-detail-aside">
            <div className="aw-detail-facts">
              <div>
                <span>{t.creator}</span>
                <strong>{idea.creator}</strong>
              </div>
              <div>
                <span>{t.category}</span>
                <strong>{idea.category[locale]}</strong>
              </div>
              <div>
                <span>{t.location}</span>
                <strong>{idea.location[locale]}</strong>
              </div>
              <div>
                <span>{t.status}</span>
                <strong>{idea.status[locale]}</strong>
              </div>
              <div>
                <span>{t.year}</span>
                <strong>{idea.year}</strong>
              </div>
            </div>

            <div className="aw-idea-connect">
              <strong>{t.connect}</strong>
              <p>{t.future}</p>
              <button type="button">{t.connect} →</button>
            </div>
          </aside>
        </div>
      </section>

      <section className="aw-related-ideas">
        <div className="aw-related-head">
          <span>{t.related}</span>
          <span>02</span>
        </div>

        <div className="aw-related-grid">
          {relatedIdeas.map((related) => (
            <Link
              key={related.slug}
              href={`/${locale}/ideas/${related.slug}`}
              className="aw-related-card"
            >
              <span>{related.category[locale]}</span>
              <h3>{related.title[locale]}</h3>
              <small>{related.creator}</small>
              <b>→</b>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
