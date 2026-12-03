
"use client";

import {
  Search,
  Users,
  UserPlus,
  BadgeCheck,
  SlidersHorizontal,
  Award,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";

type Locale = "fa" | "en" | "tr" | "ar";

type Person = {
  id: string;
  createdAt?: string;
  profile: {
    username: string | null;
    displayName: string | null;
    firstName: string | null;
    lastName: string | null;
    avatarUrl: string | null;
    headline: string | null;
    country: string | null;
    city: string | null;
  } | null;
  professionalProfile: {
    professionalTitle: string | null;
    yearsOfExperience: number | null;
    verificationStatus: string;
    verificationLevel: string | null;
    roles: {
      role: string;
      isPrimary: boolean;
    }[];
    skills: {
      name: string;
      level: number | null;
    }[];
  } | null;
};

const translations: Record<
  Locale,
  {
    eyebrow: string;
    title: string;
    description: string;
    searchPlaceholder: string;
    findPeople: string;
    noPeople: string;
    loading: string;
    verified: string;
    experience: string;
    viewProfile: string;
    noResults: string;
    allRoles: string;
    verifiedOnly: string;
    allPeople: string;
    filters: string;
    level: string;
    allLevels: string;
    sort: string;
    newest: string;
    experienceHigh: string;
    experienceLow: string;
    professionalLevel: string;
    basic: string;
    professional: string;
    expert: string;
    pending: string;
    verification: string;
  }
> = {
  fa: {
    eyebrow: "افراد",
    title: "افرادی را پیدا کنید که می‌توانند ایده بعدی شما را بسازند.",
    description:
      "با معماران، طراحان، مهندسان، پژوهشگران، دانشجویان و متخصصان خلاق ارتباط برقرار کنید.",
    searchPlaceholder: "جستجوی افراد، مهارت‌ها یا حوزه‌های تخصصی...",
    findPeople: "پیدا کردن افراد",
    noPeople: "هنوز پروفایل حرفه‌ای ثبت نشده است.",
    loading: "در حال بارگذاری...",
    verified: "تأییدشده",
    experience: "سال تجربه",
    viewProfile: "مشاهده پروفایل",
    noResults: "نتیجه‌ای پیدا نشد.",
    allRoles: "همه تخصص‌ها",
    verifiedOnly: "فقط تأییدشده‌ها",
    allPeople: "همه افراد",
    filters: "فیلترها",
    level: "سطح حرفه‌ای",
    allLevels: "همه سطوح",
    sort: "مرتب‌سازی",
    newest: "جدیدترین",
    experienceHigh: "بیشترین تجربه",
    experienceLow: "کمترین تجربه",
    professionalLevel: "سطح حرفه‌ای",
    basic: "پایه",
    professional: "حرفه‌ای",
    expert: "متخصص",
    pending: "در انتظار تأیید",
    verification: "وضعیت تأیید",
  },

  en: {
    eyebrow: "PEOPLE",
    title: "Find the people who can build the next idea with you.",
    description:
      "Connect with architects, designers, engineers, researchers, students and creative professionals.",
    searchPlaceholder: "Search people, skills or disciplines...",
    findPeople: "Find people",
    noPeople: "No professional profiles have been created yet.",
    loading: "Loading...",
    verified: "Verified",
    experience: "years experience",
    viewProfile: "View profile",
    noResults: "No results found.",
    allRoles: "All disciplines",
    verifiedOnly: "Verified only",
    allPeople: "All people",
    filters: "Filters",
    level: "Professional level",
    allLevels: "All levels",
    sort: "Sort",
    newest: "Newest",
    experienceHigh: "Most experience",
    experienceLow: "Least experience",
    professionalLevel: "Professional level",
    basic: "Basic",
    professional: "Professional",
    expert: "Expert",
    pending: "Pending verification",
    verification: "Verification",
  },

  tr: {
    eyebrow: "KİŞİLER",
    title: "Bir sonraki fikrinizi birlikte hayata geçirecek kişileri bulun.",
    description:
      "Mimarlar, tasarımcılar, mühendisler, araştırmacılar, öğrenciler ve yaratıcı profesyonellerle bağlantı kurun.",
    searchPlaceholder: "Kişi, beceri veya uzmanlık alanı ara...",
    findPeople: "Kişileri bul",
    noPeople: "Henüz profesyonel profil oluşturulmadı.",
    loading: "Yükleniyor...",
    verified: "Doğrulanmış",
    experience: "yıl deneyim",
    viewProfile: "Profili görüntüle",
    noResults: "Sonuç bulunamadı.",
    allRoles: "Tüm uzmanlıklar",
    verifiedOnly: "Sadece doğrulanmışlar",
    allPeople: "Tüm kişiler",
    filters: "Filtreler",
    level: "Profesyonel seviye",
    allLevels: "Tüm seviyeler",
    sort: "Sıralama",
    newest: "En yeni",
    experienceHigh: "En fazla deneyim",
    experienceLow: "En az deneyim",
    professionalLevel: "Profesyonel seviye",
    basic: "Temel",
    professional: "Profesyonel",
    expert: "Uzman",
    pending: "Doğrulama bekliyor",
    verification: "Doğrulama",
  },

  ar: {
    eyebrow: "الأشخاص",
    title: "اعثر على الأشخاص الذين يمكنهم بناء فكرتك القادمة معك.",
    description:
      "تواصل مع المهندسين المعماريين والمصممين والمهندسين والباحثين والطلاب والمحترفين المبدعين.",
    searchPlaceholder: "ابحث عن الأشخاص أو المهارات أو التخصصات...",
    findPeople: "العثور على الأشخاص",
    noPeople: "لم يتم إنشاء أي ملف مهني بعد.",
    loading: "جارٍ التحميل...",
    verified: "موثّق",
    experience: "سنوات خبرة",
    viewProfile: "عرض الملف الشخصي",
    noResults: "لم يتم العثور على نتائج.",
    allRoles: "جميع التخصصات",
    verifiedOnly: "الموثقون فقط",
    allPeople: "جميع الأشخاص",
    filters: "الفلاتر",
    level: "المستوى المهني",
    allLevels: "جميع المستويات",
    sort: "ترتيب",
    newest: "الأحدث",
    experienceHigh: "الأكثر خبرة",
    experienceLow: "الأقل خبرة",
    professionalLevel: "المستوى المهني",
    basic: "أساسي",
    professional: "محترف",
    expert: "خبير",
    pending: "بانتظار التحقق",
    verification: "حالة التحقق",
  },
};

const roleLabels: Record<string, Record<Locale, string>> = {
  ARCHITECT: {
    fa: "معمار",
    en: "Architect",
    tr: "Mimar",
    ar: "معماري",
  },
  URBAN_DESIGNER: {
    fa: "طراح شهری",
    en: "Urban Designer",
    tr: "Kentsel Tasarımcı",
    ar: "مصمم حضري",
  },
  URBAN_PLANNER: {
    fa: "شهرساز",
    en: "Urban Planner",
    tr: "Şehir Plancısı",
    ar: "مخطط حضري",
  },
  LANDSCAPE_ARCHITECT: {
    fa: "معمار منظر",
    en: "Landscape Architect",
    tr: "Peyzaj Mimarı",
    ar: "مهندس تنسيق مواقع",
  },
  INTERIOR_DESIGNER: {
    fa: "طراح داخلی",
    en: "Interior Designer",
    tr: "İç Mimar",
    ar: "مصمم داخلي",
  },
  STRUCTURAL_ENGINEER: {
    fa: "مهندس سازه",
    en: "Structural Engineer",
    tr: "Yapı Mühendisi",
    ar: "مهندس إنشائي",
  },
  BIM_SPECIALIST: {
    fa: "متخصص BIM",
    en: "BIM Specialist",
    tr: "BIM Uzmanı",
    ar: "متخصص BIM",
  },
  RESEARCHER: {
    fa: "پژوهشگر",
    en: "Researcher",
    tr: "Araştırmacı",
    ar: "باحث",
  },
  ACADEMIC: {
    fa: "پژوهشگر دانشگاهی",
    en: "Academic",
    tr: "Akademisyen",
    ar: "أكاديمي",
  },
  STUDENT: {
    fa: "دانشجو",
    en: "Student",
    tr: "Öğrenci",
    ar: "طالب",
  },
  ORGANIZER: {
    fa: "برگزارکننده",
    en: "Organizer",
    tr: "Organizatör",
    ar: "منظم",
  },
  JURY: {
    fa: "داور",
    en: "Jury",
    tr: "Jüri",
    ar: "محكّم",
  },
  OTHER: {
    fa: "متخصص",
    en: "Professional",
    tr: "Profesyonel",
    ar: "محترف",
  },
};

const roleOptions = [
  "ARCHITECT",
  "URBAN_DESIGNER",
  "URBAN_PLANNER",
  "LANDSCAPE_ARCHITECT",
  "INTERIOR_DESIGNER",
  "STRUCTURAL_ENGINEER",
  "BIM_SPECIALIST",
  "RESEARCHER",
  "ACADEMIC",
  "STUDENT",
  "ORGANIZER",
  "JURY",
  "OTHER",
];

const levelRank: Record<string, number> = {
  EXPERT: 3,
  PROFESSIONAL: 2,
  BASIC: 1,
};

export default function PeoplePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const [locale, setLocale] = useState<Locale>("fa");
  const [people, setPeople] = useState<Person[]>([]);
  const [search, setSearch] = useState("");
  const [role, setRole] = useState("");
  const [level, setLevel] = useState("");
  const [verified, setVerified] = useState(false);
  const [sort, setSort] = useState("level");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    params.then(({ locale: rawLocale }) => {
      const validLocale: Locale =
        rawLocale === "en" ||
        rawLocale === "tr" ||
        rawLocale === "ar" ||
        rawLocale === "fa"
          ? rawLocale
          : "fa";

      setLocale(validLocale);
    });
  }, [params]);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      loadPeople();
    }, 250);

    return () => {
      window.clearTimeout(timer);
    };

    async function loadPeople() {
      try {
        setLoading(true);

        const query = new URLSearchParams();

        if (search.trim()) {
          query.set("search", search.trim());
        }

        if (role) {
          query.set("role", role);
        }

        if (verified) {
          query.set("verified", "true");
        }

        const queryString = query.toString();

        const apiUrl = queryString
          ? "/api/people?" + queryString
          : "/api/people";

        const response = await fetch(apiUrl, {
          cache: "no-store",
        });

        const data = await response.json();

        if (response.ok && Array.isArray(data.people)) {
          setPeople(data.people);
        } else {
          setPeople([]);
        }
      } catch (error) {
        console.error("PEOPLE_PAGE_ERROR", error);
        setPeople([]);
      } finally {
        setLoading(false);
      }
    }
  }, [search, role, verified]);

  const t = translations[locale];
  const isRTL = locale === "fa" || locale === "ar";

  const visiblePeople = useMemo(() => {
    let result = [...people];

    if (level) {
      result = result.filter(
        (person) =>
          person.professionalProfile?.verificationLevel === level
      );
    }

    result.sort((a, b) => {
      const aProfile = a.professionalProfile;
      const bProfile = b.professionalProfile;

      if (sort === "level") {
        const levelDifference =
          (levelRank[bProfile?.verificationLevel ?? ""] ?? 0) -
          (levelRank[aProfile?.verificationLevel ?? ""] ?? 0);

        if (levelDifference !== 0) {
          return levelDifference;
        }

        const verifiedDifference =
          (bProfile?.verificationStatus === "VERIFIED" ? 1 : 0) -
          (aProfile?.verificationStatus === "VERIFIED" ? 1 : 0);

        if (verifiedDifference !== 0) {
          return verifiedDifference;
        }

        return (
          (bProfile?.yearsOfExperience ?? 0) -
          (aProfile?.yearsOfExperience ?? 0)
        );
      }

      if (sort === "experience-high") {
        return (
          (bProfile?.yearsOfExperience ?? 0) -
          (aProfile?.yearsOfExperience ?? 0)
        );
      }

      if (sort === "experience-low") {
        return (
          (aProfile?.yearsOfExperience ?? 0) -
          (bProfile?.yearsOfExperience ?? 0)
        );
      }

      if (sort === "verified") {
        const verifiedDifference =
          (bProfile?.verificationStatus === "VERIFIED" ? 1 : 0) -
          (aProfile?.verificationStatus === "VERIFIED" ? 1 : 0);

        if (verifiedDifference !== 0) {
          return verifiedDifference;
        }

        return (
          (levelRank[bProfile?.verificationLevel ?? ""] ?? 0) -
          (levelRank[aProfile?.verificationLevel ?? ""] ?? 0)
        );
      }

      if (sort === "newest") {
        const aDate = a.createdAt
          ? new Date(a.createdAt).getTime()
          : 0;

        const bDate = b.createdAt
          ? new Date(b.createdAt).getTime()
          : 0;

        return bDate - aDate;
      }

      return 0;
    });

    return result;
  }, [people, level, sort]);

  function getPersonName(person: Person) {
    const profile = person.profile;

    if (!profile) {
      return "ARCH.WORLD";
    }

    return (
      profile.displayName ||
      [profile.firstName, profile.lastName]
        .filter(Boolean)
        .join(" ") ||
      profile.username ||
      "ARCH.WORLD"
    );
  }

  function getInitials(person: Person) {
    const name = getPersonName(person)
      .split(" ")
      .filter(Boolean);

    return (
      name
        .slice(0, 2)
        .map((item) => item[0])
        .join("")
        .toUpperCase() || "A"
    );
  }

  function getRole(person: Person) {
    const primaryRole =
      person.professionalProfile?.roles.find(
        (item) => item.isPrimary
      )?.role ??
      person.professionalProfile?.roles[0]?.role;

    if (!primaryRole) {
      return (
        person.professionalProfile?.professionalTitle ??
        ""
      );
    }

    return roleLabels[primaryRole]?.[locale] ?? primaryRole;
  }

  function getLocation(person: Person) {
    return [person.profile?.city, person.profile?.country]
      .filter(Boolean)
      .join("، ");
  }

  function getLevelLabel(person: Person) {
    const currentLevel =
      person.professionalProfile?.verificationLevel;

    if (currentLevel === "EXPERT") {
      return t.expert;
    }

    if (currentLevel === "PROFESSIONAL") {
      return t.professional;
    }

    return t.basic;
  }

  function clearFilters() {
    setSearch("");
    setRole("");
    setLevel("");
    setVerified(false);
    setSort("level");
  }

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

        <div className="platform-search">
          <Search size={20} />

          <input
            type="search"
            value={search}
            onChange={(event) =>
              setSearch(event.target.value)
            }
            placeholder={t.searchPlaceholder}
            aria-label={t.searchPlaceholder}
          />
        </div>
      </section>

      <section className="people-filters">
        <div className="filter-title">
          <SlidersHorizontal size={18} />
          <span>{t.filters}</span>
        </div>

        <select
          value={role}
          onChange={(event) =>
            setRole(event.target.value)
          }
          aria-label={t.allRoles}
        >
          <option value="">{t.allRoles}</option>

          {roleOptions.map((item) => (
            <option key={item} value={item}>
              {roleLabels[item]?.[locale] ?? item}
            </option>
          ))}
        </select>

        <select
          value={level}
          onChange={(event) =>
            setLevel(event.target.value)
          }
          aria-label={t.level}
        >
          <option value="">{t.allLevels}</option>
          <option value="EXPERT">{t.expert}</option>
          <option value="PROFESSIONAL">
            {t.professional}
          </option>
          <option value="BASIC">{t.basic}</option>
        </select>

        <select
          value={sort}
          onChange={(event) =>
            setSort(event.target.value)
          }
          aria-label={t.sort}
        >
          <option value="level">
            {t.professionalLevel}
          </option>

          <option value="verified">
            {t.verification}
          </option>

          <option value="experience-high">
            {t.experienceHigh}
          </option>

          <option value="experience-low">
            {t.experienceLow}
          </option>

          <option value="newest">
            {t.newest}
          </option>
        </select>

        <label className="verified-filter">
          <input
            type="checkbox"
            checked={verified}
            onChange={(event) =>
              setVerified(event.target.checked)
            }
          />

          <span>{t.verifiedOnly}</span>
        </label>

        {(search ||
          role ||
          level ||
          verified ||
          sort !== "level") && (
          <button
            type="button"
            className="clear-filter"
            onClick={clearFilters}
          >
            {t.allPeople}
          </button>
        )}
      </section>

      <section className="platform-grid">
        {loading ? (
          <div className="person-card">
            <div className="avatar">
              <Users size={24} />
            </div>

            <p>{t.loading}</p>
          </div>
        ) : visiblePeople.length === 0 ? (
          <div className="person-card">
            <div className="avatar">
              <Search size={24} />
            </div>

            <h2>
              {people.length === 0
                ? t.noPeople
                : t.noResults}
            </h2>
          </div>
        ) : (
          visiblePeople.map((person) => {
            const name = getPersonName(person);
            const roleName = getRole(person);
            const location = getLocation(person);
            const username = person.profile?.username;

            const isVerified =
              person.professionalProfile
                ?.verificationStatus === "VERIFIED";

            const levelName = getLevelLabel(person);

            const levelCode =
              person.professionalProfile
                ?.verificationLevel ?? "BASIC";

            return (
              <article
                className={
                  "person-card level-" +
                  levelCode.toLowerCase()
                }
                key={person.id}
              >
                <div className="avatar">
                  {person.profile?.avatarUrl ? (
                    <img
                      src={person.profile.avatarUrl}
                      alt={name}
                    />
                  ) : (
                    getInitials(person)
                  )}
                </div>

                <h2>{name}</h2>

                {roleName && <p>{roleName}</p>}

                {person.profile?.headline && (
                  <p className="person-headline">
                    {person.profile.headline}
                  </p>
                )}

                {location && (
                  <p className="person-location">
                    {location}
                  </p>
                )}

                <div className="person-badges">
                  <div className="level-badge">
                    <Award size={14} />
                    {levelName}
                  </div>

                  {isVerified && (
                    <div className="verified">
                      <BadgeCheck size={14} />
                      {t.verified}
                    </div>
                  )}
                </div>

                {!isVerified &&
                  person.professionalProfile && (
                    <div className="pending-badge">
                      {t.pending}
                    </div>
                  )}

                {person.professionalProfile
                  ?.yearsOfExperience !== null &&
                  person.professionalProfile
                    ?.yearsOfExperience !== undefined && (
                    <div className="experience">
                      <strong>
                        {
                          person.professionalProfile
                            .yearsOfExperience
                        }
                      </strong>

                      <span>{t.experience}</span>
                    </div>
                  )}

                <div className="person-skills">
                  {person.professionalProfile?.skills
                    .slice(0, 4)
                    .map((skill) => (
                      <span
                        className="skill"
                        key={skill.name}
                      >
                        {skill.name}
                      </span>
                    ))}
                </div>

                {username ? (
                  <a
                    className="person-link"
                    href={
                      "/" +
                      locale +
                      "/people/" +
                      encodeURIComponent(username)
                    }
                  >
                    <UserPlus size={16} />
                    {t.viewProfile}
                  </a>
                ) : (
                  <button type="button" disabled>
                    <UserPlus size={16} />
                    {t.findPeople}
                  </button>
                )}
              </article>
            );
          })
        )}
      </section>

      <style jsx>{`
        .people-filters {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 10px;
          margin: 0 auto 28px;
          max-width: 1240px;
          padding: 14px 16px;
          border: 1px solid rgba(0, 0, 0, 0.08);
          border-radius: 16px;
          background: #fff;
        }

        .filter-title {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          color: #333;
          font-size: 14px;
          font-weight: 600;
          margin-inline-end: 6px;
        }

        .people-filters select {
          min-width: 180px;
          padding: 10px 12px;
          border: 1px solid #ddd;
          border-radius: 10px;
          background: #fff;
          color: #333;
          font-family: inherit;
          font-size: 13px;
          outline: none;
        }

        .people-filters select:focus {
          border-color: #999;
        }

        .verified-filter {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          padding: 9px 12px;
          border-radius: 10px;
          background: #f6f6f6;
          color: #444;
          font-size: 13px;
          cursor: pointer;
        }

        .verified-filter input {
          width: 15px;
          height: 15px;
          accent-color: #111;
        }

        .clear-filter {
          border: 0;
          padding: 10px 13px;
          border-radius: 10px;
          background: #111;
          color: #fff;
          font-family: inherit;
          font-size: 13px;
          cursor: pointer;
        }

        .person-card {
          position: relative;
        }

        .person-headline {
          margin-top: -4px;
          color: #555;
          font-size: 14px;
        }

        .person-location {
          color: #888;
          font-size: 13px;
        }

        .person-badges {
          display: flex;
          align-items: center;
          justify-content: center;
          flex-wrap: wrap;
          gap: 6px;
          margin-top: 10px;
        }

        .level-badge,
        .verified,
        .pending-badge {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 5px;
          width: fit-content;
          padding: 5px 9px;
          border-radius: 999px;
          font-size: 11px;
          font-weight: 600;
        }

        .level-badge {
          background: #f1f1f1;
          color: #333;
        }

        .level-expert .level-badge {
          background: #f2eadb;
          color: #79591c;
        }

        .level-professional .level-badge {
          background: #edf2f7;
          color: #315d82;
        }

        .level-basic .level-badge {
          background: #f3f3f3;
          color: #666;
        }

        .verified {
          background: #eef8f0;
          color: #28733d;
        }

        .pending-badge {
          margin: 7px auto 0;
          background: #fff7e7;
          color: #8a641c;
        }

        .experience {
          display: flex;
          align-items: baseline;
          justify-content: center;
          gap: 6px;
          margin-top: 12px;
        }

        .experience strong {
          font-size: 20px;
        }

        .experience span {
          color: #777;
          font-size: 12px;
        }

        .person-skills {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 6px;
          margin-top: 13px;
        }

        .skill {
          padding: 5px 8px;
          border-radius: 999px;
          background: #f5f5f5;
          color: #555;
          font-size: 11px;
        }

        .person-link {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 7px;
          width: 100%;
          margin-top: 18px;
          padding: 11px 14px;
          border-radius: 10px;
          background: #111;
          color: #fff;
          text-decoration: none;
          font-size: 13px;
          transition: 0.2s;
        }

        .person-link:hover {
          opacity: 0.88;
        }

        .person-card button:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }

        .avatar img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        @media (max-width: 700px) {
          .people-filters {
            align-items: stretch;
            flex-direction: column;
          }

          .filter-title {
            margin-inline-end: 0;
          }

          .people-filters select,
          .verified-filter,
          .clear-filter {
            width: 100%;
          }
        }
      `}</style>
    </main>
  );
}
