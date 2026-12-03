import Link from "next/link";
import type { Locale } from "@/lib/i18n/config";

const translations = {
  fa: {
    kicker: "نتایج",
    title: "نتایج مسابقات",
    description: "نتایج منتشرشده و پروژه‌های برگزیده.",
    published: "نتایج منتشر شده",
    projects: [
      "Future Cultural Center",
      "Reclaiming the Waterfront",
      "Green City 2050",
    ],
  },

  en: {
    kicker: "RESULTS",
    title: "Competition Results",
    description: "Published results and selected projects.",
    published: "Published results",
    projects: [
      "Future Cultural Center",
      "Reclaiming the Waterfront",
      "Green City 2050",
    ],
  },

  tr: {
    kicker: "SONUÇLAR",
    title: "Yarışma Sonuçları",
    description: "Yayınlanan sonuçlar ve seçilen projeler.",
    published: "Yayınlanan sonuçlar",
    projects: [
      "Future Cultural Center",
      "Reclaiming the Waterfront",
      "Green City 2050",
    ],
  },

  ar: {
    kicker: "النتائج",
    title: "نتائج المسابقات",
    description: "النتائج المنشورة والمشاريع المختارة.",
    published: "النتائج المنشورة",
    projects: [
      "Future Cultural Center",
      "Reclaiming the Waterfront",
      "Green City 2050",
    ],
  },
};

export default async function ResultsPage({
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

        <div className="results-list">
          {t.projects.map((project, index) => (
            <Link
              href={"#" }
              className="result-row"
              key={project}
            >
              <span className="rank">
                {String(index + 1).padStart(2, "0")}
              </span>

              <strong>{project}</strong>

              <span>
                {t.published} {isRTL ? "←" : "→"}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}