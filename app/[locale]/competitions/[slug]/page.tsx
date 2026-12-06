import Link from "next/link";
import CompetitionRegistrationButton from "@/components/CompetitionRegistrationButton";
import { prisma } from "@/lib/prisma";

type Props = {
  params: Promise<{ locale: string; slug: string }>;
};

type CompetitionTimeline = {
  id: string;
  title: string;
  description?: string | null;
  startsAt?: string | null;
  endsAt?: string | null;
  sortOrder: number;
};

type CompetitionRule = {
  id: string;
  title: string;
  content: string;
  sortOrder: number;
};

type CompetitionPrize = {
  id: string;
  title: string;
  description?: string | null;
  amount?: string | number | null;
  currency: string;
  sortOrder: number;
};

type CompetitionOrganization = {
  id: string;
  name: string;
  slug: string;
  logoUrl?: string | null;
  description?: string | null;
  website?: string | null;
  country?: string | null;
  city?: string | null;
  verificationStatus: string;
};

type ApiCompetition = {
  id: string;
  title: string;
  slug: string;
  shortDescription?: string | null;
  description?: string | null;
  coverImageUrl?: string | null;
  category: string;
  participationType: string;
  access: string;
  location?: string | null;
  country?: string | null;
  status: string;
  isFree: boolean;
  entryFee?: string | number | null;
  currency: string;
  featured: boolean;
  publishedAt?: string | null;
  organization: CompetitionOrganization;
  rules: CompetitionRule[];
  timelines: CompetitionTimeline[];
  prizes: CompetitionPrize[];
  faqs: unknown[];
};


