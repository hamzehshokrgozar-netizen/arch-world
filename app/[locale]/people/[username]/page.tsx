
"use client";

import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
} from "lucide-react";
import { useEffect, useState } from "react";

type RoleCode =
  | "ARCHITECT"
  | "URBAN_DESIGNER"
  | "URBAN_PLANNER"
  | "LANDSCAPE_ARCHITECT"
  | "INTERIOR_DESIGNER"
  | "STRUCTURAL_ENGINEER"
  | "BIM_SPECIALIST"
  | "RESEARCHER"
  | "ACADEMIC"
  | "DEVELOPER"
  | "ENGINEER"
  | "PHOTOGRAPHER"
  | "JOURNALIST"
  | "DESIGNER"
  | "STUDENT"
  | "ORGANIZER"
  | "JURY"
  | "OTHER";

type ProfessionalRole = {
  role: RoleCode;
  isPrimary: boolean;
};

type ProfessionalSkill = {
  name: string;
  level: number | null;
};

type ProfessionalEducation = {
  institution: string;
  degree: string | null;
  field: string | null;
  startYear: number | null;
  endYear: number | null;
  description: string | null;
};

type ProfessionalExperience = {
  organization: string;
  position: string | null;
  location: string | null;
  startDate: string | null;
  endDate: string | null;
  isCurrent: boolean;
  description: string | null;
};

type ProfessionalLink = {
  label: string;
  url: string;
};

type ProfessionalProfile = {
  professionalTitle: string | null;
  summary: string | null;
  yearsOfExperience: number | null;
  verificationStatus:
    | "PENDING"
    | "VERIFIED"
    | "REJECTED"
    | "SUSPENDED"
    | null;
  verificationLevel:
    | "BASIC"
    | "PROFESSIONAL"
    | "EXPERT"
    | null;
  verifiedAt: string | null;
  roles: ProfessionalRole[];
  skills: ProfessionalSkill[];
  educations: ProfessionalEducation[];
  experiences: ProfessionalExperience[];
  links: ProfessionalLink[];
};

type PublicProfile = {
  id: string;
  createdAt: string;
  profile: {
    username: string | null;
    displayName: string | null;
    headline: string | null;
    firstName: string | null;
    lastName: string | null;
    avatarUrl: string | null;
    bio: string | null;
    country: string | null;
    city: string | null;
    website: string | null;
    instagram: string | null;
    linkedin: string | null;
  } | null;
  professionalProfile: ProfessionalProfile | null;
};

type Locale = "fa" | "en" | "tr" | "ar";

