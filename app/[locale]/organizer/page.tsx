import Link from "next/link";

type Locale = "fa" | "en" | "tr" | "ar";

type LocalizedText = {
  fa: string;
  en: string;
  tr: string;
  ar: string;
};

const dashboardItems: LocalizedText[] = [
  {
    fa: "مسابقات من",
    en: "My Competitions",
    tr: "Yarışmalarım",
    ar: "مسابقاتي",
  },
  {
    fa: "شرکت‌کنندگان",
    en: "Participants",
    tr: "Katılımcılar",
    ar: "المشاركون",
  },
  {
    fa: "ارسال پروژه‌ها",
    en: "Project Submissions",
    tr: "Proje Gönderimleri",
    ar: "إرسال المشاريع",
  },
  {
    fa: "داوران",
    en: "Jury",
    tr: "Jüri",
    ar: "المحكمون",
  },
  {
    fa: "نتایج",
    en: "Results",
    tr: "Sonuçlar",
    ar: "النتائج",
  },
  {
    fa: "پرداخت‌ها",
    en: "Payments",
    tr: "Ödemeler",
    ar: "المدفوعات",
  },
];

const translations: Record<
  Locale,
  {
    kicker: string;
    title: string;
    description: string;
    manage: string;
    newLabel: string;
    createTitle: string;
    createButton: string;
  }
> = {
  fa: {
    kicker: "سیستم مدیریت برگزارکننده",
    title: "مرکز مدیریت مسابقه",
    description:
      "از ساخت فراخوان تا ثبت‌نام، ارسال پروژه، داوری و اعلام نتایج.",
    manage: "مدیریت و مشاهده اطلاعات",
    newLabel: "جدید",
    createTitle: "مسابقه جدید ایجاد کن",
    createButton: "شروع ساخت مسابقه ←",
  },

  en: {
    kicker: "ORGANIZER OS",
    title: "Competition Management Center",
    description:
      "From creating the call to registration, project submissions, jury and results.",
    manage: "Manage and view information",
    newLabel: "NEW",
    createTitle: "Create a new competition",
    createButton: "Start building competition →",
  },

  tr: {
    kicker: "DÜZENLEYİCİ SİSTEMİ",
    title: "Yarışma Yönetim Merkezi",
    description:
      "Çağrı oluşturmadan kayıt, proje gönderimi, jüri ve sonuçlara kadar tüm süreç.",
    manage: "Bilgileri yönet ve görüntüle",
    newLabel: "YENİ",
    createTitle: "Yeni bir yarışma oluştur",
    createButton: "Yarışma oluşturmaya başla →",
  },

  ar: {
    kicker: "نظام إدارة المنظم",
    title: "مركز إدارة المسابقة",
    description:
      "من إنشاء الإعلان إلى التسجيل وإرسال المشاريع والتحكيم وإعلان النتائج.",
    manage: "إدارة المعلومات وعرضها",
    newLabel: "جديد",
    createTitle: "إنشاء مسابقة جديدة",
    createButton: "ابدأ إنشاء المسابقة ←",
  },
};

export default async function OrganizerPage({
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
  const isRTL = locale === "fa" || locale === "ar";

  return (
    <main
      className="page"
      dir={isRTL ? "rtl" : "ltr"}
      lang={locale}
    >
      <div className="container organizer-page">
        <div className="page-title">
          <span className="section-kicker">{t.kicker}</span>

          <h1>{t.title}</h1>

          <p>{t.description}</p>
        </div>

        <div className="org-dash-grid">
          {dashboardItems.map((item, i) => (
            <Link
              href={`/${locale}/organizer`}
              className="org-dash-card"
              key={item.en}
            >
              <span>0{i + 1}</span>

              <h3>{item[locale]}</h3>

              <p>{t.manage}</p>
            </Link>
          ))}
        </div>

        <div className="create-banner">
          <div>
            <span className="section-kicker">{t.newLabel}</span>

            <h2>{t.createTitle}</h2>
          </div>

          <Link
            href={`/${locale}/create`}
            className="primary-btn"
          >
            {t.createButton}
          </Link>
        </div>
      </div>
    </main>
  );
}