const translations = {
  fa: {
    back: "← همه مسابقات",
    architecture: "معماری",
    registrationOpen: "ثبت‌نام باز است",
    description:
      "فراخوانی جهانی برای طراحی که از معماران، طراحان، دانشجویان و تیم‌های چندرشته‌ای دعوت می‌کند تا امکانات جدیدی برای محیط ساخته‌شده تصور کنند.",
    register: "ثبت‌نام / ورود",
    createProject: "ایجاد پروژه",
    registrationDeadline: "مهلت ثبت‌نام",
    submissionDeadline: "مهلت ارسال",
    eligibility: "شرایط شرکت",
    participation: "نحوه مشارکت",
    entry: "وضعیت ورود",
    results: "نتایج",
    global: "جهانی",
    individualTeam: "فردی / تیمی",
    open: "باز",
    about: "درباره مسابقه",
    aboutIntro:
      "شرح مسابقه، قوانین، زمان‌بندی، جوایز و الزامات ارسال پروژه در این بخش نمایش داده می‌شود.",
    aboutText:
      "ARCH.WORLD با هدف شفاف‌تر، قابل‌کشف‌تر و یکپارچه‌تر کردن مسابقات معماری طراحی شده است. شرکت‌کنندگان می‌توانند از طریق پروژه‌های واقعی، هویت حرفه‌ای و پورتفولیوی خود را توسعه دهند؛ در حالی که برگزارکنندگان می‌توانند ثبت‌نام، ارسال پروژه، فرآیند داوری و نتایج را مدیریت کنند.",
    organization: "برگزارکننده",
    rules: "قوانین",
    prizes: "جوایز",
    timeline: "زمان‌بندی",
    noTimeline: "زمان‌بندی ثبت نشده است.",
    noRules: "قوانین ثبت نشده است.",
    noPrizes: "جوایز ثبت نشده است.",
    free: "رایگان",
    paid: "ورودی",
    competitionTitles: {
      "future-housing": "مسکن آینده",
      "urban-commons": "فضاهای شهری مشترک",
      "regenerative-landscape": "منظر باززاینده",
      "the-small-city": "شهر کوچک",
      default: "مسابقه معماری",
    },
  },

  en: {
    back: "← All competitions",
    architecture: "ARCHITECTURE",
    registrationOpen: "REGISTRATION OPEN",
    description:
      "A global design call inviting architects, designers, students and multidisciplinary teams to imagine new possibilities for the built environment.",
    register: "Register / Sign in",
    createProject: "Create a project",
    registrationDeadline: "Registration deadline",
    submissionDeadline: "Submission deadline",
    eligibility: "Eligibility",
    participation: "Participation",
    entry: "Entry",
    results: "Results",
    global: "Global",
    individualTeam: "Individual / Team",
    open: "Open",
    about: "About the competition",
    aboutIntro:
      "The competition brief, rules, timeline, prizes and submission requirements are managed through ARCH.WORLD.",
    aboutText:
      "ARCH.WORLD is designed to make competitions more transparent, discoverable and connected to professional identity. Participants can build their portfolio through real work, while organizers manage registrations, submissions, jury workflows and results.",
    organization: "Organizer",
    rules: "Rules",
    prizes: "Prizes",
    timeline: "Timeline",
    noTimeline: "No timeline has been published.",
    noRules: "No rules have been published.",
    noPrizes: "No prizes have been published.",
    free: "Free",
    paid: "Entry",
    competitionTitles: {
      "future-housing": "Future Housing",
      "urban-commons": "Urban Commons",
      "regenerative-landscape": "Regenerative Landscape",
      "the-small-city": "The Small City",
      default: "Architecture Competition",
    },
  },

  tr: {
    back: "← Tüm yarışmalar",
    architecture: "MİMARLIK",
    registrationOpen: "KAYIT AÇIK",
    description:
      "Mimarları, tasarımcıları, öğrencileri ve disiplinler arası ekipleri yapılı çevre için yeni olasılıkları düşünmeye davet eden küresel bir tasarım çağrısı.",
    register: "Kayıt / Giriş",
    createProject: "Proje oluştur",
    registrationDeadline: "Kayıt son tarihi",
    submissionDeadline: "Teslim son tarihi",
    eligibility: "Uygunluk",
    participation: "Katılım",
    entry: "Başvuru",
    results: "Sonuçlar",
    global: "Küresel",
    individualTeam: "Bireysel / Ekip",
    open: "Açık",
    about: "Yarışma hakkında",
    aboutIntro:
      "Yarışma şartnamesi, kurallar, takvim, ödüller ve teslim gereklilikleri ARCH.WORLD üzerinden yönetilir.",
    aboutText:
      "ARCH.WORLD, yarışmaları daha şeffaf, keşfedilebilir ve profesyonel kimlikle bağlantılı hale getirmek için tasarlanmıştır. Katılımcılar gerçek çalışmalar üzerinden portföylerini geliştirebilir; organizatörler ise kayıtları, proje teslimlerini, jüri süreçlerini ve sonuçları yönetebilir.",
    organization: "Organizatör",
    rules: "Kurallar",
    prizes: "Ödüller",
    timeline: "Takvim",
    noTimeline: "Takvim yayınlanmamıştır.",
    noRules: "Kural yayınlanmamıştır.",
    noPrizes: "Ödül bilgisi yayınlanmamıştır.",
    free: "Ücretsiz",
    paid: "Katılım",
    competitionTitles: {
      "future-housing": "Geleceğin Konutları",
      "urban-commons": "Kentsel Ortak Alanlar",
      "regenerative-landscape": "Onarıcı Peyzaj",
      "the-small-city": "Küçük Şehir",
      default: "Mimarlık Yarışması",
    },
  },

  ar: {
    back: "← جميع المسابقات",
    architecture: "العمارة",
    registrationOpen: "التسجيل مفتوح",
    description:
      "دعوة عالمية للتصميم تدعو المعماريين والمصممين والطلاب والفرق متعددة التخصصات إلى تصور إمكانات جديدة للبيئة المبنية.",
    register: "التسجيل / تسجيل الدخول",
    createProject: "إنشاء مشروع",
    registrationDeadline: "آخر موعد للتسجيل",
    submissionDeadline: "آخر موعد للتقديم",
    eligibility: "الأهلية",
    participation: "المشاركة",
    entry: "التقديم",
    results: "النتائج",
    global: "عالمي",
    individualTeam: "فردي / فريق",
    open: "مفتوح",
    about: "عن المسابقة",
    aboutIntro:
      "يتم عرض موجز المسابقة والقواعد والجدول الزمني والجوائز ومتطلبات تقديم المشاريع من خلال ARCH.WORLD.",
    aboutText:
      "تم تصميم ARCH.WORLD لجعل المسابقات أكثر شفافية وسهولة في الاكتشاف وارتباطاً بالهوية المهنية. يمكن للمشاركين بناء محافظهم المهنية من خلال الأعمال الحقيقية، بينما يستطيع المنظمون إدارة التسجيلات وتسليم المشاريع وعمليات التحكيم والنتائج.",
    organization: "المنظم",
    rules: "القواعد",
    prizes: "الجوائز",
    timeline: "الجدول الزمني",
    noTimeline: "لم يتم نشر الجدول الزمني.",
    noRules: "لم يتم نشر القواعد.",
    noPrizes: "لم يتم نشر معلومات الجوائز.",
    free: "مجاني",
    paid: "رسوم المشاركة",
    competitionTitles: {
      "future-housing": "مساكن المستقبل",
      "urban-commons": "المساحات الحضرية المشتركة",
      "regenerative-landscape": "المشهد الطبيعي المتجدد",
      "the-small-city": "المدينة الصغيرة",
      default: "مسابقة معمارية",
    },
  },
} as const;