const roleLabels: Record<Locale, Record<RoleCode, string>> = {
  fa: {
    ARCHITECT: "معمار",
    URBAN_DESIGNER: "طراح شهری",
    URBAN_PLANNER: "برنامه‌ریز شهری",
    LANDSCAPE_ARCHITECT: "معمار منظر",
    INTERIOR_DESIGNER: "طراح داخلی",
    STRUCTURAL_ENGINEER: "مهندس سازه",
    BIM_SPECIALIST: "متخصص BIM",
    RESEARCHER: "پژوهشگر",
    ACADEMIC: "عضو هیئت علمی",
    DEVELOPER: "توسعه‌دهنده",
    ENGINEER: "مهندس",
    PHOTOGRAPHER: "عکاس",
    JOURNALIST: "روزنامه‌نگار",
    DESIGNER: "طراح",
    STUDENT: "دانشجو",
    ORGANIZER: "برگزارکننده",
    JURY: "داور",
    OTHER: "سایر",
  },

  en: {
    ARCHITECT: "Architect",
    URBAN_DESIGNER: "Urban Designer",
    URBAN_PLANNER: "Urban Planner",
    LANDSCAPE_ARCHITECT: "Landscape Architect",
    INTERIOR_DESIGNER: "Interior Designer",
    STRUCTURAL_ENGINEER: "Structural Engineer",
    BIM_SPECIALIST: "BIM Specialist",
    RESEARCHER: "Researcher",
    ACADEMIC: "Academic",
    DEVELOPER: "Developer",
    ENGINEER: "Engineer",
    PHOTOGRAPHER: "Photographer",
    JOURNALIST: "Journalist",
    DESIGNER: "Designer",
    STUDENT: "Student",
    ORGANIZER: "Organizer",
    JURY: "Jury",
    OTHER: "Other",
  },

  tr: {
    ARCHITECT: "Mimar",
    URBAN_DESIGNER: "Kentsel Tasarımcı",
    URBAN_PLANNER: "Şehir Plancısı",
    LANDSCAPE_ARCHITECT: "Peyzaj Mimarı",
    INTERIOR_DESIGNER: "İç Mimar",
    STRUCTURAL_ENGINEER: "İnşaat Mühendisi",
    BIM_SPECIALIST: "BIM Uzmanı",
    RESEARCHER: "Araştırmacı",
    ACADEMIC: "Akademisyen",
    DEVELOPER: "Geliştirici",
    ENGINEER: "Mühendis",
    PHOTOGRAPHER: "Fotoğrafçı",
    JOURNALIST: "Gazeteci",
    DESIGNER: "Tasarımcı",
    STUDENT: "Öğrenci",
    ORGANIZER: "Organizatör",
    JURY: "Jüri",
    OTHER: "Diğer",
  },

  ar: {
    ARCHITECT: "معماري",
    URBAN_DESIGNER: "مصمم حضري",
    URBAN_PLANNER: "مخطط حضري",
    LANDSCAPE_ARCHITECT: "مهندس مناظر طبيعية",
    INTERIOR_DESIGNER: "مصمم داخلي",
    STRUCTURAL_ENGINEER: "مهندس إنشائي",
    BIM_SPECIALIST: "متخصص BIM",
    RESEARCHER: "باحث",
    ACADEMIC: "أكاديمي",
    DEVELOPER: "مطور",
    ENGINEER: "مهندس",
    PHOTOGRAPHER: "مصور",
    JOURNALIST: "صحفي",
    DESIGNER: "مصمم",
    STUDENT: "طالب",
    ORGANIZER: "منظم",
    JURY: "محكم",
    OTHER: "أخرى",
  },
};

const content: Record<
  Locale,
  {
    back: string;
    loading: string;
    error: string;
    notFound: string;
    about: string;
    roles: string;
    skills: string;
    education: string;
    experience: string;
    links: string;
    professional: string;
    verified: string;
    pending: string;
    rejected: string;
    suspended: string;
    basic: string;
    professionalLevel: string;
    expert: string;
    years: string;
    current: string;
    noBio: string;
    noEducation: string;
    noExperience: string;
    noSkills: string;
    noLinks: string;
    verificationTitle: string;
    verificationLevel: string;
    verificationStatus: string;
    notVerified: string;
  }
