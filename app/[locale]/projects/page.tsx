import Link from "next/link";
import type { Locale } from "@/lib/data";

type ProjectsProps = {
  params: Promise<{ locale: Locale }>;
};

type Project = {
  id: string;
  slug: string;
  title: Record<Locale, string>;
  type: Record<Locale, string>;
  location: Record<Locale, string>;
  status: Record<Locale, string>;
  description: Record<Locale, string>;
  year: string;
};

const projects: Project[] = [
  {
    id: "01",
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
  },
  {
    id: "02",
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
  },
  {
    id: "03",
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
  },
  {
    id: "04",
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
  },
];

const text = {
  fa: {
    kicker: "ARCH.WORLD / PROJECTS",
    title: "پروژه‌ها",
    description:
      "پروژه‌های معماری، طراحی و شهرسازی را ببینید، کشف کنید و با ایده‌های پشت آن‌ها آشنا شوید.",
    all: "همه پروژه‌ها",
    architecture: "معماری",
    urban: "شهرسازی",
    housing: "مسکن",
    development: "توسعه شهری",
    viewProject: "مشاهده پروژه",
    year: "سال",
  },
  en: {
    kicker: "ARCH.WORLD / PROJECTS",
    title: "Projects",
    description:
      "Discover architecture, design and urban projects and explore the ideas behind them.",
    all: "All projects",
    architecture: "Architecture",
    urban: "Urban Design",
    housing: "Housing",
    development: "Urban Development",
    viewProject: "View project",
    year: "Year",
  },
  tr: {
    kicker: "ARCH.WORLD / PROJECTS",
    title: "Projeler",
    description:
      "Mimarlık, tasarım ve şehircilik projelerini keşfedin ve arkalarındaki fikirleri inceleyin.",
    all: "Tüm projeler",
    architecture: "Mimarlık",
    urban: "Kentsel Tasarım",
    housing: "Konut",
    development: "Kentsel Gelişim",
    viewProject: "Projeyi görüntüle",
    year: "Yıl",
  },
  ar: {
    kicker: "ARCH.WORLD / PROJECTS",
    title: "المشاريع",
    description:
      "اكتشف مشاريع العمارة والتصميم والتخطيط الحضري وتعرّف على الأفكار التي تقف وراءها.",
    all: "جميع المشاريع",
    architecture: "العمارة",
    urban: "التصميم الحضري",
    housing: "الإسكان",
    development: "التنمية الحضرية",
    viewProject: "عرض المشروع",
    year: "السنة",
  },
} as const;

export default async function ProjectsPage({ params }: ProjectsProps) {
  const { locale } = await params;
  const t = text[locale] ?? text.en;
  const direction = locale === "fa" || locale === "ar" ? "rtl" : "ltr";

  return (
    <main className="aw-projects" dir={direction} lang={locale}>
      <section className="aw-projects-hero">
        <div className="aw-projects-hero-inner">
          <div className="aw-projects-kicker">{t.kicker}</div>

          <div className="aw-projects-hero-grid">
            <div>
              <h1>{t.title}</h1>
              <p>{t.description}</p>
            </div>

            <div className="aw-projects-index" aria-hidden="true">
              02 / 05
            </div>
          </div>
        </div>
      </section>

      <section className="aw-projects-content">
        <div className="aw-projects-filter">
          <span className="active">{t.all}</span>
          <span>{t.architecture}</span>
          <span>{t.urban}</span>
          <span>{t.housing}</span>
          <span>{t.development}</span>
        </div>

        <div className="aw-projects-grid">
          {projects.map((project) => (
            <Link
              key={project.id}
              href={`/${locale}/projects/${project.slug}`}
              className="aw-project-card"
            >
              <div className="aw-project-card-visual">
                <span>{project.id}</span>
                <div className="aw-project-card-mark">AW</div>
              </div>

              <div className="aw-project-card-body">
                <div className="aw-project-card-meta">
                  <span>{project.type[locale]}</span>
                  <span>{project.status[locale]}</span>
                </div>

                <h2>{project.title[locale]}</h2>
                <p>{project.description[locale]}</p>

                <div className="aw-project-card-footer">
                  <span>{project.location[locale]}</span>
                  <span>
                    {t.year} {project.year}
                  </span>
                </div>

                <div className="aw-project-card-link">
                  {t.viewProject} <span>→</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
