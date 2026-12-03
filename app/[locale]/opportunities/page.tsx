export const dynamic = 'force-dynamic';
import Link from "next/link";
import type { Locale } from "@/lib/data";
import { getPublicCompetitionOpportunities } from "@/lib/arch-world/opportunities/competition-source";

const text = {
  fa: {
    kicker: "ARCH.WORLD / OPPORTUNITIES",
    title: "فرصتی برای مشارکت",
    description: "فراخوان‌ها و فرصت‌های عمومی مسابقات معماری و محیط ساخته‌شده.",
    filter: "فرصت‌های منتشرشده",
    all: "همه فرصت‌ها",
    view: "مشاهده فرصت",
    type: "حوزه",
    location: "موقعیت",
    mode: "نوع مشارکت",
    status: "وضعیت",
    count: "فرصت",
    create: "ثبت فرصت",
    empty: "در حال حاضر فرصت عمومی منتشرشده‌ای وجود ندارد.",
    back: "مشاهده مسابقات",
  },
  en: {
    kicker: "ARCH.WORLD / OPPORTUNITIES",
    title: "Opportunities to participate",
    description: "Public competition calls and opportunities across architecture and the built environment.",
    filter: "Published opportunities",
    all: "All opportunities",
    view: "View opportunity",
    type: "Domain",
    location: "Location",
    mode: "Participation",
    status: "Status",
    count: "opportunities",
    create: "Post an opportunity",
    empty: "There are no public opportunities available right now.",
    back: "Explore competitions",
  },
  tr: {
    kicker: "ARCH.WORLD / OPPORTUNITIES",
    title: "Katılım fırsatları",
    description: "Mimarlık ve yapılı çevre alanındaki herkese açık yarışma çağrıları ve fırsatlar.",
    filter: "Yayınlanan fırsatlar",
    all: "Tüm fırsatlar",
    view: "Fırsatı görüntüle",
    type: "Alan",
    location: "Konum",
    mode: "Katılım",
    status: "Durum",
    count: "fırsat",
    create: "Fırsat yayınla",
    empty: "Şu anda herkese açık bir fırsat bulunmuyor.",
    back: "Yarışmaları keşfet",
  },
  ar: {
    kicker: "ARCH.WORLD / OPPORTUNITIES",
    title: "فرص للمشاركة",
    description: "دعوات وفرص المسابقات العامة في مجال العمارة والبيئة المبنية.",
    filter: "الفرص المنشورة",
    all: "جميع الفرص",
    view: "عرض الفرصة",
    type: "المجال",
    location: "الموقع",
    mode: "نوع المشاركة",
    status: "الحالة",
    count: "فرص",
    create: "نشر فرصة",
    empty: "لا توجد فرص عامة منشورة حاليًا.",
    back: "استكشاف المسابقات",
  },
} satisfies Record<Locale, Record<string, string>>;

function statusLabel(status: string, locale: Locale): string {
  const labels: Record<string, Record<Locale, string>> = {
    PUBLISHED: { fa: "منتشرشده", en: "Published", tr: "Yayınlandı", ar: "منشور" },
    REGISTRATION_OPEN: { fa: "ثبت‌نام باز", en: "Registration open", tr: "Kayıt açık", ar: "التسجيل مفتوح" },
    SUBMISSION_OPEN: { fa: "ارسال آثار باز", en: "Submissions open", tr: "Gönderim açık", ar: "استقبال المشاركات مفتوح" },
    SUBMISSION_CLOSED: { fa: "مهلت ارسال پایان‌یافته", en: "Submissions closed", tr: "Gönderim kapandı", ar: "أُغلق استقبال المشاركات" },
    JUDGING: { fa: "در حال داوری", en: "Judging", tr: "Değerlendirme", ar: "قيد التحكيم" },
    RESULTS_PUBLISHED: { fa: "نتایج منتشرشده", en: "Results published", tr: "Sonuçlar yayınlandı", ar: "نُشرت النتائج" },
  };

  return labels[status]?.[locale] ?? status;
}

function participationLabel(value: string, locale: Locale): string {
  const labels: Record<string, Record<Locale, string>> = {
    SOLO: { fa: "انفرادی", en: "Individual", tr: "Bireysel", ar: "فردي" },
    TEAM: { fa: "گروهی", en: "Team", tr: "Ekip", ar: "فريقي" },
    BOTH: { fa: "انفرادی و گروهی", en: "Individual or team", tr: "Bireysel veya ekip", ar: "فردي أو جماعي" },
  };

  return labels[value]?.[locale] ?? value;
}

export default async function Opportunities({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  const currentLocale: Locale =
    locale === "fa" || locale === "en" || locale === "tr" || locale === "ar"
      ? locale
      : "en";

  const t = text[currentLocale];
  const direction = currentLocale === "fa" || currentLocale === "ar" ? "rtl" : "ltr";
  const opportunities = await getPublicCompetitionOpportunities(currentLocale);

  return (
    <main className="aw-opportunities" dir={direction} lang={currentLocale}>
      <div className="aw-opportunities-shell">
        <section className="aw-opportunities-hero">
          <div>
            <span className="aw-opportunities-kicker">{t.kicker}</span>
            <h1>{t.title}</h1>
            <p>{t.description}</p>
          </div>
          <div className="aw-opportunities-index">
            <strong>{String(opportunities.length).padStart(2, "0")}</strong>
            <span>{t.count}</span>
          </div>
        </section>

        <section className="aw-opportunities-toolbar">
          <span>{t.filter}</span>
          <strong>{t.all}</strong>
          <Link href={`/${currentLocale}/create/opportunity`}>
            + {t.create}
          </Link>
        </section>

        {opportunities.length === 0 ? (
          <section className="aw-opportunity-detail-empty">
            <h2>{t.empty}</h2>
            <Link href={`/${currentLocale}/competitions`}>{t.back}</Link>
          </section>
        ) : (
          <section className="aw-opportunities-grid">
            {opportunities.map((item, index) => (
              <Link
                href={`/${currentLocale}/opportunities/${item.slug}`}
                className="aw-opportunity-card"
                key={item.opportunity.id}
              >
                <div className="aw-opportunity-card-top">
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <span>{statusLabel(item.competitionStatus, currentLocale)}</span>
                </div>

                <div className="aw-opportunity-card-main">
                  <span className="aw-opportunity-type">{item.category}</span>
                  <h2>{item.opportunity.title}</h2>
                  <p>{item.opportunity.summary}</p>
                </div>

                <div className="aw-opportunity-card-meta">
                  <div>
                    <span>{t.location}</span>
                    <strong>{item.locationLabel || "—"}</strong>
                  </div>
                  <div>
                    <span>{t.mode}</span>
                    <strong>{participationLabel(item.participationType, currentLocale)}</strong>
                  </div>
                </div>

                <div className="aw-opportunity-card-footer">
                  <span>{t.view}</span>
                  <strong>↗</strong>
                </div>
              </Link>
            ))}
          </section>
        )}
      </div>
    </main>
  );
}