import Link from "next/link";
import type { Locale } from "@/lib/data";

type ProjectDetailProps = {
  params: Promise<{
    locale: Locale;
    slug: string;
  }>;
};

type Project = {
  slug: string;
  title: Record<Locale, string>;
  type: Record<Locale, string>;
  location: Record<Locale, string>;
  status: Record<Locale, string>;
  description: Record<Locale, string>;
  year: string;
  intent: Record<Locale, string>;
  details: Record<Locale, string>;
};

const projects: Project[] = [
  {
    slug: "coastal-cultural-center",
    title: {
      fa: "مرکز فرهنگی ساحلی",
      en: "Coastal Cultural Center",
      tr: "Kıyı Kültür Merkezi",
      ar: "المركز الثقافي الساحلي",
    },
    type: {
      fa: "معماری",
      en: "Architecture",
      tr: "Mimarlık",
      ar: "العمارة",
    },
    location: {
      fa: "گیلان، ایران",
      en: "Gilan, Iran",
      tr: "Gilan, İran",
      ar: "جيلان، إيران",
    },
    status: {
      fa: "در حال توسعه",
      en: "In development",
      tr: "Geliştirme aşamasında",
      ar: "قيد التطوير",
    },
    description: {
      fa: "یک مرکز فرهنگی عمومی با تمرکز بر هویت ساحلی، فضای عمومی و ارتباط با منظر.",
      en: "A public cultural center focused on coastal identity, public space and landscape connection.",
      tr: "Kıyı kimliği, kamusal alan ve peyzaj ilişkisine odaklanan bir kültür merkezi.",
      ar: "مركز ثقافي عام يركز على الهوية الساحلية والفضاء العام والارتباط بالمناظر الطبيعية.",
    },
    year: "2026",
    intent: {
      fa: "هدف پروژه ایجاد یک فضای عمومی باز و انعطاف‌پذیر است که معماری را با منظر ساحلی و زندگی روزمره جامعه پیوند دهد.",
      en: "The project aims to create an open and adaptable public space connecting architecture, coastal landscape and everyday community life.",
      tr: "Projenin amacı mimariyi, kıyı peyzajını ve günlük toplumsal yaşamı birleştiren açık ve uyarlanabilir bir kamusal alan oluşturmaktır.",
      ar: "يهدف المشروع إلى إنشاء مساحة عامة مفتوحة ومرنة تربط العمارة بالمشهد الساحلي والحياة اليومية للمجتمع.",
    },
    details: {
      fa: "رویکرد پروژه بر خوانایی مسیرهای حرکتی، کیفیت فضای عمومی، ارتباط با طبیعت و امکان استفاده چندمنظوره متمرکز است.",
      en: "The project focuses on clear circulation, public-space quality, connection to nature and flexible multi-purpose use.",
      tr: "Proje; okunabilir dolaşım, kamusal alan kalitesi, doğayla ilişki ve çok amaçlı esnek kullanıma odaklanmaktadır.",
      ar: "يركز المشروع على وضوح الحركة وجودة الفضاء العام والارتباط بالطبيعة وإمكانية الاستخدام متعدد الوظائف.",
    },
  },
  {
    slug: "urban-mobility-hub",
    title: {
      fa: "هاب جابه‌جایی شهری",
      en: "Urban Mobility Hub",
      tr: "Kentsel Mobilite Merkezi",
      ar: "مركز التنقل الحضري",
    },
    type: {
      fa: "شهرسازی",
      en: "Urban Design",
      tr: "Kentsel Tasarım",
      ar: "التصميم الحضري",
    },
    location: {
      fa: "استانبول، ترکیه",
      en: "Istanbul, Türkiye",
      tr: "İstanbul, Türkiye",
      ar: "إسطنبول، تركيا",
    },
    status: {
      fa: "مفهوم",
      en: "Concept",
      tr: "Konsept",
      ar: "مفهومي",
    },
    description: {
      fa: "بازتعریف یک گره حمل‌ونقل شهری با تمرکز بر پیاده‌محوری و اتصال شبکه‌های حرکتی.",
      en: "Reimagining an urban transport node around walkability and connected mobility networks.",
      tr: "Yaya odaklı ve bağlantılı ulaşım ağlarına dayanan yeni bir kentsel ulaşım düğümü.",
      ar: "إعادة تصور عقدة نقل حضرية تركز على المشاة وترابط شبكات الحركة.",
    },
    year: "2026",
    intent: {
      fa: "هدف پروژه ایجاد یک گره شهری خوانا و قابل‌دسترس است که شیوه‌های مختلف جابه‌جایی را به یکدیگر متصل کند.",
      en: "The project aims to create a legible and accessible urban node connecting multiple modes of movement.",
      tr: "Projenin amacı farklı ulaşım biçimlerini birbirine bağlayan okunabilir ve erişilebilir bir kentsel düğüm oluşturmaktır.",
      ar: "يهدف المشروع إلى إنشاء عقدة حضرية واضحة وسهلة الوصول تربط بين أنماط الحركة المختلفة.",
    },
    details: {
      fa: "شبکه پیاده، حمل‌ونقل عمومی، دوچرخه و فضاهای مکث به‌عنوان اجزای اصلی طرح در نظر گرفته شده‌اند.",
      en: "Walking, public transport, cycling and pause spaces form the main components of the proposal.",
      tr: "Yaya, toplu taşıma, bisiklet ve dinlenme alanları önerinin temel bileşenlerini oluşturur.",
      ar: "تشكل المشاة والنقل العام والدراجات ومساحات التوقف المكونات الرئيسية للمقترح.",
    },
  },
  {
    slug: "adaptive-housing",
    title: {
      fa: "مسکن تطبیق‌پذیر",
      en: "Adaptive Housing",
      tr: "Uyarlanabilir Konut",
      ar: "السكن المتكيف",
    },
    type: {
      fa: "مسکن",
      en: "Housing",
      tr: "Konut",
      ar: "الإسكان",
    },
    location: {
      fa: "تهران، ایران",
      en: "Tehran, Iran",
      tr: "Tahran, İran",
      ar: "طهران، إيران",
    },
    status: {
      fa: "نمونه اولیه",
      en: "Prototype",
      tr: "Prototip",
      ar: "نموذج أولي",
    },
    description: {
      fa: "سیستم مسکونی انعطاف‌پذیر برای تغییر نیازهای خانوار و شرایط زندگی شهری.",
      en: "A flexible housing system designed around changing household needs and urban conditions.",
      tr: "Değişen hane ihtiyaçlarına ve kentsel koşullara uyum sağlayan esnek konut sistemi.",
      ar: "نظام سكني مرن مصمم للتكيف مع احتياجات الأسر والظروف الحضرية المتغيرة.",
    },
    year: "2025",
    intent: {
      fa: "این پروژه به دنبال ایجاد واحدهای مسکونی قابل تغییر است تا فضا بتواند با مراحل مختلف زندگی سازگار شود.",
      en: "The project explores adaptable housing units that can respond to different stages of life.",
      tr: "Proje, farklı yaşam evrelerine uyum sağlayabilen değişken konut birimlerini araştırmaktadır.",
      ar: "يستكشف المشروع وحدات سكنية قابلة للتكيف مع مراحل الحياة المختلفة.",
    },
    details: {
      fa: "مدولار بودن، انعطاف‌پذیری پلان و امکان تغییر ترکیب فضاها از اصول اصلی طراحی هستند.",
      en: "Modularity, plan flexibility and the ability to change spatial configurations are key design principles.",
      tr: "Modülerlik, plan esnekliği ve mekânsal düzenlemelerin değiştirilebilmesi temel tasarım ilkeleridir.",
      ar: "تعد الوحدات المرنة وإمكانية تغيير المخطط وتركيب المساحات من مبادئ التصميم الأساسية.",
    },
  },
  {
    slug: "green-district",
    title: {
      fa: "منطقه سبز",
      en: "Green District",
      tr: "Yeşil Bölge",
      ar: "الحي الأخضر",
    },
    type: {
      fa: "توسعه شهری",
      en: "Urban Development",
      tr: "Kentsel Gelişim",
      ar: "التنمية الحضرية",
    },
    location: {
      fa: "دبی، امارات",
      en: "Dubai, UAE",
      tr: "Dubai, BAE",
      ar: "دبي، الإمارات",
    },
    status: {
      fa: "برنامه‌ریزی",
      en: "Planning",
      tr: "Planlama",
      ar: "التخطيط",
    },
    description: {
      fa: "طرح توسعه یک محله کم‌کربن با شبکه پیاده، فضای سبز و کاربری‌های ترکیبی.",
      en: "A low-carbon district framework combining walkability, green infrastructure and mixed use.",
      tr: "Yaya erişimi, yeşil altyapı ve karma kullanımı birleştiren düşük karbonlu bölge planı.",
      ar: "إطار حي منخفض الكربون يجمع بين المشاة والبنية الخضراء والاستخدامات المختلطة.",
    },
    year: "2026",
    intent: {
      fa: "هدف پروژه ایجاد یک مدل توسعه شهری کم‌کربن و انسان‌محور با اولویت فضای عمومی و زیرساخت سبز است.",
      en: "The project develops a low-carbon, people-first urban model prioritizing public space and green infrastructure.",
      tr: "Proje, kamusal alanı ve yeşil altyapıyı önceliklendiren düşük karbonlu, insan odaklı bir kentsel model geliştirir.",
      ar: "يطور المشروع نموذجًا حضريًا منخفض الكربون يضع الإنسان في المقدمة ويعطي الأولوية للفضاء العام والبنية الخضراء.",
    },
    details: {
      fa: "اختلاط کاربری‌ها، کاهش وابستگی به خودرو و ایجاد شبکه پیوسته فضای سبز از محورهای اصلی طرح هستند.",
      en: "Mixed use, reduced car dependency and a continuous green network are central to the proposal.",
      tr: "Karma kullanım, otomobil bağımlılığının azaltılması ve sürekli bir yeşil ağ önerinin temel unsurlarıdır.",
      ar: "يعد الاستخدام المختلط وتقليل الاعتماد على السيارات وإنشاء شبكة خضراء متصلة من العناصر الرئيسية للمقترح.",
    },
  },
];

