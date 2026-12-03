import Link from "next/link";

type Locale = "fa" | "en" | "tr" | "ar";

const translations: Record<
  Locale,
  {
    kicker: string;
    title: string;
    findCompetition: string;
    activeCompetitions: string;
    activeDescription: string;
    submissions: string;
    certificates: string;
    recentActivity: string;
    registered: string;
    inProgress: string;
    today: string;
    daysAgo: string;
  }
> = {
  fa: {
    kicker: "شرکت‌کننده",
    title: "داشبورد من",
    findCompetition: "پیدا کردن مسابقه",
    activeCompetitions: "مسابقات فعال",
    activeDescription:
      "یک ثبت‌نام آماده ارسال · یک مسابقه در حال داوری",
    submissions: "ارسال‌ها",
    certificates: "گواهی‌ها",
    recentActivity: "فعالیت‌های اخیر",
    registered: "ثبت‌نام شده",
    inProgress: "در حال تکمیل",
    today: "امروز",
    daysAgo: "۲ روز پیش",
  },

  en: {
    kicker: "PARTICIPANT",
    title: "My Dashboard",
    findCompetition: "Find a competition",
    activeCompetitions: "Active competitions",
    activeDescription:
      "One registration ready to submit · One competition under review",
    submissions: "Submissions",
    certificates: "Certificates",
    recentActivity: "Recent activity",
    registered: "Registered",
    inProgress: "In progress",
    today: "Today",
    daysAgo: "2 days ago",
  },

  tr: {
    kicker: "KATILIMCI",
    title: "Kontrol Panelim",
    findCompetition: "Yarışma bul",
    activeCompetitions: "Aktif yarışmalar",
    activeDescription:
      "Gönderime hazır bir kayıt · Jüride olan bir yarışma",
    submissions: "Gönderimler",
    certificates: "Sertifikalar",
    recentActivity: "Son aktiviteler",
    registered: "Kayıtlı",
    inProgress: "Devam ediyor",
    today: "Bugün",
    daysAgo: "2 gün önce",
  },

  ar: {
    kicker: "مشارك",
    title: "لوحتي",
    findCompetition: "العثور على مسابقة",
    activeCompetitions: "المسابقات النشطة",
    activeDescription:
      "تسجيل واحد جاهز للإرسال · مسابقة واحدة قيد التحكيم",
    submissions: "الإرسالات",
    certificates: "الشهادات",
    recentActivity: "النشاط الأخير",
    registered: "مسجل",
    inProgress: "قيد الإنجاز",
    today: "اليوم",
    daysAgo: "منذ يومين",
  },
};

export default async function Dashboard({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;

  const locale: Locale =
    rawLocale === "fa" ||
    rawLocale === "en" ||
    rawLocale === "tr" ||
    rawLocale === "ar"
      ? rawLocale
      : "fa";

  const t = translations[locale];

  const isRTL =
    locale === "fa" ||
    locale === "ar";

  return (
    <main
      className="page"
      dir={isRTL ? "rtl" : "ltr"}
      lang={locale}
    >
      <div className="container dashboard">
        <div className="dash-head">
          <div>
            <span className="section-kicker">
              {t.kicker}
            </span>

            <h1>{t.title}</h1>
          </div>

          <Link
            href={`/${locale}/competitions`}
            className="primary-btn"
          >
            {t.findCompetition}
          </Link>
        </div>

        <div className="dashboard-grid">
          <div className="dash-card big">
            <span>{t.activeCompetitions}</span>

            <strong>02</strong>

            <p>{t.activeDescription}</p>
          </div>

          <div className="dash-card">
            <span>{t.submissions}</span>
            <strong>04</strong>
          </div>

          <div className="dash-card">
            <span>{t.certificates}</span>
            <strong>03</strong>
          </div>
        </div>

        <div className="table-card">
          <h2>{t.recentActivity}</h2>

          <div className="activity">
            <span>Future Cultural Center</span>
            <b>{t.registered}</b>
            <small>{t.today}</small>
          </div>

          <div className="activity">
            <span>Green City 2050</span>
            <b>{t.inProgress}</b>
            <small>{t.daysAgo}</small>
          </div>
        </div>
      </div>
    </main>
  );
}