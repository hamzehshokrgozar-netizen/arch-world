import Link from "next/link";
import { ArrowRight, CircleAlert, Building2 } from "lucide-react";

type Locale = "fa" | "en" | "tr" | "ar";

type LocalizedText = {
  fa: string;
  en: string;
  tr: string;
  ar: string;
};

const challenges: {
  title: LocalizedText;
  type: LocalizedText;
  source: LocalizedText;
}[] = [
  {
    title: {
      fa: "بازآفرینی یک میدان شهری",
      en: "Revitalizing a City Square",
      tr: "Bir Kent Meydanının Yenilenmesi",
      ar: "إعادة تأهيل ساحة حضرية",
    },
    type: {
      fa: "فضای عمومی",
      en: "Public Space",
      tr: "Kamusal Alan",
      ar: "الفضاء العام",
    },
    source: {
      fa: "شهرداری",
      en: "Municipality",
      tr: "Belediye",
      ar: "البلدية",
    },
  },
  {
    title: {
      fa: "نمونه اولیه مسکن مقرون‌به‌صرفه",
      en: "Affordable Housing Prototype",
      tr: "Uygun Fiyatlı Konut Prototipi",
      ar: "نموذج أولي للإسكان الميسور",
    },
    type: {
      fa: "مسکن",
      en: "Housing",
      tr: "Konut",
      ar: "الإسكان",
    },
    source: {
      fa: "چالش شهری",
      en: "Urban Challenge",
      tr: "Kentsel Zorluk",
      ar: "تحدٍ حضري",
    },
  },
  {
    title: {
      fa: "ساحل آماده برای تغییرات اقلیمی",
      en: "Climate-Ready Waterfront",
      tr: "İklime Hazır Kıyı Alanı",
      ar: "واجهة بحرية مستعدة للمناخ",
    },
    type: {
      fa: "تاب‌آوری",
      en: "Resilience",
      tr: "Dayanıklılık",
      ar: "المرونة",
    },
    source: {
      fa: "پژوهش",
      en: "Research",
      tr: "Araştırma",
      ar: "البحث",
    },
  },
];

const translations: Record<
  Locale,
  {
    eyebrow: string;
    title: string;
    description: string;
    createChallenge: string;
    viewChallenge: string;
  }
> = {
  fa: {
    eyebrow: "چالش‌ها",
    title: "مسائل واقعی به راه‌حل‌های خلاقانه نیاز دارند.",
    description:
      "شهرها، سازمان‌ها و جوامع می‌توانند چالش‌های خود را منتشر کنند و از سراسر جهان ایده دریافت کنند.",
    createChallenge: "ایجاد یک چالش",
    viewChallenge: "مشاهده چالش",
  },

  en: {
    eyebrow: "CHALLENGES",
    title: "Real problems need creative solutions.",
    description:
      "Cities, organizations and communities can publish challenges and invite ideas from the world.",
    createChallenge: "Create a challenge",
    viewChallenge: "View challenge",
  },

  tr: {
    eyebrow: "ZORLUKLAR",
    title: "Gerçek sorunlar yaratıcı çözümler gerektirir.",
    description:
      "Şehirler, kuruluşlar ve topluluklar zorluklarını yayınlayabilir ve dünyanın dört bir yanından fikirler davet edebilir.",
    createChallenge: "Bir zorluk oluştur",
    viewChallenge: "Zorluğu görüntüle",
  },

  ar: {
    eyebrow: "التحديات",
    title: "المشكلات الحقيقية تحتاج إلى حلول إبداعية.",
    description:
      "يمكن للمدن والمنظمات والمجتمعات نشر تحدياتها ودعوة أصحاب الأفكار من جميع أنحاء العالم.",
    createChallenge: "إنشاء تحدٍ",
    viewChallenge: "عرض التحدي",
  },
};

export default async function ChallengesPage({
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
      className="platform-page"
      dir={isRTL ? "rtl" : "ltr"}
      lang={locale}
    >
      <section className="page-hero">
        <span className="eyebrow">{t.eyebrow}</span>

        <h1>{t.title}</h1>

        <p>{t.description}</p>

        <Link
          className="primary-button"
          href={`/${locale}/create/challenge`}
        >
          {t.createChallenge}
          <ArrowRight size={17} />
        </Link>
      </section>

      <section className="platform-grid">
        {challenges.map((challenge) => (
          <article
            className="challenge-card"
            key={challenge.title.en}
          >
            <CircleAlert size={27} />

            <span>{challenge.type[locale]}</span>

            <h2>{challenge.title[locale]}</h2>

            <p>
              <Building2 size={15} /> {challenge.source[locale]}
            </p>

            <button type="button">
              {t.viewChallenge}
              <ArrowRight size={15} />
            </button>
          </article>
        ))}
      </section>
    </main>
  );
}