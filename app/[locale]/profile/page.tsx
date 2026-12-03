"use client";

import { useEffect, useMemo, useState } from "react";

type Locale = "fa" | "en" | "tr" | "ar";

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

const roleCodes: RoleCode[] = [
  "ARCHITECT",
  "URBAN_DESIGNER",
  "URBAN_PLANNER",
  "LANDSCAPE_ARCHITECT",
  "INTERIOR_DESIGNER",
  "STRUCTURAL_ENGINEER",
  "BIM_SPECIALIST",
  "RESEARCHER",
  "ACADEMIC",
  "DEVELOPER",
  "ENGINEER",
  "PHOTOGRAPHER",
  "JOURNALIST",
  "DESIGNER",
  "STUDENT",
  "ORGANIZER",
  "JURY",
  "OTHER",
];

const content = {
  fa: {
    title: "پروفایل حرفه‌ای",
    subtitle: "هویت حرفه‌ای خود را در ARCH.WORLD بسازید.",
    firstName: "نام",
    lastName: "نام خانوادگی",
    username: "نام کاربری",
    usernamePlaceholder: "مثلاً hamzeh.shokrgozar",
    professionalTitle: "عنوان حرفه‌ای",
    titlePlaceholder: "مثلاً معمار و پژوهشگر",
    bio: "درباره من",
    bioPlaceholder:
      "درباره تخصص، تجربه و حوزه فعالیت خود بنویسید...",
    roles: "حوزه‌های تخصصی",
    experience: "سابقه فعالیت",
    years: "سال",
    skills: "مهارت‌ها",
    skillPlaceholder: "مثلاً طراحی شهری",
    add: "افزودن",
    education: "تحصیلات",
    institution: "دانشگاه / مؤسسه",
    degree: "مقطع",
    field: "رشته",
    links: "لینک‌های حرفه‌ای",
    website: "وب‌سایت",
    linkedin: "LinkedIn",
    instagram: "Instagram",
    verification: "اعتبار حرفه‌ای",
    verificationText:
      "اعتبار حرفه‌ای ARCH.WORLD بر اساس تکمیل پروفایل، اطلاعات حرفه‌ای، سابقه و وضعیت اعتبارسنجی شکل می‌گیرد.",
    save: "ذخیره پروفایل",
    saving: "در حال ذخیره...",
    saved: "پروفایل با موفقیت ذخیره شد",
    loading: "در حال بارگذاری پروفایل...",
    loginRequired:
      "برای مشاهده پروفایل ابتدا وارد حساب کاربری شوید.",
    error: "خطایی در پردازش درخواست رخ داد.",
    profileCompleteness: "تکمیل پروفایل",
    credibility: "اعتبار حرفه‌ای",
    credibilityPending: "در انتظار اعتبارسنجی",
    verified: "تأیید شده",
    pending: "در انتظار بررسی",
    notVerified: "تأیید نشده",
    basic: "پایه",
    professional: "حرفه‌ای",
    expert: "خبره",
    level: "سطح حرفه‌ای",
    trustSignals: "شاخص‌های اعتماد",
    identity: "هویت حرفه‌ای",
    experienceSignal: "سابقه فعالیت",
    skillsSignal: "مهارت‌ها",
    educationSignal: "تحصیلات",
    linksSignal: "حضور حرفه‌ای",
    complete: "کامل",
    incomplete: "ناقص",

    jury: "پروفایل داوری",
    juryDescription:
      "اگر در مسابقات معماری، شهرسازی یا طراحی به عنوان داور فعالیت می‌کنید، می‌توانید پروفایل داوری خود را فعال کنید.",
    juryJoin: "عضویت در شبکه داوران ARCH.WORLD",
    juryJoinDescription:
      "فعال‌سازی این گزینه به معنی تأیید داوری نیست. پروفایل شما پس از بررسی توسط ARCH.WORLD می‌تواند تأیید شود.",
    juryExpertise: "تخصص داوری",
    juryExpertisePlaceholder:
      "مثلاً معماری، طراحی شهری، معماری منظر...",
    juryBio: "معرفی حرفه‌ای برای داوری",
    juryBioPlaceholder:
      "درباره تجربه، حوزه‌های تخصصی و سابقه داوری خود بنویسید...",
    juryStatus: "وضعیت پروفایل داوری",
    juryVerified: "داور تأییدشده",
    juryPending: "در انتظار بررسی ARCH.WORLD",
    juryNotVerified: "هنوز تأیید نشده",
    juryNote:
      "وضعیت تأیید داور توسط ARCH.WORLD تعیین می‌شود و قابل تغییر توسط کاربر نیست.",

    rolesList: [
      "معمار",
      "طراح شهری",
      "شهرساز",
      "معمار منظر",
      "طراح داخلی",
      "مهندس سازه",
      "متخصص BIM",
      "پژوهشگر",
      "استاد دانشگاه",
      "توسعه‌دهنده",
      "مهندس",
      "عکاس",
      "روزنامه‌نگار",
      "طراح",
      "دانشجو",
      "برگزارکننده",
      "داور",
      "سایر",
    ],
  },

  en: {
    title: "Professional Profile",
    subtitle: "Build your professional identity on ARCH.WORLD.",
    firstName: "First name",
    lastName: "Last name",
    username: "Username",
    usernamePlaceholder: "e.g. hamzeh.shokrgozar",
    professionalTitle: "Professional title",
    titlePlaceholder: "e.g. Architect & Researcher",
    bio: "About me",
    bioPlaceholder:
      "Tell people about your expertise and experience...",
    roles: "Professional roles",
    experience: "Experience",
    years: "years",
    skills: "Skills",
    skillPlaceholder: "e.g. Urban Design",
    add: "Add",
    education: "Education",
    institution: "University / Institution",
    degree: "Degree",
    field: "Field",
    links: "Professional links",
    website: "Website",
    linkedin: "LinkedIn",
    instagram: "Instagram",
    verification: "Professional credibility",
    verificationText:
      "Your ARCH.WORLD credibility is built from profile completeness, professional information, experience and verification status.",
    save: "Save profile",
    saving: "Saving...",
    saved: "Profile saved successfully",
    loading: "Loading profile...",
    loginRequired: "Please log in to view your profile.",
    error: "Something went wrong while processing your request.",
    profileCompleteness: "Profile completeness",
    credibility: "Professional credibility",
    credibilityPending: "Verification pending",
    verified: "Verified",
    pending: "Pending review",
    notVerified: "Not verified",
    basic: "Basic",
    professional: "Professional",
    expert: "Expert",
    level: "Professional level",
    trustSignals: "Trust signals",
    identity: "Professional identity",
    experienceSignal: "Experience",
    skillsSignal: "Skills",
    educationSignal: "Education",
    linksSignal: "Professional presence",
    complete: "Complete",
    incomplete: "Incomplete",

    jury: "Jury Profile",
    juryDescription:
      "If you serve as a jury member in architecture, urbanism or design competitions, you can activate your jury profile.",
    juryJoin: "Join the ARCH.WORLD Jury Network",
    juryJoinDescription:
      "Activating this option does not mean you are verified. Your profile may be verified after review by ARCH.WORLD.",
    juryExpertise: "Jury expertise",
    juryExpertisePlaceholder:
      "e.g. Architecture, Urban Design, Landscape Architecture...",
    juryBio: "Professional jury introduction",
    juryBioPlaceholder:
      "Describe your experience, expertise and jury background...",
    juryStatus: "Jury profile status",
    juryVerified: "Verified Jury",
    juryPending: "Pending ARCH.WORLD review",
    juryNotVerified: "Not yet verified",
    juryNote:
      "Jury verification is determined by ARCH.WORLD and cannot be changed by the user.",

    rolesList: [
      "Architect",
      "Urban Designer",
      "Urban Planner",
      "Landscape Architect",
      "Interior Designer",
      "Structural Engineer",
      "BIM Specialist",
      "Researcher",
      "Academic",
      "Developer",
      "Engineer",
      "Photographer",
      "Journalist",
      "Designer",
      "Student",
      "Organizer",
      "Jury",
      "Other",
    ],
  },

  tr: {
    title: "Profesyonel Profil",
    subtitle:
      "ARCH.WORLD üzerinde profesyonel kimliğinizi oluşturun.",
    firstName: "Ad",
    lastName: "Soyad",
    username: "Kullanıcı adı",
    usernamePlaceholder: "örn. hamzeh.shokrgozar",
    professionalTitle: "Mesleki unvan",
    titlePlaceholder: "örn. Mimar ve Araştırmacı",
    bio: "Hakkımda",
    bioPlaceholder:
      "Uzmanlığınız ve deneyiminiz hakkında yazın...",
    roles: "Mesleki roller",
    experience: "Deneyim",
    years: "yıl",
    skills: "Yetenekler",
    skillPlaceholder: "örn. Kentsel Tasarım",
    add: "Ekle",
    education: "Eğitim",
    institution: "Üniversite / Kurum",
    degree: "Derece",
    field: "Alan",
    links: "Profesyonel bağlantılar",
    website: "Web sitesi",
    linkedin: "LinkedIn",
    instagram: "Instagram",
    verification: "Profesyonel güvenilirlik",
    verificationText:
      "ARCH.WORLD güvenilirliğiniz profil tamamlanma oranı, profesyonel bilgiler, deneyim ve doğrulama durumuna göre oluşur.",
    save: "Profili kaydet",
    saving: "Kaydediliyor...",
    saved: "Profil başarıyla kaydedildi",
    loading: "Profil yükleniyor...",
    loginRequired:
      "Profilinizi görmek için lütfen giriş yapın.",
    error: "İşlem sırasında bir hata oluştu.",
    profileCompleteness: "Profil tamamlanma",
    credibility: "Profesyonel güvenilirlik",
    credibilityPending: "Doğrulama bekleniyor",
    verified: "Doğrulandı",
    pending: "İnceleme bekliyor",
    notVerified: "Doğrulanmadı",
    basic: "Temel",
    professional: "Profesyonel",
    expert: "Uzman",
    level: "Profesyonel seviye",
    trustSignals: "Güven göstergeleri",
    identity: "Profesyonel kimlik",
    experienceSignal: "Deneyim",
    skillsSignal: "Yetenekler",
    educationSignal: "Eğitim",
    linksSignal: "Profesyonel görünürlük",
    complete: "Tamamlandı",
    incomplete: "Eksik",

    jury: "Jüri Profili",
    juryDescription:
      "Mimarlık, şehircilik veya tasarım yarışmalarında jüri olarak görev yapıyorsanız jüri profilinizi etkinleştirebilirsiniz.",
    juryJoin: "ARCH.WORLD Jüri Ağına Katıl",
    juryJoinDescription:
      "Bu seçeneğin etkinleştirilmesi doğrulanmış jüri olduğunuz anlamına gelmez. Profiliniz ARCH.WORLD incelemesinden sonra doğrulanabilir.",
    juryExpertise: "Jüri uzmanlığı",
    juryExpertisePlaceholder:
      "örn. Mimarlık, Kentsel Tasarım, Peyzaj Mimarlığı...",
    juryBio: "Jüri için profesyonel tanıtım",
    juryBioPlaceholder:
      "Deneyiminizi, uzmanlığınızı ve jüri geçmişinizi anlatın...",
    juryStatus: "Jüri profili durumu",
    juryVerified: "Doğrulanmış Jüri",
    juryPending: "ARCH.WORLD incelemesi bekleniyor",
    juryNotVerified: "Henüz doğrulanmadı",
    juryNote:
      "Jüri doğrulaması ARCH.WORLD tarafından belirlenir ve kullanıcı tarafından değiştirilemez.",

    rolesList: [
      "Mimar",
      "Kentsel Tasarımcı",
      "Şehir Plancısı",
      "Peyzaj Mimarı",
      "İç Mimar",
      "Yapı Mühendisi",
      "BIM Uzmanı",
      "Araştırmacı",
      "Akademisyen",
      "Geliştirici",
      "Mühendis",
      "Fotoğrafçı",
      "Gazeteci",
      "Tasarımcı",
      "Öğrenci",
      "Organizatör",
      "Jüri",
      "Diğer",
    ],
  },

  ar: {
    title: "الملف المهني",
    subtitle: "أنشئ هويتك المهنية على ARCH.WORLD.",
    firstName: "الاسم",
    lastName: "اسم العائلة",
    username: "اسم المستخدم",
    usernamePlaceholder: "مثال: hamzeh.shokrgozar",
    professionalTitle: "المسمى المهني",
    titlePlaceholder: "مثال: معماري وباحث",
    bio: "نبذة عني",
    bioPlaceholder: "اكتب عن خبرتك وتخصصك...",
    roles: "الأدوار المهنية",
    experience: "الخبرة",
    years: "سنوات",
    skills: "المهارات",
    skillPlaceholder: "مثال: التصميم الحضري",
    add: "إضافة",
    education: "التعليم",
    institution: "الجامعة / المؤسسة",
    degree: "الدرجة",
    field: "التخصص",
    links: "الروابط المهنية",
    website: "الموقع الإلكتروني",
    linkedin: "LinkedIn",
    instagram: "Instagram",
    verification: "المصداقية المهنية",
    verificationText:
      "تُبنى مصداقيتك في ARCH.WORLD على اكتمال الملف والمعلومات المهنية والخبرة وحالة التحقق.",
    save: "حفظ الملف",
    saving: "جارٍ الحفظ...",
    saved: "تم حفظ الملف بنجاح",
    loading: "جارٍ تحميل الملف...",
    loginRequired: "يرجى تسجيل الدخول لعرض ملفك.",
    error: "حدث خطأ أثناء معالجة الطلب.",
    profileCompleteness: "اكتمال الملف",
    credibility: "المصداقية المهنية",
    credibilityPending: "التحقق قيد الانتظار",
    verified: "تم التحقق",
    pending: "قيد المراجعة",
    notVerified: "غير موثق",
    basic: "أساسي",
    professional: "مهني",
    expert: "خبير",
    level: "المستوى المهني",
    trustSignals: "مؤشرات الثقة",
    identity: "الهوية المهنية",
    experienceSignal: "الخبرة",
    skillsSignal: "المهارات",
    educationSignal: "التعليم",
    linksSignal: "الحضور المهني",
    complete: "مكتمل",
    incomplete: "غير مكتمل",

    jury: "ملف التحكيم",
    juryDescription:
      "إذا كنت تعمل كعضو لجنة تحكيم في مسابقات العمارة أو التخطيط أو التصميم، يمكنك تفعيل ملف التحكيم الخاص بك.",
    juryJoin: "الانضمام إلى شبكة المحكمين في ARCH.WORLD",
    juryJoinDescription:
      "تفعيل هذا الخيار لا يعني أنك محكم موثق. يمكن توثيق ملفك بعد المراجعة من ARCH.WORLD.",
    juryExpertise: "تخصص التحكيم",
    juryExpertisePlaceholder:
      "مثال: العمارة، التصميم الحضري، هندسة المناظر الطبيعية...",
    juryBio: "نبذة مهنية للتحكيم",
    juryBioPlaceholder:
      "اكتب عن خبرتك وتخصصك وخلفيتك في التحكيم...",
    juryStatus: "حالة ملف التحكيم",
    juryVerified: "محكم موثق",
    juryPending: "بانتظار مراجعة ARCH.WORLD",
    juryNotVerified: "لم يتم التحقق بعد",
    juryNote:
      "يتم تحديد حالة توثيق المحكم من قبل ARCH.WORLD ولا يمكن للمستخدم تغييرها.",

    rolesList: [
      "معماري",
      "مصمم حضري",
      "مخطط مدن",
      "مهندس مناظر طبيعية",
      "مصمم داخلي",
      "مهندس إنشائي",
      "متخصص BIM",
      "باحث",
      "أكاديمي",
      "مطور",
      "مهندس",
      "مصور",
      "صحفي",
      "مصمم",
      "طالب",
      "منظم",
      "محكم",
      "أخرى",
    ],
  },
};