const text = {
  fa: {
    kicker: "ARCH.WORLD / PROJECT",
    back: "بازگشت به پروژه‌ها",
    overview: "نمای کلی",
    intent: "هدف طراحی",
    details: "رویکرد پروژه",
    location: "موقعیت",
    status: "وضعیت",
    year: "سال",
    type: "نوع",
    related: "اطلاعات پروژه",
    notFound: "پروژه پیدا نشد.",
  },
  en: {
    kicker: "ARCH.WORLD / PROJECT",
    back: "Back to projects",
    overview: "Overview",
    intent: "Design intent",
    details: "Project approach",
    location: "Location",
    status: "Status",
    year: "Year",
    type: "Type",
    related: "Project information",
    notFound: "Project not found.",
  },
  tr: {
    kicker: "ARCH.WORLD / PROJECT",
    back: "Projelere dön",
    overview: "Genel bakış",
    intent: "Tasarım amacı",
    details: "Proje yaklaşımı",
    location: "Konum",
    status: "Durum",
    year: "Yıl",
    type: "Tür",
    related: "Proje bilgileri",
    notFound: "Proje bulunamadı.",
  },
  ar: {
    kicker: "ARCH.WORLD / PROJECT",
    back: "العودة إلى المشاريع",
    overview: "نظرة عامة",
    intent: "هدف التصميم",
    details: "نهج المشروع",
    location: "الموقع",
    status: "الحالة",
    year: "السنة",
    type: "النوع",
    related: "معلومات المشروع",
    notFound: "لم يتم العثور على المشروع.",
  },
} as const;