> = {
  fa: {
    back: "بازگشت به افراد",
    loading: "در حال بارگذاری پروفایل...",
    error: "خطا در بارگذاری پروفایل.",
    notFound: "پروفایل حرفه‌ای پیدا نشد.",
    about: "درباره",
    roles: "نقش‌های حرفه‌ای",
    skills: "مهارت‌ها",
    education: "تحصیلات",
    experience: "سوابق حرفه‌ای",
    links: "لینک‌ها",
    professional: "پروفایل حرفه‌ای",
    verified: "تأییدشده",
    pending: "در انتظار بررسی",
    rejected: "ردشده",
    suspended: "تعلیق‌شده",
    basic: "سطح پایه",
    professionalLevel: "سطح حرفه‌ای",
    expert: "سطح متخصص",
    years: "سال سابقه",
    current: "فعلی",
    noBio: "اطلاعاتی درباره این شخص ثبت نشده است.",
    noEducation: "اطلاعات تحصیلی ثبت نشده است.",
    noExperience: "سابقه حرفه‌ای ثبت نشده است.",
    noSkills: "مهارتی ثبت نشده است.",
    noLinks: "لینکی ثبت نشده است.",
    verificationTitle: "اعتبارسنجی حرفه‌ای",
    verificationLevel: "سطح اعتبارسنجی",
    verificationStatus: "وضعیت اعتبارسنجی",
    notVerified: "هنوز اعتبارسنجی نشده است.",
  },

  en: {
    back: "Back to people",
    loading: "Loading profile...",
    error: "Unable to load profile.",
    notFound: "Professional profile not found.",
    about: "About",
    roles: "Professional roles",
    skills: "Skills",
    education: "Education",
    experience: "Professional experience",
    links: "Links",
    professional: "Professional profile",
    verified: "Verified",
    pending: "Pending review",
    rejected: "Rejected",
    suspended: "Suspended",
    basic: "Basic level",
    professionalLevel: "Professional level",
    expert: "Expert level",
    years: "years of experience",
    current: "Current",
    noBio: "No information has been provided about this professional.",
    noEducation: "No education information has been added.",
    noExperience: "No professional experience has been added.",
    noSkills: "No skills have been added.",
    noLinks: "No links have been added.",
    verificationTitle: "Professional verification",
    verificationLevel: "Verification level",
    verificationStatus: "Verification status",
    notVerified: "Not yet verified.",
  },

  tr: {
    back: "Kişilere dön",
    loading: "Profil yükleniyor...",
    error: "Profil yüklenemedi.",
    notFound: "Profesyonel profil bulunamadı.",
    about: "Hakkında",
    roles: "Profesyonel roller",
    skills: "Beceriler",
    education: "Eğitim",
    experience: "Profesyonel deneyim",
    links: "Bağlantılar",
    professional: "Profesyonel profil",
    verified: "Doğrulandı",
    pending: "İnceleme bekliyor",
    rejected: "Reddedildi",
    suspended: "Askıya alındı",
    basic: "Temel seviye",
    professionalLevel: "Profesyonel seviye",
    expert: "Uzman seviyesi",
    years: "yıl deneyim",
    current: "Mevcut",
    noBio: "Bu profesyonel hakkında bilgi eklenmemiş.",
    noEducation: "Eğitim bilgisi eklenmemiş.",
    noExperience: "Profesyonel deneyim eklenmemiş.",
    noSkills: "Beceri eklenmemiş.",
    noLinks: "Bağlantı eklenmemiş.",
    verificationTitle: "Profesyonel doğrulama",
    verificationLevel: "Doğrulama seviyesi",
    verificationStatus: "Doğrulama durumu",
    notVerified: "Henüz doğrulanmadı.",
  },

  ar: {
    back: "العودة إلى الأشخاص",
    loading: "جارٍ تحميل الملف الشخصي...",
    error: "تعذر تحميل الملف الشخصي.",
    notFound: "لم يتم العثور على الملف المهني.",
    about: "نبذة",
    roles: "الأدوار المهنية",
    skills: "المهارات",
    education: "التعليم",
    experience: "الخبرة المهنية",
    links: "الروابط",
    professional: "الملف المهني",
    verified: "موثّق",
    pending: "قيد المراجعة",
    rejected: "مرفوض",
    suspended: "معلّق",
    basic: "المستوى الأساسي",
    professionalLevel: "المستوى المهني",
    expert: "مستوى الخبير",
    years: "سنوات الخبرة",
    current: "حالي",
    noBio: "لم تتم إضافة معلومات عن هذا المحترف.",
    noEducation: "لم تتم إضافة معلومات تعليمية.",
    noExperience: "لم تتم إضافة خبرة مهنية.",
    noSkills: "لم تتم إضافة مهارات.",
    noLinks: "لم تتم إضافة روابط.",
    verificationTitle: "التحقق المهني",
    verificationLevel: "مستوى التحقق",
    verificationStatus: "حالة التحقق",
    notVerified: "لم يتم التحقق منه بعد.",
  },
};

function getVerificationStatusLabel(
  status: ProfessionalProfile["verificationStatus"],
  t: (typeof content)[Locale]
) {
  switch (status) {
    case "VERIFIED":
      return t.verified;
    case "PENDING":
      return t.pending;
    case "REJECTED":
      return t.rejected;
    case "SUSPENDED":
      return t.suspended;
    default:
      return t.notVerified;
  }
}

function getVerificationLevelLabel(
  level: ProfessionalProfile["verificationLevel"],
  t: (typeof content)[Locale]
) {
  switch (level) {
    case "EXPERT":
      return t.expert;
    case "PROFESSIONAL":
      return t.professionalLevel;
    case "BASIC":
      return t.basic;
    default:
      return "—";
  }
}

