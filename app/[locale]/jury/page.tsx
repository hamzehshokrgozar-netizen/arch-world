import type { Locale } from "@/lib/i18n/config";

const translations = {
  fa: {
    kicker: "هیئت داوران حرفه‌ای",
    title: "شبکه داوران",
    description:
      "معماران، شهرسازان و متخصصانی که در فرآیند داوری حضور دارند.",
    role: "معمار · عضو هیئت داوری",
    field: "معماری / طراحی شهری",
  },

  en: {
    kicker: "PROFESSIONAL JURY",
    title: "Jury Network",
    description:
      "Architects, urban designers and specialists participating in the judging process.",
    role: "Architect · Jury Member",
    field: "Architecture / Urban Design",
  },

  tr: {
    kicker: "PROFESYONEL JÜRİ",
    title: "Jüri Ağı",
    description:
      "Değerlendirme sürecinde yer alan mimarlar, şehir tasarımcıları ve uzmanlar.",
    role: "Mimar · Jüri Üyesi",
    field: "Mimarlık / Kentsel Tasarım",
  },

  ar: {
    kicker: "لجنة التحكيم المهنية",
    title: "شبكة المحكّمين",
    description:
      "معماريون ومصممو مدن ومتخصصون يشاركون في عملية التحكيم.",
    role: "معماري · عضو لجنة التحكيم",
    field: "العمارة / التصميم الحضري",
  },
};

const jurors = [
  "Sarah Williams",
  "Amir Rahimi",
  "Mina Torres",
  "David Chen",
];

export default async function JuryPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;

  const locale: Locale =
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
      <div className="container page-title">
        <span className="section-kicker">{t.kicker}</span>

        <h1>{t.title}</h1>

        <p>{t.description}</p>

        <div className="jury-grid">
          {jurors.map((name, index) => (
            <div className="jury-card" key={name}>
              <div className="avatar">
                {String(index + 1).padStart(2, "0")}
              </div>

              <h3>{name}</h3>

              <span>{t.role}</span>

              <p>{t.field}</p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}