export default async function ProjectDetailPage({
  params,
}: ProjectDetailProps) {
  const { locale, slug } = await params;
  const t = text[locale] ?? text.en;
  const direction = locale === "fa" || locale === "ar" ? "rtl" : "ltr";

  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    return (
      <main className="aw-project-detail" dir={direction} lang={locale}>
        <section className="aw-project-detail-empty">
          <span>{t.kicker}</span>
          <h1>{t.notFound}</h1>
          <Link href={`/${locale}/projects`}>{t.back}</Link>
        </section>
      </main>
    );
  }

  return (
    <main className="aw-project-detail" dir={direction} lang={locale}>
      <section className="aw-project-detail-hero">
        <div className="aw-project-detail-inner">
          <Link
            href={`/${locale}/projects`}
            className="aw-project-detail-back"
          >
            ← {t.back}
          </Link>

          <div className="aw-project-detail-kicker">{t.kicker}</div>

          <div className="aw-project-detail-title-row">
            <div>
              <div className="aw-project-detail-type">
                {project.type[locale]}
              </div>

              <h1>{project.title[locale]}</h1>

              <p>{project.description[locale]}</p>
            </div>

            <div className="aw-project-detail-number">PROJECT / {project.slug}</div>
          </div>
        </div>
      </section>

      <section className="aw-project-detail-main">
        <div className="aw-project-detail-visual">
          <span>{project.slug}</span>
          <strong>AW</strong>
        </div>

        <div className="aw-project-detail-content">
          <div className="aw-project-detail-section">
            <span className="aw-project-detail-label">01</span>
            <div>
              <h2>{t.overview}</h2>
              <p>{project.description[locale]}</p>
            </div>
          </div>

          <div className="aw-project-detail-section">
            <span className="aw-project-detail-label">02</span>
            <div>
              <h2>{t.intent}</h2>
              <p>{project.intent[locale]}</p>
            </div>
          </div>

          <div className="aw-project-detail-section">
            <span className="aw-project-detail-label">03</span>
            <div>
              <h2>{t.details}</h2>
              <p>{project.details[locale]}</p>
            </div>
          </div>
        </div>

        <aside className="aw-project-detail-aside">
          <span>{t.related}</span>

          <div>
            <small>{t.type}</small>
            <strong>{project.type[locale]}</strong>
          </div>

          <div>
            <small>{t.location}</small>
            <strong>{project.location[locale]}</strong>
          </div>

          <div>
            <small>{t.status}</small>
            <strong>{project.status[locale]}</strong>
          </div>

          <div>
            <small>{t.year}</small>
            <strong>{project.year}</strong>
          </div>
        </aside>
      </section>
    </main>
  );
}
