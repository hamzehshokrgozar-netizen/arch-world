export const dynamic = 'force-dynamic';
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Locale } from "@/lib/data";
import {
  getPublicCompetitionOpportunityBySlug,
  getPublicCompetitionOpportunities,
} from "@/lib/arch-world/opportunities/competition-source";

const text = {
  fa: {
    kicker: "ARCH.WORLD / OPPORTUNITY",
    back: "بازگشت به فرصت‌ها",
    overview: "درباره مسابقه",
    organization: "برگزارکننده",
    type: "حوزه",
    location: "موقعیت",
    participation: "نوع مشارکت",
    status: "وضعیت مسابقه",
    fee: "هزینه شرکت",
    free: "رایگان",
    paid: "هزینه‌دار",
    related: "فرصت‌های دیگر",
    apply: "مشاهده صفحه مسابقه و شرایط شرکت",
    published: "اطلاعات عمومی مسابقه",
  },
  en: {
    kicker: "ARCH.WORLD / OPPORTUNITY",
    back: "Back to opportunities",
    overview: "About this competition",
    organization: "Organizer",
    type: "Domain",
    location: "Location",
    participation: "Participation",
    status: "Competition status",
    fee: "Entry fee",
    free: "Free",
    paid: "Paid",
    related: "Other opportunities",
    apply: "View competition and participation details",
    published: "Public competition information",
  },
  tr: {
    kicker: "ARCH.WORLD / OPPORTUNITY",
    back: "Fırsatlara dön",
    overview: "Yarışma hakkında",
    organization: "Düzenleyen",
    type: "Alan",
    location: "Konum",
    participation: "Katılım",
    status: "Yarışma durumu",
    fee: "Katılım ücreti",
    free: "Ücretsiz",
    paid: "Ücretli",
    related: "Diğer fırsatlar",
    apply: "Yarışmayı ve katılım koşullarını görüntüle",
    published: "Herkese açık yarışma bilgileri",
  },
  ar: {
    kicker: "ARCH.WORLD / OPPORTUNITY",
    back: "العودة إلى الفرص",
    overview: "حول المسابقة",
    organization: "المنظم",
    type: "المجال",
    location: "الموقع",
    participation: "المشاركة",
    status: "حالة المسابقة",
    fee: "رسوم المشاركة",
    free: "مجاني",
    paid: "مدفوع",
    related: "فرص أخرى",
    apply: "عرض المسابقة وتفاصيل المشاركة",
    published: "معلومات المسابقة العامة",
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

export default async function OpportunityDetail({
  params,
}: {
  params: Promise<{ locale: Locale; slug: string }>;
}) {
  const { locale, slug } = await params;
  const currentLocale: Locale =
    locale === "fa" || locale === "en" || locale === "tr" || locale === "ar"
      ? locale
      : "en";

  const direction = currentLocale === "fa" || currentLocale === "ar" ? "rtl" : "ltr";
  const t = text[currentLocale];

  const item = await getPublicCompetitionOpportunityBySlug(slug, currentLocale);

  if (!item) {
    notFound();
  }

  const related = (await getPublicCompetitionOpportunities(currentLocale, 10))
    .filter((candidate) => candidate.slug !== item.slug)
    .slice(0, 2);

  const competitionUrl = `/${currentLocale}/competitions/${item.slug}`;

  return (
    <main className="aw-opportunity-detail" dir={direction} lang={currentLocale}>
      <div className="aw-opportunity-detail-shell">
        <Link className="aw-opportunity-detail-back" href={`/${currentLocale}/opportunities`}>
          ← {t.back}
        </Link>

        <div className="aw-opportunity-detail-sample">
          <span>{t.published}</span>
          <p>{item.organizationName}</p>
        </div>

        <section className="aw-opportunity-detail-hero">
          <div>
            <span className="aw-opportunity-detail-kicker">{t.kicker}</span>
            <h1>{item.opportunity.title}</h1>
            <p>{item.opportunity.summary}</p>
            <div className="aw-opportunity-detail-tags">
              <span>{item.category}</span>
              {item.locationLabel ? <span>{item.locationLabel}</span> : null}
              <span>{participationLabel(item.participationType, currentLocale)}</span>
            </div>
          </div>

          <aside className="aw-opportunity-detail-status">
            <span>{t.status}</span>
            <strong>{statusLabel(item.competitionStatus, currentLocale)}</strong>
            <div>
              <small>{t.organization}</small>
              <b>{item.organizationName}</b>
            </div>
          </aside>
        </section>

        <section className="aw-opportunity-detail-grid">
          <div className="aw-opportunity-detail-content">
            <article>
              <span>01</span>
              <div>
                <h2>{t.overview}</h2>
                <p>{item.opportunity.summary}</p>
              </div>
            </article>
            <article>
              <span>02</span>
              <div>
                <h2>{t.type}</h2>
                <p>{item.category}</p>
              </div>
            </article>
            <article>
              <span>03</span>
              <div>
                <h2>{t.fee}</h2>
                <p>
                  {item.isFree
                    ? t.free
                    : item.entryFee
                      ? `${item.entryFee} ${item.currency}`
                      : t.paid}
                </p>
              </div>
            </article>
          </div>

          <aside className="aw-opportunity-detail-action">
            <span>{t.status}</span>
            <strong>{statusLabel(item.competitionStatus, currentLocale)}</strong>
            <Link href={competitionUrl}>
              {t.apply}
              <small>↗</small>
            </Link>
          </aside>
        </section>

        {related.length > 0 ? (
          <section className="aw-opportunity-related">
            <div className="aw-opportunity-related-head">
              <span>04</span>
              <h2>{t.related}</h2>
            </div>
            <div className="aw-opportunity-related-grid">
              {related.map((candidate) => (
                <Link
                  href={`/${currentLocale}/opportunities/${candidate.slug}`}
                  className="aw-opportunity-related-card"
                  key={candidate.opportunity.id}
                >
                  <span>{candidate.category}</span>
                  <h3>{candidate.opportunity.title}</h3>
                  <p>{candidate.locationLabel || candidate.organizationName}</p>
                  <strong>↗</strong>
                </Link>
              ))}
            </div>
          </section>
        ) : null}
      </div>
    </main>
  );
}