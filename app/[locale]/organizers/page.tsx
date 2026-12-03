type Locale = "fa" | "en" | "tr" | "ar";

const translations: Record<
  Locale,
  {
    kicker: string;
    title: string;
    description: string;
    competitions: string;
    organizers: string[];
  }
> = {
  fa: {
    kicker: "برگزارکنندگان",
    title: "برگزارکنندگان",
    description:
      "سازمان‌ها، استودیوها و نهادهایی که مسابقات حرفه‌ای برگزار می‌کنند.",
    competitions: "مسابقه برگزارشده",
    organizers: [
      "ArchChallenge",
      "Urban Futures Lab",
      "Blue Ground",
      "Design School Network",
    ],
  },

  en: {
    kicker: "ORGANIZERS",
    title: "Organizers",
    description:
      "Organizations, studios and institutions that run professional competitions.",
    competitions: "competitions held",
    organizers: [
      "ArchChallenge",
      "Urban Futures Lab",
      "Blue Ground",
      "Design School Network",
    ],
  },

  tr: {
    kicker: "DÜZENLEYİCİLER",
    title: "Düzenleyiciler",
    description:
      "Profesyonel yarışmalar düzenleyen kuruluşlar, stüdyolar ve kurumlar.",
    competitions: "yarışma düzenlendi",
    organizers: [
      "ArchChallenge",
      "Urban Futures Lab",
      "Blue Ground",
      "Design School Network",
    ],
  },

  ar: {
    kicker: "المنظمون",
    title: "المنظمون",
    description:
      "المنظمات والاستوديوهات والمؤسسات التي تنظم مسابقات احترافية.",
    competitions: "مسابقات منظمة",
    organizers: [
      "ArchChallenge",
      "Urban Futures Lab",
      "Blue Ground",
      "Design School Network",
    ],
  },
};

export default async function OrganizersPage({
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

  const competitionCounts = [4, 5, 6, 7];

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

        <div className="org-grid">
          {t.organizers.map((organizer, i) => (
            <div className="org-card" key={organizer}>
              <div className="org-logo">
                0{i + 1}
              </div>

              <h3>{organizer}</h3>

              <span>
                {competitionCounts[i]} {t.competitions}
              </span>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}