export default function PublicProfilePage({
  params,
}: {
  params: Promise<{
    locale: string;
    username: string;
  }>;
}) {
  const [profile, setProfile] = useState<PublicProfile | null>(null);
  const [locale, setLocale] = useState<Locale>("en");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;

    async function loadProfile() {
      try {
        const resolvedParams = await params;

        const rawLocale = resolvedParams.locale;
        const rawUsername = resolvedParams.username;

        const currentLocale: Locale =
          rawLocale === "fa" ||
          rawLocale === "en" ||
          rawLocale === "tr" ||
          rawLocale === "ar"
            ? rawLocale
            : "en";

        if (!cancelled) {
          setLocale(currentLocale);
        }

        const username = decodeURIComponent(
          rawUsername
        ).trim();

        const response = await fetch(
          "/api/people/" +
            encodeURIComponent(username),
          {
            cache: "no-store",
          }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(
            data?.error ||
              content[currentLocale].notFound
          );
        }

        if (!cancelled) {
          setProfile(data.profile);
        }
      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof Error
              ? err.message
              : content[locale].error
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadProfile();

    return () => {
      cancelled = true;
    };
  }, [params]);

  const t = content[locale];

  if (loading) {
    return (
      <main className="page">
        <div className="container">
          <div className="card loading-card">
            {t.loading}
          </div>
        </div>

        <style jsx>{`
          .loading-card {
            margin-top: 32px;
            padding: 32px;
            text-align: center;
            color: #666;
          }
        `}</style>
      </main>
    );
  }

  if (error || !profile) {
    return (
      <main className="page">
        <div className="container">
          <div className="card error-card">
            <h1>{t.notFound}</h1>
            <p>{error || t.error}</p>

            <a
              href={"/" + locale + "/people"}
              className="back-button"
            >
              {locale === "fa" || locale === "ar" ? (
                <ArrowRight size={18} />
              ) : (
                <ArrowLeft size={18} />
              )}

              <span>{t.back}</span>
            </a>
          </div>
        </div>

        <style jsx>{`
          .error-card {
            margin-top: 32px;
            padding: 40px;
            text-align: center;
          }

          .error-card h1 {
            margin: 0 0 10px;
          }

          .error-card p {
            margin: 0 0 24px;
            color: #666;
          }

          .back-button {
            display: inline-flex;
            align-items: center;
            gap: 8px;
            text-decoration: none;
            color: inherit;
            font-weight: 600;
          }
        `}</style>
      </main>
    );
  }

  const profileData = profile.profile;
  const professional = profile.professionalProfile;

  const fullName =
    profileData?.displayName ||
    [
      profileData?.firstName,
      profileData?.lastName,
    ]
      .filter(Boolean)
      .join(" ") ||
    profileData?.username ||
    "Professional";

  const verified =
    professional?.verificationStatus === "VERIFIED" ||
    Boolean(professional?.verifiedAt);

  const primaryRole =
    professional?.roles?.find(
      (item) => item.isPrimary
    )?.role ||
    professional?.roles?.[0]?.role;

  const roleTitle = primaryRole
    ? roleLabels[locale][primaryRole]
    : professional?.professionalTitle || "";

  const location = [
    profileData?.city,
    profileData?.country,
  ]
    .filter(Boolean)
    .join(", ");

  return (
    <main className="page">
      <div className="container">
        <a
          href={"/" + locale + "/people"}
          className="back-link"
        >
          {locale === "fa" || locale === "ar" ? (
            <ArrowRight size={18} />
          ) : (
            <ArrowLeft size={18} />
          )}

          <span>{t.back}</span>
        </a>

        <section className="hero-card">
          <div className="hero-main">
            <div className="avatar">
              {profileData?.avatarUrl ? (
                <img
                  src={profileData.avatarUrl}
                  alt={fullName}
                />
              ) : (
                <span>
                  {fullName.charAt(0).toUpperCase()}
                </span>
              )}
            </div>

            <div className="hero-info">
              <div className="name-row">
                <h1>{fullName}</h1>

                {verified && (
                  <span
                    className="verified-badge"
                    title={t.verified}
                  >
                    <CheckCircle2 size={18} />
                    {t.verified}
                  </span>
                )}
              </div>

              {roleTitle && (
                <p className="professional-title">
                  {roleTitle}
                </p>
              )}

              {profileData?.headline && (
                <p className="headline">
                  {profileData.headline}
                </p>
              )}

              {location && (
                <p className="location">
                  {location}
                </p>
              )}

              {professional?.yearsOfExperience !==
                null &&
                professional?.yearsOfExperience !==
                  undefined && (
                  <p className="experience-summary">
                    {professional.yearsOfExperience}{" "}
                    {t.years}
                  </p>
                )}
            </div>
          </div>

          {professional?.verificationLevel && (
            <div className="level-badge">
              {getVerificationLevelLabel(
                professional.verificationLevel,
                t
              )}
            </div>
          )}
        </section>

        <div className="content-grid">
          <div className="main-column">
            <section className="card">
              <h2>{t.about}</h2>

              <p className="about-text">
                {professional?.summary ||
                  profileData?.bio ||
                  t.noBio}
              </p>
            </section>

            <section className="card">
              <h2>{t.roles}</h2>

              {professional?.roles?.length ? (
                <div className="tag-list">
                  {professional.roles.map((item) => (
                    <span
                      className={
                        item.isPrimary
                          ? "tag primary-tag"
                          : "tag"
                      }
                      key={item.role}
                    >
                      {roleLabels[locale][item.role]}
                    </span>
                  ))}
                </div>
              ) : (
                <p className="empty-text">
                  {t.noSkills}
                </p>
              )}
            </section>

            <section className="card">
              <h2>{t.skills}</h2>

              {professional?.skills?.length ? (
                <div className="skills-list">
                  {professional.skills.map(
                    (skill) => (
                      <div
                        className="skill-item"
                        key={skill.name}
                      >
                        <div className="skill-top">
                          <span>
                            {skill.name}
                          </span>

                          {skill.level !== null && (
                            <span>
                              {skill.level}/5
                            </span>
                          )}
                        </div>

                        {skill.level !== null && (
                          <div className="skill-bar">
                            <span
                              style={{
                                width:
                                  Math.min(
                                    Math.max(
                                      skill.level,
                                      0
                                    ),
                                    5
                                  ) *
                                    20 +
                                  "%",
                              }}
                            />
                          </div>
                        )}
                      </div>
                    )
                  )}
                </div>
              ) : (
                <p className="empty-text">
                  {t.noSkills}
                </p>
              )}
            </section>

            <section className="card">
              <h2>{t.education}</h2>

              {professional?.educations?.length ? (
                <div className="timeline">
                  {professional.educations.map(
                    (education, index) => (
                      <div
                        className="timeline-item"
                        key={
                          education.institution +
                          "-" +
                          index
                        }
                      >
                        <div className="timeline-dot" />

                        <div>
                          <h3>
                            {education.institution}
                          </h3>

                          {(education.degree ||
                            education.field) && (
                            <p className="muted">
                              {[
                                education.degree,
                                education.field,
                              ]
                                .filter(Boolean)
                                .join(" · ")}
                            </p>
                          )}

                          {(education.startYear ||
                            education.endYear) && (
                            <p className="muted">
                              {[
                                education.startYear,
                                education.endYear,
                              ]
                                .filter(Boolean)
                                .join(" – ")}
                            </p>
                          )}

                          {education.description && (
                            <p>
                              {
                                education.description
                              }
                            </p>
                          )}
                        </div>
                      </div>
                    )
                  )}
                </div>
              ) : (
                <p className="empty-text">
                  {t.noEducation}
                </p>
              )}
            </section>

            <section className="card">
              <h2>{t.experience}</h2>

              {professional?.experiences?.length ? (
                <div className="timeline">
                  {professional.experiences.map(
                    (experience, index) => (
                      <div
                        className="timeline-item"
                        key={
                          experience.organization +
                          "-" +
                          index
                        }
                      >
                        <div className="timeline-dot" />

                        <div>
                          <h3>
                            {experience.position ||
                              experience.organization}
                          </h3>

                          {experience.position && (
                            <p className="muted">
                              {
                                experience.organization
                              }
                            </p>
                          )}

                          {experience.location && (
                            <p className="muted">
                              {
                                experience.location
                              }
                            </p>
                          )}

                          <p className="muted">
                            {experience.startDate
                              ? new Date(
                                  experience.startDate
                                ).getFullYear()
                              : ""}
                            {" – "}
                            {experience.isCurrent
                              ? t.current
                              : experience.endDate
                                ? new Date(
                                    experience.endDate
                                  ).getFullYear()
                                : ""}
                          </p>

                          {experience.description && (
                            <p>
                              {
                                experience.description
                              }
                            </p>
                          )}
                        </div>
                      </div>
                    )
                  )}
                </div>
              ) : (
                <p className="empty-text">
                  {t.noExperience}
                </p>
              )}
            </section>

            <section className="card">
              <h2>{t.links}</h2>

              {professional?.links?.length ? (
                <div className="links-list">
                  {professional.links.map(
                    (link) => (
                      <a
                        href={link.url}
                        target="_blank"
                        rel="noreferrer"
                        key={
                          link.label + link.url
                        }
                        className="profile-link"
                      >
                        <span>
                          {link.label}
                        </span>

                        <ExternalLink
                          size={16}
                        />
                      </a>
                    )
                  )}
                </div>
              ) : (
                <p className="empty-text">
                  {t.noLinks}
                </p>
              )}
            </section>
          </div>

          <aside className="side-column">
            <section className="card verification-card">
              <div className="verification-icon">
                <CheckCircle2 size={24} />
              </div>

              <h2>{t.verificationTitle}</h2>

              <div className="verification-row">
                <span>
                  {t.verificationStatus}
                </span>

                <strong>
                  {getVerificationStatusLabel(
                    professional?.verificationStatus ??
                      null,
                    t
                  )}
                </strong>
              </div>

              <div className="verification-row">
                <span>
                  {t.verificationLevel}
                </span>

                <strong>
                  {getVerificationLevelLabel(
                    professional?.verificationLevel ??
                      null,
                    t
                  )}
                </strong>
              </div>

              {verified && (
                <div className="verified-message">
                  <CheckCircle2 size={16} />
                  <span>{t.verified}</span>
                </div>
              )}
            </section>

            {profileData?.website && (
              <section className="card">
                <h2>{t.links}</h2>

                <a
                  href={profileData.website}
                  target="_blank"
                  rel="noreferrer"
                  className="profile-link"
                >
                  <span>
                    {profileData.website}
                  </span>

                  <ExternalLink size={16} />
                </a>
              </section>
            )}
          </aside>
        </div>
      </div>

      <style jsx>{`
        .back-link {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          margin: 24px 0 18px;
          color: #555;
          text-decoration: none;
          font-weight: 600;
        }

        .back-link:hover {
          color: #111;
        }

        .hero-card {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 24px;
          padding: 32px;
          border: 1px solid #e8e8e8;
          border-radius: 24px;
          background: #fff;
          box-shadow: 0 12px 35px rgba(0, 0, 0, 0.05);
        }

        .hero-main {
          display: flex;
          align-items: center;
          gap: 22px;
          min-width: 0;
        }

        .avatar {
          width: 112px;
          height: 112px;
          flex: 0 0 112px;
          overflow: hidden;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 50%;
          background: #111;
          color: #fff;
          font-size: 42px;
          font-weight: 700;
        }

        .avatar img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .hero-info {
          min-width: 0;
        }

        .name-row {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 10px;
        }

        .name-row h1 {
          margin: 0;
          font-size: 32px;
          line-height: 1.2;
        }

        .verified-badge {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          padding: 6px 10px;
          border-radius: 999px;
          background: #edf8f0;
          color: #23863d;
          font-size: 13px;
          font-weight: 700;
        }

        .professional-title {
          margin: 10px 0 0;
          font-size: 18px;
          font-weight: 700;
          color: #333;
        }

        .headline {
          margin: 7px 0 0;
          color: #666;
        }

        .location,
        .experience-summary {
          margin: 7px 0 0;
          color: #777;
          font-size: 14px;
        }

        .level-badge {
          flex: 0 0 auto;
          padding: 10px 14px;
          border: 1px solid #ddd;
          border-radius: 999px;
          background: #fafafa;
          font-size: 13px;
          font-weight: 700;
          color: #333;
        }

        .content-grid {
          display: grid;
          grid-template-columns: minmax(0, 1fr) 320px;
          gap: 22px;
          margin-top: 22px;
        }

        .main-column,
        .side-column {
          display: flex;
          flex-direction: column;
          gap: 22px;
        }

        .card {
          padding: 26px;
          border: 1px solid #e8e8e8;
          border-radius: 20px;
          background: #fff;
          box-shadow: 0 8px 25px rgba(0, 0, 0, 0.035);
        }

        .card h2 {
          margin: 0 0 18px;
          font-size: 20px;
        }

        .about-text {
          margin: 0;
          color: #555;
          line-height: 1.9;
          white-space: pre-wrap;
        }

        .tag-list {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }

        .tag {
          padding: 8px 12px;
          border: 1px solid #ddd;
          border-radius: 999px;
          background: #fafafa;
          color: #444;
          font-size: 14px;
        }

        .primary-tag {
          border-color: #222;
          background: #222;
          color: #fff;
        }

        .skills-list {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .skill-item {
          display: flex;
          flex-direction: column;
          gap: 7px;
        }

        .skill-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          font-size: 14px;
        }

        .skill-bar {
          height: 7px;
          overflow: hidden;
          border-radius: 999px;
          background: #eee;
        }

        .skill-bar span {
          display: block;
          height: 100%;
          border-radius: inherit;
          background: #222;
        }

        .timeline {
          display: flex;
          flex-direction: column;
          gap: 22px;
        }

        .timeline-item {
          position: relative;
          display: grid;
          grid-template-columns: 14px minmax(0, 1fr);
          gap: 14px;
        }

        .timeline-dot {
          width: 10px;
          height: 10px;
          margin-top: 6px;
          border-radius: 50%;
          background: #222;
        }

        .timeline-item h3 {
          margin: 0 0 5px;
          font-size: 16px;
        }

        .timeline-item p {
          margin: 7px 0 0;
          color: #555;
          line-height: 1.7;
        }

        .muted {
          color: #777 !important;
          font-size: 14px;
        }

        .empty-text {
          margin: 0;
          color: #888;
        }

        .links-list {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .profile-link {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          padding: 12px 14px;
          border: 1px solid #e4e4e4;
          border-radius: 12px;
          color: #222;
          text-decoration: none;
          transition:
            background 0.2s ease,
            border-color 0.2s ease;
        }

        .profile-link:hover {
          background: #f8f8f8;
          border-color: #ccc;
        }

        .verification-card {
          position: sticky;
          top: 20px;
        }

        .verification-icon {
          width: 48px;
          height: 48px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 14px;
          border-radius: 14px;
          background: #edf8f0;
          color: #23863d;
        }

        .verification-row {
          display: flex;
          flex-direction: column;
          gap: 5px;
          padding: 13px 0;
          border-top: 1px solid #eee;
        }

        .verification-row span {
          color: #777;
          font-size: 13px;
        }

        .verification-row strong {
          color: #222;
          font-size: 15px;
        }

        .verified-message {
          display: flex;
          align-items: center;
          gap: 7px;
          margin-top: 14px;
          padding: 11px 12px;
          border-radius: 12px;
          background: #edf8f0;
          color: #23863d;
          font-size: 14px;
          font-weight: 700;
        }

        @media (max-width: 900px) {
          .content-grid {
            grid-template-columns: 1fr;
          }

          .verification-card {
            position: static;
          }
        }

        @media (max-width: 650px) {
          .hero-card {
            flex-direction: column;
            align-items: flex-start;
            padding: 22px;
          }

          .hero-main {
            align-items: flex-start;
          }

          .avatar {
            width: 82px;
            height: 82px;
            flex-basis: 82px;
            font-size: 30px;
          }

          .name-row h1 {
            font-size: 25px;
          }

          .card {
            padding: 20px;
          }
        }
      `}</style>
    </main>
  );
}