export default function ProfilePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const [locale, setLocale] = useState<Locale>("fa");

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [username, setUsername] = useState("");
  const [professionalTitle, setProfessionalTitle] =
    useState("");
  const [bio, setBio] = useState("");
  const [years, setYears] = useState("");

  const [website, setWebsite] = useState("");
  const [linkedin, setLinkedin] = useState("");
  const [instagram, setInstagram] = useState("");

  const [selectedRoles, setSelectedRoles] =
    useState<RoleCode[]>([]);
  const [skills, setSkills] = useState<string[]>([]);
  const [newSkill, setNewSkill] = useState("");

  const [institution, setInstitution] = useState("");
  const [degree, setDegree] = useState("");
  const [field, setField] = useState("");

  const [verificationStatus, setVerificationStatus] =
    useState("PENDING");

  const [verificationLevel, setVerificationLevel] =
    useState<string | null>(null);

  const [isJury, setIsJury] = useState(false);
  const [juryExpertise, setJuryExpertise] =
    useState("");
  const [juryBio, setJuryBio] = useState("");
  const [juryVerificationStatus, setJuryVerificationStatus] =
    useState("PENDING");
  const [juryRequestStatus, setJuryRequestStatus] = useState("");
  const [juryRequestLoading, setJuryRequestLoading] = useState(false);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    params.then(({ locale: rawLocale }) => {
      if (
        rawLocale === "fa" ||
        rawLocale === "en" ||
        rawLocale === "tr" ||
        rawLocale === "ar"
      ) {
        setLocale(rawLocale);
      }
    });
  }, [params]);

  const t = content[locale];

  useEffect(() => {
    const loadProfile = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch("/api/profile", {
          method: "GET",
          credentials: "include",
          cache: "no-store",
        });

        if (response.status === 401) {
          window.location.href =
            "/" + locale + "/login";
          return;
        }

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.error || t.error);
        }

        const user = data.user;

        const profile = user?.profile;
        const professionalProfile =
          user?.professionalProfile;
        const juryProfile = user?.juryProfile;

        setFirstName(profile?.firstName ?? "");
        setLastName(profile?.lastName ?? "");
        setUsername(profile?.username ?? "");
        setBio(profile?.bio ?? "");

        setProfessionalTitle(
          professionalProfile?.professionalTitle ?? ""
        );

        setYears(
          professionalProfile?.yearsOfExperience !== null &&
            professionalProfile?.yearsOfExperience !==
              undefined
            ? String(
                professionalProfile.yearsOfExperience
              )
            : ""
        );

        setVerificationStatus(
          professionalProfile?.verificationStatus ??
            "PENDING"
        );

        setVerificationLevel(
          professionalProfile?.verificationLevel ?? null
        );

        const loadedRoles =
          professionalProfile?.roles
            ?.map(
              (item: { role: string }) => item.role
            )
            .filter(
              (role: string): role is RoleCode =>
                roleCodes.includes(
                  role as RoleCode
                )
            ) ?? [];

        setSelectedRoles(loadedRoles);

        const loadedSkills =
          professionalProfile?.skills?.map(
            (item: { name: string }) => item.name
          ) ?? [];

        setSkills(loadedSkills);

        const education =
          professionalProfile?.educations?.[0];

        setInstitution(
          education?.institution ?? ""
        );

        setDegree(education?.degree ?? "");
        setField(education?.field ?? "");

        const links =
          professionalProfile?.links ?? [];

        const websiteLink = links.find(
          (item: { label: string }) =>
            item.label.toLowerCase() === "website"
        );

        const linkedinLink = links.find(
          (item: { label: string }) =>
            item.label.toLowerCase() === "linkedin"
        );

        const instagramLink = links.find(
          (item: { label: string }) =>
            item.label.toLowerCase() === "instagram"
        );

        setWebsite(websiteLink?.url ?? "");
        setLinkedin(linkedinLink?.url ?? "");
        setInstagram(instagramLink?.url ?? "");

        setIsJury(Boolean(juryProfile));

        setJuryExpertise(
          juryProfile?.expertise ?? ""
        );

        setJuryBio(
          juryProfile?.bio ?? ""
        );

        setJuryVerificationStatus(
          juryProfile?.verificationStatus ??
            "PENDING"
        );
      } catch (err) {
        console.error(err);

        setError(
          err instanceof Error
            ? err.message
            : t.error
        );
      } finally {
        setLoading(false);
      }
    };

    loadProfile();
  }, [locale, t.error]);

  const toggleRole = (role: RoleCode) => {
    setSelectedRoles((current) =>
      current.includes(role)
        ? current.filter(
            (item) => item !== role
          )
        : [...current, role]
    );
  };

  const addSkill = () => {
    const value = newSkill.trim();

    if (!value) {
      return;
    }

    if (!skills.includes(value)) {
      setSkills((current) => [
        ...current,
        value,
      ]);
    }

    setNewSkill("");
  };

  const removeSkill = (skill: string) => {
    setSkills((current) =>
      current.filter(
        (item) => item !== skill
      )
    );
  };

  const requestJuryVerification = async () => {
    if (juryRequestLoading) return;

    setJuryRequestLoading(true);
    setError("");
    setSaved(false);

    try {
      const response = await fetch(
        "/api/jury/verification-request",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          credentials: "include",
          body: JSON.stringify({
            requestedLevel: "PROFESSIONAL",
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data?.error ||
            "Unable to submit jury verification request."
        );
      }

      setJuryRequestStatus("PENDING");
      setJuryVerificationStatus("PENDING");
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to submit jury verification request."
      );
    } finally {
      setJuryRequestLoading(false);
    }
  };
  const saveProfile = async () => {
    try {
      setSaving(true);
      setSaved(false);
      setError("");

      const response = await fetch(
        "/api/profile",
        {
          method: "PUT",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            firstName,
            lastName,
            username,
            professionalTitle,
            bio,
            yearsOfExperience: years,
            roles: selectedRoles,
            skills,
            education: {
              institution,
              degree,
              field,
            },
            links: {
              website,
              linkedin,
              instagram,
            },
            isJury,
            juryExpertise,
            juryBio,
          }),
        }
      );

      if (response.status === 401) {
        window.location.href =
          "/" + locale + "/login";
        return;
      }

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error || t.error
        );
      }

      const updatedProfile =
        data.user?.professionalProfile;

      if (updatedProfile) {
        setVerificationStatus(
          updatedProfile.verificationStatus ??
            "PENDING"
        );

        setVerificationLevel(
          updatedProfile.verificationLevel ??
            null
        );
      }

      const updatedJuryProfile =
        data.user?.juryProfile;

      if (updatedJuryProfile) {
        setIsJury(true);

        setJuryExpertise(
          updatedJuryProfile.expertise ?? ""
        );

        setJuryBio(
          updatedJuryProfile.bio ?? ""
        );

        setJuryVerificationStatus(
          updatedJuryProfile.verificationStatus ??
            "PENDING"
        );
      }

      setSaved(true);

      setTimeout(() => {
        setSaved(false);
      }, 4000);
    } catch (err) {
      console.error(err);

      setError(
        err instanceof Error
          ? err.message
          : t.error
      );
    } finally {
      setSaving(false);
    }
  };

  const roleLabel = (index: number) =>
    t.rolesList[index] ??
    t.rolesList[
      t.rolesList.length - 1
    ];

  const profileCompleteness = useMemo(() => {
    const checks = [
      Boolean(
        firstName.trim() &&
          lastName.trim()
      ),
      Boolean(username.trim()),
      Boolean(
        professionalTitle.trim()
      ),
      Boolean(bio.trim()),
      selectedRoles.length > 0,
      Boolean(years),
      skills.length > 0,
      Boolean(institution.trim()),
      Boolean(
        degree.trim() ||
          field.trim()
      ),
      Boolean(
        website.trim() ||
          linkedin.trim() ||
          instagram.trim()
      ),
    ];

    const completed = checks.filter(
      Boolean
    ).length;

    return Math.round(
      (completed / checks.length) * 100
    );
  }, [
    firstName,
    lastName,
    username,
    professionalTitle,
    bio,
    selectedRoles,
    years,
    skills,
    institution,
    degree,
    field,
    website,
    linkedin,
    instagram,
  ]);

  const credibilityScore = useMemo(() => {
    let score = 0;

    if (
      firstName.trim() &&
      lastName.trim()
    ) {
      score += 10;
    }

    if (username.trim()) {
      score += 5;
    }

    if (professionalTitle.trim()) {
      score += 10;
    }

    if (bio.trim().length >= 80) {
      score += 10;
    } else if (bio.trim()) {
      score += 5;
    }

    if (selectedRoles.length > 0) {
      score += 10;
    }

    if (skills.length >= 3) {
      score += 10;
    } else if (skills.length > 0) {
      score += 5;
    }

    if (years) {
      score += 10;
    }

    if (institution.trim()) {
      score += 10;
    }

    if (
      degree.trim() ||
      field.trim()
    ) {
      score += 5;
    }

    if (
      website.trim() ||
      linkedin.trim() ||
      instagram.trim()
    ) {
      score += 5;
    }

    if (
      verificationStatus ===
      "VERIFIED"
    ) {
      score += 15;
    }

    return Math.min(score, 100);
  }, [
    firstName,
    lastName,
    username,
    professionalTitle,
    bio,
    selectedRoles,
    skills,
    years,
    institution,
    degree,
    field,
    website,
    linkedin,
    instagram,
    verificationStatus,
  ]);

  const levelLabel =
    verificationLevel === "EXPERT"
      ? t.expert
      : verificationLevel ===
        "PROFESSIONAL"
      ? t.professional
      : t.basic;

  const verificationLabel =
    verificationStatus ===
    "VERIFIED"
      ? t.verified
      : verificationStatus ===
        "PENDING"
      ? t.pending
      : t.notVerified;

  const isVerified =
    verificationStatus ===
    "VERIFIED";

  const juryVerificationLabel =
    juryVerificationStatus ===
    "VERIFIED"
      ? t.juryVerified
      : juryVerificationStatus ===
        "PENDING"
      ? t.juryPending
      : t.juryNotVerified;

  const juryIsVerified =
    juryVerificationStatus ===
    "VERIFIED";

  if (loading) {
    return (
      <main className="page">
        <div className="container">
          <div
            style={{
              maxWidth: "980px",
              margin: "0 auto",
              padding: "90px 0",
              textAlign: "center",
              fontSize: "17px",
            }}
          >
            {t.loading}
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="page">
      <div className="container">
        <div
          style={{
            maxWidth: "1080px",
            margin: "0 auto",
            padding: "45px 0 90px",
          }}
        >
          <div
            style={{
              marginBottom: "30px",
              textAlign:
                locale === "fa" ||
                locale === "ar"
                  ? "right"
                  : "left",
            }}
          >
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                padding: "7px 12px",
                borderRadius: "999px",
                background: "#f4f4f4",
                color: "#555",
                fontSize: "12px",
                fontWeight: 700,
                marginBottom: "14px",
                letterSpacing: "0.3px",
              }}
            >
              ARCH.WORLD · PROFESSIONAL IDENTITY
            </div>

            <h1
              style={{
                fontSize: "42px",
                lineHeight: 1.2,
                margin: "0 0 12px",
                letterSpacing: "-1px",
              }}
            >
              {t.title}
            </h1>

            <p
              style={{
                margin: 0,
                color: "#666",
                fontSize: "17px",
                lineHeight: 1.8,
              }}
            >
              {t.subtitle}
            </p>
          </div>

          {error && (
            <div
              style={{
                marginBottom: "20px",
                padding: "14px 16px",
                borderRadius: "12px",
                background: "#fff1f1",
                color: "#a12a2a",
                border:
                  "1px solid #f0cccc",
              }}
            >
              {error}
            </div>
          )}

          {saved && (
            <div
              style={{
                marginBottom: "20px",
                padding: "14px 16px",
                borderRadius: "12px",
                background: "#f0f8f2",
                color: "#236b38",
                border:
                  "1px solid #cce8d3",
              }}
            >
              {t.saved}
            </div>
          )}

          {/* CREDIBILITY OVERVIEW */}
          <section
            style={{
              background:
                "linear-gradient(135deg, #111 0%, #252525 100%)",
              color: "#fff",
              borderRadius: "24px",
              padding: "28px",
              marginBottom: "22px",
              boxShadow:
                "0 14px 40px rgba(0,0,0,0.12)",
            }}
          >
            <div
              className="credibility-grid"
              style={{
                display: "grid",
                gridTemplateColumns:
                  "1.4fr 1fr 1fr",
                gap: "18px",
              }}
            >
              <div>
                <div
                  style={{
                    color: "#aaa",
                    fontSize: "12px",
                    fontWeight: 700,
                    marginBottom: "10px",
                    textTransform:
                      "uppercase",
                    letterSpacing: "0.8px",
                  }}
                >
                  {t.credibility}
                </div>

                <div
                  style={{
                    display: "flex",
                    alignItems:
                      "baseline",
                    gap: "8px",
                  }}
                >
                  <strong
                    style={{
                      fontSize: "52px",
                      lineHeight: 1,
                    }}
                  >
                    {credibilityScore}
                  </strong>

                  <span
                    style={{
                      color: "#aaa",
                      fontSize: "15px",
                    }}
                  >
                    / 100
                  </span>
                </div>

                <div
                  style={{
                    marginTop: "15px",
                    height: "7px",
                    background:
                      "rgba(255,255,255,0.12)",
                    borderRadius: "999px",
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      width:
                        credibilityScore +
                        "%",
                      height: "100%",
                      background: "#fff",
                      borderRadius:
                        "999px",
                      transition:
                        "width 0.4s ease",
                    }}
                  />
                </div>
              </div>

              <div
                style={{
                  padding: "4px 10px",
                }}
              >
                <div
                  style={{
                    color: "#aaa",
                    fontSize: "12px",
                    fontWeight: 700,
                    marginBottom: "10px",
                  }}
                >
                  {t.level}
                </div>

                <div
                  style={{
                    fontSize: "24px",
                    fontWeight: 700,
                    marginBottom: "8px",
                  }}
                >
                  {levelLabel}
                </div>

                <div
                  style={{
                    display:
                      "inline-flex",
                    alignItems:
                      "center",
                    gap: "7px",
                    padding:
                      "6px 10px",
                    borderRadius:
                      "999px",
                    background:
                      "rgba(255,255,255,0.1)",
                    color: isVerified
                      ? "#fff"
                      : "#bbb",
                    fontSize: "12px",
                  }}
                >
                  <span
                    style={{
                      width: "7px",
                      height: "7px",
                      borderRadius:
                        "50%",
                      background:
                        isVerified
                          ? "#fff"
                          : "#888",
                    }}
                  />
                  {verificationLabel}
                </div>
              </div>

              <div
                style={{
                  padding: "4px 10px",
                }}
              >
                <div
                  style={{
                    color: "#aaa",
                    fontSize: "12px",
                    fontWeight: 700,
                    marginBottom: "10px",
                  }}
                >
                  {t.profileCompleteness}
                </div>

                <div
                  style={{
                    fontSize: "24px",
                    fontWeight: 700,
                    marginBottom: "8px",
                  }}
                >
                  {profileCompleteness}%
                </div>

                <div
                  style={{
                    color:
                      profileCompleteness >=
                      80
                        ? "#fff"
                        : "#aaa",
                    fontSize: "13px",
                  }}
                >
                  {profileCompleteness >=
                  80
                    ? t.complete
                    : t.incomplete}
                </div>
              </div>
            </div>
          </section>

          {/* TRUST SIGNALS */}
          <section
            style={{
              background: "#fff",
              border:
                "1px solid rgba(0,0,0,0.08)",
              borderRadius: "20px",
              padding: "25px",
              marginBottom: "22px",
              boxShadow:
                "0 8px 30px rgba(0,0,0,0.03)",
            }}
          >
            <h2
              style={{
                margin: "0 0 20px",
                fontSize: "21px",
              }}
            >
              {t.trustSignals}
            </h2>

            <div
              className="trust-grid"
              style={{
                display: "grid",
                gridTemplateColumns:
                  "repeat(5, 1fr)",
                gap: "10px",
              }}
            >
              {[
                {
                  label: t.identity,
                  ok: Boolean(
                    firstName.trim() &&
                      lastName.trim() &&
                      professionalTitle.trim()
                  ),
                },
                {
                  label:
                    t.experienceSignal,
                  ok: Boolean(years),
                },
                {
                  label: t.skillsSignal,
                  ok: skills.length >= 2,
                },
                {
                  label:
                    t.educationSignal,
                  ok: Boolean(
                    institution.trim()
                  ),
                },
                {
                  label: t.linksSignal,
                  ok: Boolean(
                    website.trim() ||
                      linkedin.trim() ||
                      instagram.trim()
                  ),
                },
              ].map((item) => (
                <div
                  key={item.label}
                  style={{
                    padding: "15px",
                    borderRadius: "14px",
                    border:
                      "1px solid rgba(0,0,0,0.08)",
                    background: item.ok
                      ? "#fafafa"
                      : "#fff",
                  }}
                >
                  <div
                    style={{
                      width: "28px",
                      height: "28px",
                      borderRadius: "50%",
                      display: "flex",
                      alignItems:
                        "center",
                      justifyContent:
                        "center",
                      background: item.ok
                        ? "#111"
                        : "#eee",
                      color: item.ok
                        ? "#fff"
                        : "#999",
                      fontSize: "13px",
                      fontWeight: 700,
                      marginBottom:
                        "10px",
                    }}
                  >
                    {item.ok
                      ? "✓"
                      : "—"}
                  </div>

                  <div
                    style={{
                      fontSize: "12px",
                      lineHeight: 1.5,
                      fontWeight: 600,
                    }}
                  >
                    {item.label}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* BASIC PROFILE */}
          <section
            style={{
              background: "#fff",
              border:
                "1px solid rgba(0,0,0,0.08)",
              borderRadius: "20px",
              padding: "30px",
              marginBottom: "22px",
              boxShadow:
                "0 8px 30px rgba(0,0,0,0.03)",
            }}
          >
            <h2
              style={{
                margin: "0 0 24px",
                fontSize: "23px",
              }}
            >
              {t.title}
            </h2>

            <div
              className="two-column"
              style={{
                display: "grid",
                gridTemplateColumns:
                  "1fr 1fr",
                gap: "18px",
              }}
            >
              <label>
                <span>{t.firstName}</span>
                <input
                  className="form-input"
                  value={firstName}
                  onChange={(e) =>
                    setFirstName(
                      e.target.value
                    )
                  }
                />
              </label>

              <label>
                <span>{t.lastName}</span>
                <input
                  className="form-input"
                  value={lastName}
                  onChange={(e) =>
                    setLastName(
                      e.target.value
                    )
                  }
                />
              </label>

              <label>
                <span>{t.username}</span>
                <input
                  className="form-input"
                  value={username}
                  placeholder={
                    t.usernamePlaceholder
                  }
                  onChange={(e) =>
                    setUsername(
                      e.target.value
                    )
                  }
                />
              </label>

              <label>
                <span>
                  {t.professionalTitle}
                </span>
                <input
                  className="form-input"
                  value={
                    professionalTitle
                  }
                  placeholder={
                    t.titlePlaceholder
                  }
                  onChange={(e) =>
                    setProfessionalTitle(
                      e.target.value
                    )
                  }
                />
              </label>
            </div>

            <label
              style={{
                display: "block",
                marginTop: "18px",
              }}
            >
              <span>{t.bio}</span>

              <textarea
                className="form-input"
                value={bio}
                placeholder={
                  t.bioPlaceholder
                }
                onChange={(e) =>
                  setBio(e.target.value)
                }
                rows={5}
                style={{
                  resize: "vertical",
                  minHeight: "130px",
                }}
              />
            </label>
          </section>

          {/* ROLES */}
          <section
            style={{
              background: "#fff",
              border:
                "1px solid rgba(0,0,0,0.08)",
              borderRadius: "20px",
              padding: "30px",
              marginBottom: "22px",
              boxShadow:
                "0 8px 30px rgba(0,0,0,0.03)",
            }}
          >
            <h2
              style={{
                margin: "0 0 24px",
                fontSize: "23px",
              }}
            >
              {t.roles}
            </h2>

            <div
              className="role-grid"
              style={{
                display: "grid",
                gridTemplateColumns:
                  "repeat(3, 1fr)",
                gap: "10px",
              }}
            >
              {roleCodes.map(
                (role, index) => {
                  const selected =
                    selectedRoles.includes(
                      role
                    );

                  return (
                    <button
                      type="button"
                      key={role}
                      onClick={() =>
                        toggleRole(role)
                      }
                      style={{
                        border: selected
                          ? "1px solid #111"
                          : "1px solid rgba(0,0,0,0.12)",
                        background:
                          selected
                            ? "#111"
                            : "#fff",
                        color: selected
                          ? "#fff"
                          : "#222",
                        borderRadius:
                          "12px",
                        padding:
                          "13px 12px",
                        cursor: "pointer",
                        fontFamily:
                          "inherit",
                        fontSize: "14px",
                        transition:
                          "0.2s",
                      }}
                    >
                      {roleLabel(index)}
                    </button>
                  );
                }
              )}
            </div>

            <div
              style={{
                marginTop: "25px",
                maxWidth: "250px",
              }}
            >
              <label>
                <span>{t.experience}</span>

                <div
                  style={{
                    display: "flex",
                    alignItems:
                      "center",
                    gap: "10px",
                  }}
                >
                  <input
                    className="form-input"
                    type="number"
                    min="0"
                    max="100"
                    value={years}
                    onChange={(e) =>
                      setYears(
                        e.target.value
                      )
                    }
                  />

                  <span
                    style={{
                      whiteSpace:
                        "nowrap",
                      color: "#666",
                    }}
                  >
                    {t.years}
                  </span>
                </div>
              </label>
            </div>
          </section>

          {/* SKILLS */}
          <section
            style={{
              background: "#fff",
              border:
                "1px solid rgba(0,0,0,0.08)",
              borderRadius: "20px",
              padding: "30px",
              marginBottom: "22px",
              boxShadow:
                "0 8px 30px rgba(0,0,0,0.03)",
            }}
          >
            <h2
              style={{
                margin: "0 0 24px",
                fontSize: "23px",
              }}
            >
              {t.skills}
            </h2>

            <div
              style={{
                display: "flex",
                gap: "10px",
              }}
            >
              <input
                className="form-input"
                value={newSkill}
                placeholder={
                  t.skillPlaceholder
                }
                onChange={(e) =>
                  setNewSkill(
                    e.target.value
                  )
                }
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    addSkill();
                  }
                }}
              />

              <button
                type="button"
                onClick={addSkill}
                style={{
                  minWidth: "90px",
                  border: 0,
                  borderRadius: "12px",
                  background: "#111",
                  color: "#fff",
                  cursor: "pointer",
                  fontFamily: "inherit",
                  fontSize: "14px",
                }}
              >
                {t.add}
              </button>
            </div>

            {skills.length > 0 && (
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "8px",
                  marginTop: "18px",
                }}
              >
                {skills.map((skill) => (
                  <button
                    type="button"
                    key={skill}
                    onClick={() =>
                      removeSkill(skill)
                    }
                    style={{
                      border:
                        "1px solid rgba(0,0,0,0.1)",
                      background: "#f7f7f7",
                      borderRadius:
                        "999px",
                      padding:
                        "8px 13px",
                      cursor: "pointer",
                      fontFamily: "inherit",
                    }}
                  >
                    {skill} ×
                  </button>
                ))}
              </div>
            )}
          </section>

          {/* EDUCATION */}
          <section
            style={{
              background: "#fff",
              border:
                "1px solid rgba(0,0,0,0.08)",
              borderRadius: "20px",
              padding: "30px",
              marginBottom: "22px",
              boxShadow:
                "0 8px 30px rgba(0,0,0,0.03)",
            }}
          >
            <h2
              style={{
                margin: "0 0 24px",
                fontSize: "23px",
              }}
            >
              {t.education}
            </h2>

            <div
              className="two-column"
              style={{
                display: "grid",
                gridTemplateColumns:
                  "1fr 1fr",
                gap: "18px",
              }}
            >
              <label>
                <span>
                  {t.institution}
                </span>
                <input
                  className="form-input"
                  value={institution}
                  onChange={(e) =>
                    setInstitution(
                      e.target.value
                    )
                  }
                />
              </label>

              <label>
                <span>{t.degree}</span>
                <input
                  className="form-input"
                  value={degree}
                  onChange={(e) =>
                    setDegree(
                      e.target.value
                    )
                  }
                />
              </label>

              <label>
                <span>{t.field}</span>
                <input
                  className="form-input"
                  value={field}
                  onChange={(e) =>
                    setField(
                      e.target.value
                    )
                  }
                />
              </label>
            </div>
          </section>

          {/* LINKS */}
          <section
            style={{
              background: "#fff",
              border:
                "1px solid rgba(0,0,0,0.08)",
              borderRadius: "20px",
              padding: "30px",
              marginBottom: "22px",
              boxShadow:
                "0 8px 30px rgba(0,0,0,0.03)",
            }}
          >
            <h2
              style={{
                margin: "0 0 24px",
                fontSize: "23px",
              }}
            >
              {t.links}
            </h2>

            <div
              style={{
                display: "grid",
                gridTemplateColumns:
                  "1fr",
                gap: "18px",
              }}
            >
              <label>
                <span>{t.website}</span>
                <input
                  className="form-input"
                  value={website}
                  placeholder="https://..."
                  onChange={(e) =>
                    setWebsite(
                      e.target.value
                    )
                  }
                />
              </label>

              <label>
                <span>{t.linkedin}</span>
                <input
                  className="form-input"
                  value={linkedin}
                  placeholder="https://linkedin.com/in/..."
                  onChange={(e) =>
                    setLinkedin(
                      e.target.value
                    )
                  }
                />
              </label>

              <label>
                <span>
                  {t.instagram}
                </span>
                <input
                  className="form-input"
                  value={instagram}
                  placeholder="https://instagram.com/..."
                  onChange={(e) =>
                    setInstagram(
                      e.target.value
                    )
                  }
                />
              </label>
            </div>
          </section>

          {/* JURY PROFILE */}
          <section
            style={{
              background: "#fff",
              border:
                "1px solid rgba(0,0,0,0.08)",
              borderRadius: "20px",
              padding: "30px",
              marginBottom: "22px",
              boxShadow:
                "0 8px 30px rgba(0,0,0,0.03)",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "flex-start",
                justifyContent:
                  "space-between",
                gap: "20px",
                marginBottom: "24px",
              }}
            >
              <div>
                <h2
                  style={{
                    margin: "0 0 10px",
                    fontSize: "23px",
                  }}
                >
                  {t.jury}
                </h2>

                <p
                  style={{
                    margin: 0,
                    color: "#666",
                    lineHeight: 1.8,
                    maxWidth: "760px",
                  }}
                >
                  {t.juryDescription}
                </p>
              </div>

              <div
                style={{
                  flexShrink: 0,
                  padding:
                    "8px 12px",
                  borderRadius:
                    "999px",
                  background:
                    juryIsVerified
                      ? "#111"
                      : "#f1f1f1",
                  color:
                    juryIsVerified
                      ? "#fff"
                      : "#555",
                  fontSize: "12px",
                  fontWeight: 700,
                }}
              >
                {juryVerificationLabel}
              </div>
            </div>

            <div
              style={{
                border:
                  "1px solid rgba(0,0,0,0.08)",
                borderRadius: "16px",
                padding: "18px",
                background:
                  isJury
                    ? "#fafafa"
                    : "#fff",
                marginBottom: "20px",
              }}
            >
              <label
                style={{
                  display: "flex",
                  alignItems:
                    "flex-start",
                  gap: "14px",
                  cursor: "pointer",
                }}
              >
                <input
                  type="checkbox"
                  checked={isJury}
                  onChange={(e) =>
                    setIsJury(
                      e.target.checked
                    )
                  }
                  style={{
                    width: "20px",
                    height: "20px",
                    marginTop: "2px",
                    accentColor: "#111",
                    cursor: "pointer",
                  }}
                />

                <span
                  style={{
                    margin: 0,
                    display: "block",
                  }}
                >
                  <strong
                    style={{
                      display: "block",
                      marginBottom:
                        "6px",
                      color: "#222",
                      fontSize: "15px",
                    }}
                  >
                    {t.juryJoin}
                  </strong>

                  <span
                    style={{
                      display: "block",
                      margin: 0,
                      color: "#666",
                      fontSize: "13px",
                      lineHeight: 1.7,
                      fontWeight: 400,
                    }}
                  >
                    {t.juryJoinDescription}
                  </span>
                </span>
              </label>
            </div>

            {isJury && (
              <>
                <div
                  className="two-column"
                  style={{
                    display: "grid",
                    gridTemplateColumns:
                      "1fr 1fr",
                    gap: "18px",
                    marginBottom:
                      "18px",
                  }}
                >
                  <label>
                    <span>
                      {t.juryExpertise}
                    </span>

                    <input
                      className="form-input"
                      value={
                        juryExpertise
                      }
                      placeholder={
                        t.juryExpertisePlaceholder
                      }
                      onChange={(e) =>
                        setJuryExpertise(
                          e.target.value
                        )
                      }
                    />
                  </label>

                  <div>
                    <span
                      style={{
                        display:
                          "block",
                        marginBottom:
                          "8px",
                        fontSize: "14px",
                        fontWeight: 600,
                        color: "#333",
                      }}
                    >
                      {t.juryStatus}
                    </span>

                    <div
                      style={{
                        minHeight:
                          "48px",
                        display:
                          "flex",
                        alignItems:
                          "center",
                        padding:
                          "10px 14px",
                        borderRadius:
                          "12px",
                        border:
                          "1px solid rgba(0,0,0,0.1)",
                        background:
                          juryIsVerified
                            ? "#111"
                            : "#f7f7f7",
                        color:
                          juryIsVerified
                            ? "#fff"
                            : "#555",
                        fontSize:
                          "14px",
                        fontWeight: 700,
                      }}
                    >
                      {juryVerificationLabel}
                    </div>
                  </div>
                </div>

                <label
                  style={{
                    display: "block",
                  }}
                >
                  <span>
                    {t.juryBio}
                  </span>

                  <textarea
                    className="form-input"
                    value={juryBio}
                    placeholder={
                      t.juryBioPlaceholder
                    }
                    onChange={(e) =>
                      setJuryBio(
                        e.target.value
                      )
                    }
                    rows={5}
                    style={{
                      resize:
                        "vertical",
                      minHeight:
                        "130px",
                    }}
                  />
                </label>

                <div
                  style={{
                    marginTop: "16px",
                    padding:
                      "12px 14px",
                    borderRadius:
                      "12px",
                    background:
                      "#f7f7f7",
                    color: "#666",
                    fontSize: "12px",
                    lineHeight: 1.7,
                  }}
                >
                  {t.juryNote}
                </div>
              </>
            )}
          </section>

          {/* VERIFICATION */}
          <section
            style={{
              background: "#fafafa",
              border:
                "1px solid rgba(0,0,0,0.08)",
              borderRadius: "20px",
              padding: "30px",
              marginBottom: "25px",
            }}
          >
            <h2
              style={{
                margin: "0 0 12px",
                fontSize: "21px",
              }}
            >
              {t.verification}
            </h2>

            <p
              style={{
                margin: "0 0 18px",
                color: "#666",
                lineHeight: 1.8,
              }}
            >
              {t.verificationText}
            </p>

            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "10px",
              }}
            >
              <span
                style={{
                  padding:
                    "8px 13px",
                  borderRadius:
                    "999px",
                  background:
                    isVerified
                      ? "#111"
                      : "#e9e9e9",
                  color: isVerified
                    ? "#fff"
                    : "#555",
                  fontSize: "13px",
                  fontWeight: 700,
                }}
              >
                {verificationLabel}
              </span>

              <span
                style={{
                  padding:
                    "8px 13px",
                  borderRadius:
                    "999px",
                  background: "#fff",
                  border:
                    "1px solid rgba(0,0,0,0.1)",
                  color: "#333",
                  fontSize: "13px",
                  fontWeight: 700,
                }}
              >
                {levelLabel}
              </span>
            </div>
          </section>

          {/* SAVE */}
          <button
            type="button"
            onClick={saveProfile}
            disabled={saving}
            style={{
              width: "100%",
              border: 0,
              borderRadius: "14px",
              padding: "16px 20px",
              background:
                saving
                  ? "#777"
                  : "#111",
              color: "#fff",
              cursor: saving
                ? "not-allowed"
                : "pointer",
              fontFamily: "inherit",
              fontSize: "16px",
              fontWeight: 600,
              transition: "0.2s",
            }}
          >
            {saving
              ? t.saving
              : t.save}
          </button>
        </div>
      </div>

      <style jsx>{`
        label {
          display: block;
        }

        label > span {
          display: block;
          margin-bottom: 8px;
          font-size: 14px;
          font-weight: 600;
          color: #333;
        }

        .form-input {
          width: 100%;
          box-sizing: border-box;
          border: 1px solid rgba(0, 0, 0, 0.12);
          background: #fff;
          border-radius: 12px;
          padding: 13px 15px;
          font-size: 15px;
          outline: none;
          transition: 0.2s;
          font-family: inherit;
        }

        .form-input:focus {
          border-color: #111;
          box-shadow: 0 0 0 3px rgba(0, 0, 0, 0.05);
        }

        @media (max-width: 850px) {
          .credibility-grid {
            grid-template-columns: 1fr !important;
          }

          .trust-grid {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }

        @media (max-width: 700px) {
          section {
            padding: 20px !important;
          }

          h1 {
            font-size: 32px !important;
          }

          .two-column {
            grid-template-columns: 1fr !important;
          }

          .role-grid {
            grid-template-columns: 1fr 1fr !important;
          }

          .trust-grid {
            grid-template-columns: 1fr 1fr !important;
          }

          button {
            font-size: 14px;
          }
        }
      `}</style>
    </main>
  );
}