export default async function CompetitionDetail({ params }: Props) {
  const { locale, slug } = await params;

  const currentLocale =
    locale === "en" || locale === "tr" || locale === "ar" ? locale : "fa";

  const t = translations[currentLocale];

  let competition: ApiCompetition | null = null;

  try {
    const competitionRecord = await prisma.competition.findFirst({
      where: {
        slug,
        access: "OPEN",
        status: {
          in: ["PUBLISHED", "REGISTRATION_OPEN", "SUBMISSION_OPEN", "SUBMISSION_CLOSED", "JUDGING", "RESULTS_PUBLISHED"],
        },
      },
      include: {
        organization: {
          select: {
            id: true, name: true, slug: true, logoUrl: true, description: true, website: true, country: true, city: true, verificationStatus: true,
          },
        },
        rules: { orderBy: { sortOrder: "asc" } },
        timelines: { orderBy: { sortOrder: "asc" } },
        prizes: { orderBy: { sortOrder: "asc" } },
        faqs: { orderBy: { sortOrder: "asc" } },
      },
    });

    if (competitionRecord) {
      competition = {
        ...competitionRecord,
        entryFee: competitionRecord.entryFee?.toString() ?? null,
        publishedAt: competitionRecord.publishedAt?.toISOString() ?? null,
        timelines: competitionRecord.timelines.map((item) => ({
          ...item,
          startsAt: item.startsAt?.toISOString() ?? null,
          endsAt: item.endsAt?.toISOString() ?? null,
        })),
        prizes: competitionRecord.prizes.map((item) => ({
          ...item,
          amount: item.amount?.toString() ?? null,
        })),
        faqs: competitionRecord.faqs,
      };
    }
  } catch (error) {
    console.error("COMPETITION_DETAIL_FETCH_ERROR", error);
  }

  if (!competition) {
    return (
      <main className="page">
        <div className="container">
          <Link
            href={`/${locale}/competitions`}
            className="text-muted"
            style={{ fontSize: 12 }}
          >
            {t.back}
          </Link>

          <section
            style={{
              paddingBlock: "80px",
              maxWidth: 950,
            }}
          >
            <h1>{t.competitionTitles.default}</h1>

            <p className="muted">
              {t.aboutIntro}
            </p>
          </section>
        </div>
      </main>
    );
  }

  const category =
    competition.category === "ARCHITECTURE"
      ? t.architecture
      : competition.category;

  const status =
    competition.status === "REGISTRATION_OPEN" ||
    competition.status === "PUBLISHED" ||
    competition.status === "SUBMISSION_OPEN"
      ? t.registrationOpen
      : competition.status;

  const participation =
    competition.participationType === "BOTH"
      ? t.individualTeam
      : competition.participationType === "INDIVIDUAL"
        ? currentLocale === "fa"
          ? "فردی"
          : currentLocale === "tr"
            ? "Bireysel"
            : currentLocale === "ar"
              ? "فردي"
              : "Individual"
        : currentLocale === "fa"
          ? "تیمی"
          : currentLocale === "tr"
            ? "Ekip"
            : currentLocale === "ar"
              ? "فريق"
              : "Team";

  const location =
    competition.location ??
    competition.country ??
    t.global;

  const entry = competition.isFree
    ? t.free
    : competition.entryFee
      ? `${competition.entryFee} ${competition.currency}`
      : t.paid;

  const timeline = [...competition.timelines].sort(
    (a, b) => a.sortOrder - b.sortOrder
  );

  const registrationDeadline =
    timeline.find(
      (item) =>
        item.title.toLowerCase().includes("registration") ||
        item.title.toLowerCase().includes("register")
    )?.endsAt ?? timeline[0]?.endsAt;

  const submissionDeadline =
    timeline.find(
      (item) =>
        item.title.toLowerCase().includes("submission") ||
        item.title.toLowerCase().includes("submit")
    )?.endsAt;

  const formatDate = (value?: string | null) => {
    if (!value) return "—";

    return new Intl.DateTimeFormat(
      currentLocale === "fa"
        ? "fa-IR"
        : currentLocale === "tr"
          ? "tr-TR"
          : currentLocale === "ar"
            ? "ar"
            : "en-US",
      {
        year: "numeric",
        month: "short",
        day: "numeric",
      }
    ).format(new Date(value));
  };

  const details = [
    [t.registrationDeadline, formatDate(registrationDeadline)],
    [t.submissionDeadline, formatDate(submissionDeadline)],
    [t.eligibility, location],
    [t.participation, participation],
    [t.entry, entry],
    [t.results, "—"],
  ];

  const description =
    competition.shortDescription ??
    competition.description ??
    t.description;

  return (
    <main className="page">
      <div className="container">

        <Link
          href={`/${locale}/competitions`}
          className="text-muted"
          style={{ fontSize: 12 }}
        >
          {t.back}
        </Link>

        <section
          style={{
            paddingBlock: "55px 70px",
            maxWidth: 950,
          }}
        >
          <div
            style={{
              display: "flex",
              gap: 8,
              flexWrap: "wrap",
            }}
          >
            <span className="badge">{category}</span>

            <span className="badge badge-success">
              {status}
            </span>
          </div>

          <h1
            style={{
              fontSize: "clamp(46px,8vw,92px)",
              lineHeight: 0.95,
              letterSpacing: "-0.065em",
              margin: "25px 0",
              fontWeight: 600,
            }}
          >
            {competition.title}
          </h1>

          <p
            style={{
              maxWidth: 700,
              fontSize: 18,
              lineHeight: 1.8,
              color: "var(--text-soft)",
            }}
          >
            {description}
          </p>

          <div
            style={{
              display: "flex",
              gap: 10,
              marginTop: 30,
              flexWrap: "wrap",
            }}
          >
            <CompetitionRegistrationButton
              competitionId={competition.id}
              locale={locale}
              label={t.register}
              loginLabel={t.register}
            />

            <Link
              href={`/${locale}/create`}
              className="btn btn-large"
            >
              {t.createProject}
            </Link>
          </div>
        </section>

        <div className="grid grid-3">
          {details.map(([label, value]) => (
            <div
              key={label}
              className="card"
              style={{ padding: 22 }}
            >
              <div
                className="text-muted"
                style={{ fontSize: 11 }}
              >
                {label}
              </div>

              <div
                style={{
                  fontSize: 18,
                  fontWeight: 600,
                  marginTop: 9,
                }}
              >
                {value}
              </div>
            </div>
          ))}
        </div>

        <section className="section">
          <div className="section-header">
            <div>
              <h2>{t.about}</h2>

              <p>
                {competition.description ?? t.aboutIntro}
              </p>
            </div>
          </div>

          <div
            className="card"
            style={{ padding: 28 }}
          >
            <p
              style={{
                margin: 0,
                lineHeight: 2,
                color: "var(--text-soft)",
              }}
            >
              {description}
            </p>
          </div>
        </section>

        <section className="section">
          <div className="section-header">
            <div>
              <h2>{t.timeline}</h2>
            </div>
          </div>

          {timeline.length === 0 ? (
            <div className="card" style={{ padding: 28 }}>
              <p className="muted">{t.noTimeline}</p>
            </div>
          ) : (
            <div className="grid grid-3">
              {timeline.map((item) => (
                <div
                  key={item.id}
                  className="card"
                  style={{ padding: 22 }}
                >
                  <div
                    style={{
                      fontSize: 18,
                      fontWeight: 600,
                    }}
                  >
                    {item.title}
                  </div>

                  {item.description && (
                    <p
                      className="muted"
                      style={{
                        lineHeight: 1.8,
                        fontSize: 13,
                      }}
                    >
                      {item.description}
                    </p>
                  )}

                  <div
                    className="text-muted"
                    style={{
                      fontSize: 12,
                      marginTop: 12,
                    }}
                  >
                    {formatDate(item.startsAt)} → {formatDate(item.endsAt)}
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        <section className="section">
          <div className="section-header">
            <div>
              <h2>{t.rules}</h2>
            </div>
          </div>

          {competition.rules.length === 0 ? (
            <div className="card" style={{ padding: 28 }}>
              <p className="muted">{t.noRules}</p>
            </div>
          ) : (
            <div className="grid grid-2">
              {competition.rules.map((rule) => (
                <div
                  key={rule.id}
                  className="card"
                  style={{ padding: 24 }}
                >
                  <h3>{rule.title}</h3>

                  <p
                    className="muted"
                    style={{
                      lineHeight: 1.9,
                      whiteSpace: "pre-wrap",
                    }}
                  >
                    {rule.content}
                  </p>
                </div>
              ))}
            </div>
          )}
        </section>

        <section className="section">
          <div className="section-header">
            <div>
              <h2>{t.prizes}</h2>
            </div>
          </div>

          {competition.prizes.length === 0 ? (
            <div className="card" style={{ padding: 28 }}>
              <p className="muted">{t.noPrizes}</p>
            </div>
          ) : (
            <div className="grid grid-3">
              {competition.prizes.map((prize) => (
                <div
                  key={prize.id}
                  className="card"
                  style={{ padding: 24 }}
                >
                  <h3>{prize.title}</h3>

                  {prize.amount != null && (
                    <div
                      style={{
                        fontSize: 24,
                        fontWeight: 600,
                        marginTop: 12,
                      }}
                    >
                      {String(prize.amount)} {prize.currency}
                    </div>
                  )}

                  {prize.description && (
                    <p
                      className="muted"
                      style={{
                        lineHeight: 1.8,
                      }}
                    >
                      {prize.description}
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}
        </section>

        <section className="section">
          <div className="section-header">
            <div>
              <h2>{t.organization}</h2>
            </div>
          </div>

          <div className="card" style={{ padding: 28 }}>
            <h3 style={{ marginTop: 0 }}>
              {competition.organization.name}
            </h3>

            {competition.organization.description && (
              <p
                className="muted"
                style={{ lineHeight: 1.9 }}
              >
                {competition.organization.description}
              </p>
            )}

            {(competition.organization.city ||
              competition.organization.country) && (
              <div
                className="text-muted"
                style={{ fontSize: 12 }}
              >
                {[
                  competition.organization.city,
                  competition.organization.country,
                ]
                  .filter(Boolean)
                  .join(" · ")}
              </div>
            )}
          </div>
        </section>

      </div>
    </main>
  );
}