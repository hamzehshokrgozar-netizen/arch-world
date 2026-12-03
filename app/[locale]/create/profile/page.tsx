"use client";

import { useState } from "react";

type Locale = "fa" | "en" | "tr" | "ar";

type RoleOption = {
  value: string;
  labels: Record<Locale, string>;
};

const roles: RoleOption[] = [
  {
    value: "ARCHITECT",
    labels: {
      fa: "معمار",
      en: "Architect",
      tr: "Mimar",
      ar: "معمار",
    },
  },
  {
    value: "URBAN_DESIGNER",
    labels: {
      fa: "طراح شهری",
      en: "Urban Designer",
      tr: "Tasarımcı",
      ar: "مصمم حضري",
    },
  },
  {
    value: "URBAN_PLANNER",
    labels: {
      fa: "برنامه‌ریز شهری",
      en: "Urban Planner",
      tr: "Şehir Plancısı",
      ar: "مخطط حضري",
    },
  },
  {
    value: "LANDSCAPE_ARCHITECT",
    labels: {
      fa: "معمار منظر",
      en: "Landscape Architect",
      tr: "Peyzaj Mimarı",
      ar: "معمار منظر",
    },
  },
  {
    value: "INTERIOR_DESIGNER",
    labels: {
      fa: "طراح داخلی",
      en: "Interior Designer",
      tr: "İç Mimar",
      ar: "مصمم داخلي",
    },
  },
  {
    value: "RESEARCHER",
    labels: {
      fa: "پژوهشگر",
      en: "Researcher",
      tr: "Araştırmacı",
      ar: "باحث",
    },
  },
  {
    value: "ACADEMIC",
    labels: {
      fa: "عضو هیئت علمی",
      en: "Academic",
      tr: "Akademisyen",
      ar: "أكاديمي",
    },
  },
  {
    value: "ENGINEER",
    labels: {
      fa: "مهندس",
      en: "Engineer",
      tr: "Mühendis",
      ar: "مهندس",
    },
  },
  {
    value: "DESIGNER",
    labels: {
      fa: "طراح",
      en: "Designer",
      tr: "Tasarımcı",
      ar: "مصمم",
    },
  },
  {
    value: "STUDENT",
    labels: {
      fa: "دانشجو",
      en: "Student",
      tr: "Öğrenci",
      ar: "طالب",
    },
  },
  {
    value: "JURY",
    labels: {
      fa: "داور",
      en: "Jury",
      tr: "Jüri",
      ar: "محكّم",
    },
  },
  {
    value: "ORGANIZER",
    labels: {
      fa: "برگزارکننده",
      en: "Organizer",
      tr: "Organizatör",
      ar: "منظم",
    },
  },
];

const text = {
  fa: {
    title: "پروفایل حرفه‌ای",
    subtitle:
      "هویت حرفه‌ای خود را در ARCH.WORLD بسازید و سابقه، تخصص و فعالیت‌های خود را نمایش دهید.",
    identity: "هویت حرفه‌ای",
    firstName: "نام",
    lastName: "نام خانوادگی",
    username: "نام کاربری",
    usernameHint: "برای مثال: hamzeh.shokrgozar",
    titleField: "عنوان حرفه‌ای",
    titlePlaceholder: "برای مثال: معمار و پژوهشگر معماری",
    bio: "معرفی حرفه‌ای",
    bioPlaceholder: "درباره تخصص، رویکرد و تجربه حرفه‌ای خود بنویسید...",
    roles: "نقش‌های حرفه‌ای",
    rolesHint: "می‌توانید چند نقش را انتخاب کنید.",
    experience: "سابقه حرفه‌ای",
    years: "سال سابقه",
    skills: "مهارت‌ها",
    skillPlaceholder: "مثلاً طراحی شهری",
    add: "افزودن",
    education: "تحصیلات",
    institution: "دانشگاه / مؤسسه",
    degree: "مدرک",
    field: "رشته",
    links: "لینک‌های حرفه‌ای",
    website: "وب‌سایت",
    linkedin: "LinkedIn",
    instagram: "Instagram",
    verification: "اعتبارسنجی ARCH.WORLD",
    verificationText:
      "پس از تکمیل پروفایل می‌توانید درخواست تأیید حرفه‌ای ارسال کنید.",
    save: "ذخیره پروفایل",
    saved: "پروفایل با موفقیت ذخیره شد.",
  },
  en: {
    title: "Professional Profile",
    subtitle:
      "Build your professional identity on ARCH.WORLD and showcase your expertise, experience and work.",
    identity: "Professional Identity",
    firstName: "First name",
    lastName: "Last name",
    username: "Username",
    usernameHint: "Example: hamzeh.shokrgozar",
    titleField: "Professional title",
    titlePlaceholder: "Example: Architect & Architecture Researcher",
    bio: "Professional bio",
    bioPlaceholder:
      "Describe your expertise, approach and professional experience...",
    roles: "Professional roles",
    rolesHint: "You can select multiple roles.",
    experience: "Professional experience",
    years: "Years of experience",
    skills: "Skills",
    skillPlaceholder: "e.g. Urban design",
    add: "Add",
    education: "Education",
    institution: "University / Institution",
    degree: "Degree",
    field: "Field",
    links: "Professional links",
    website: "Website",
    linkedin: "LinkedIn",
    instagram: "Instagram",
    verification: "ARCH.WORLD Verification",
    verificationText:
      "After completing your profile, you can request professional verification.",
    save: "Save profile",
    saved: "Profile saved successfully.",
  },
  tr: {
    title: "Profesyonel Profil",
    subtitle:
      "ARCH.WORLD üzerinde profesyonel kimliğinizi oluşturun ve uzmanlığınızı, deneyiminizi ve çalışmalarınızı sergileyin.",
    identity: "Profesyonel Kimlik",
    firstName: "Ad",
    lastName: "Soyad",
    username: "Kullanıcı adı",
    usernameHint: "Örnek: hamzeh.shokrgozar",
    titleField: "Profesyonel unvan",
    titlePlaceholder: "Örnek: Mimar ve Araştırmacı",
    bio: "Profesyonel biyografi",
    bioPlaceholder:
      "Uzmanlığınızı, yaklaşımınızı ve profesyonel deneyiminizi anlatın...",
    roles: "Profesyonel roller",
    rolesHint: "Birden fazla rol seçebilirsiniz.",
    experience: "Profesyonel deneyim",
    years: "Deneyim yılı",
    skills: "Yetenekler",
    skillPlaceholder: "ör. Kentsel tasarım",
    add: "Ekle",
    education: "Eğitim",
    institution: "Üniversite / Kurum",
    degree: "Derece",
    field: "Alan",
    links: "Profesyonel bağlantılar",
    website: "Web sitesi",
    linkedin: "LinkedIn",
    instagram: "Instagram",
    verification: "ARCH.WORLD Doğrulaması",
    verificationText:
      "Profilinizi tamamladıktan sonra profesyonel doğrulama talebinde bulunabilirsiniz.",
    save: "Profili kaydet",
    saved: "Profil başarıyla kaydedildi.",
  },
  ar: {
    title: "الملف المهني",
    subtitle:
      "أنشئ هويتك المهنية على ARCH.WORLD واعرض خبراتك وتخصصاتك وأعمالك.",
    identity: "الهوية المهنية",
    firstName: "الاسم",
    lastName: "اسم العائلة",
    username: "اسم المستخدم",
    usernameHint: "مثال: hamzeh.shokrgozar",
    titleField: "المسمى المهني",
    titlePlaceholder: "مثال: معماري وباحث في العمارة",
    bio: "نبذة مهنية",
    bioPlaceholder: "اكتب عن تخصصك ومنهجك وخبرتك المهنية...",
    roles: "الأدوار المهنية",
    rolesHint: "يمكنك اختيار أكثر من دور.",
    experience: "الخبرة المهنية",
    years: "سنوات الخبرة",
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
    verification: "توثيق ARCH.WORLD",
    verificationText:
      "بعد إكمال ملفك الشخصي يمكنك طلب التوثيق المهني.",
    save: "حفظ الملف",
    saved: "تم حفظ الملف بنجاح.",
  },
};

export default function ProfilePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const [locale, setLocale] = useState<Locale>("fa");

  useState(() => {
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
  });

  const t = text[locale];

  const [selectedRoles, setSelectedRoles] = useState<string[]>([]);
  const [skills, setSkills] = useState<string[]>([]);
  const [skillInput, setSkillInput] = useState("");
  const [saved, setSaved] = useState(false);

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    username: "",
    professionalTitle: "",
    bio: "",
    years: "",
    institution: "",
    degree: "",
    field: "",
    website: "",
    linkedin: "",
    instagram: "",
  });

  function updateField(key: keyof typeof form, value: string) {
    setForm((current) => ({
      ...current,
      [key]: value,
    }));
  }

  function toggleRole(role: string) {
    setSelectedRoles((current) =>
      current.includes(role)
        ? current.filter((item) => item !== role)
        : [...current, role]
    );
  }

  function addSkill() {
    const value = skillInput.trim();

    if (!value || skills.includes(value)) {
      return;
    }

    setSkills((current) => [...current, value]);
    setSkillInput("");
  }

  function removeSkill(skill: string) {
    setSkills((current) => current.filter((item) => item !== skill));
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaved(true);

    window.setTimeout(() => {
      setSaved(false);
    }, 3000);
  }

  return (
    <main className="page">
      <div className="container">
        <div
          style={{
            maxWidth: 920,
            margin: "0 auto",
          }}
        >
          <div
            style={{
              marginBottom: 36,
              paddingBottom: 28,
              borderBottom: "1px solid rgba(0,0,0,.08)",
            }}
          >
            <div
              style={{
                fontSize: 13,
                fontWeight: 700,
                letterSpacing: ".08em",
                textTransform: "uppercase",
                opacity: 0.55,
                marginBottom: 12,
              }}
            >
              ARCH.WORLD
            </div>

            <h1
              style={{
                fontSize: "clamp(32px, 5vw, 54px)",
                lineHeight: 1.1,
                margin: 0,
              }}
            >
              {t.title}
            </h1>

            <p
              style={{
                maxWidth: 700,
                marginTop: 16,
                fontSize: 17,
                lineHeight: 1.9,
                opacity: 0.72,
              }}
            >
              {t.subtitle}
            </p>
          </div>

          <form onSubmit={handleSubmit}>
            <section
              style={{
                background: "rgba(255,255,255,.72)",
                border: "1px solid rgba(0,0,0,.08)",
                borderRadius: 24,
                padding: 28,
                marginBottom: 20,
              }}
            >
              <h2 style={{ marginTop: 0 }}>{t.identity}</h2>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))",
                  gap: 18,
                }}
              >
                <label>
                  {t.firstName}
                  <input
                    value={form.firstName}
                    onChange={(e) =>
                      updateField("firstName", e.target.value)
                    }
                    style={inputStyle}
                  />
                </label>

                <label>
                  {t.lastName}
                  <input
                    value={form.lastName}
                    onChange={(e) =>
                      updateField("lastName", e.target.value)
                    }
                    style={inputStyle}
                  />
                </label>

                <label>
                  {t.username}
                  <input
                    value={form.username}
                    onChange={(e) =>
                      updateField("username", e.target.value)
                    }
                    placeholder={t.usernameHint}
                    style={inputStyle}
                  />
                </label>

                <label>
                  {t.titleField}
                  <input
                    value={form.professionalTitle}
                    onChange={(e) =>
                      updateField("professionalTitle", e.target.value)
                    }
                    placeholder={t.titlePlaceholder}
                    style={inputStyle}
                  />
                </label>
              </div>

              <label style={{ display: "block", marginTop: 18 }}>
                {t.bio}
                <textarea
                  value={form.bio}
                  onChange={(e) => updateField("bio", e.target.value)}
                  placeholder={t.bioPlaceholder}
                  rows={6}
                  style={textareaStyle}
                />
              </label>
            </section>

            <section
              style={{
                background: "rgba(255,255,255,.72)",
                border: "1px solid rgba(0,0,0,.08)",
                borderRadius: 24,
                padding: 28,
                marginBottom: 20,
              }}
            >
              <h2 style={{ marginTop: 0 }}>{t.roles}</h2>

              <p style={{ opacity: 0.65, marginTop: -8 }}>
                {t.rolesHint}
              </p>

              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: 10,
                  marginTop: 20,
                }}
              >
                {roles.map((role) => {
                  const active = selectedRoles.includes(role.value);

                  return (
                    <button
                      key={role.value}
                      type="button"
                      onClick={() => toggleRole(role.value)}
                      style={{
                        border: active
                          ? "1px solid #222"
                          : "1px solid rgba(0,0,0,.12)",
                        background: active ? "#222" : "transparent",
                        color: active ? "#fff" : "inherit",
                        borderRadius: 999,
                        padding: "10px 16px",
                        cursor: "pointer",
                        fontSize: 14,
                      }}
                    >
                      {role.labels[locale]}
                    </button>
                  );
                })}
              </div>
            </section>

            <section
              style={{
                background: "rgba(255,255,255,.72)",
                border: "1px solid rgba(0,0,0,.08)",
                borderRadius: 24,
                padding: 28,
                marginBottom: 20,
              }}
            >
              <h2 style={{ marginTop: 0 }}>{t.experience}</h2>

              <label style={{ display: "block", maxWidth: 300 }}>
                {t.years}
                <input
                  type="number"
                  min="0"
                  value={form.years}
                  onChange={(e) => updateField("years", e.target.value)}
                  style={inputStyle}
                />
              </label>

              <h3 style={{ marginTop: 30 }}>{t.skills}</h3>

              <div
                style={{
                  display: "flex",
                  gap: 10,
                  flexWrap: "wrap",
                  marginTop: 12,
                }}
              >
                <input
                  value={skillInput}
                  onChange={(e) => setSkillInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      addSkill();
                    }
                  }}
                  placeholder={t.skillPlaceholder}
                  style={{
                    ...inputStyle,
                    flex: "1 1 260px",
                  }}
                />

                <button type="button" onClick={addSkill} style={secondaryButton}>
                  {t.add}
                </button>
              </div>

              {skills.length > 0 && (
                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: 8,
                    marginTop: 16,
                  }}
                >
                  {skills.map((skill) => (
                    <button
                      type="button"
                      key={skill}
                      onClick={() => removeSkill(skill)}
                      style={{
                        border: "1px solid rgba(0,0,0,.1)",
                        background: "#f4f1ed",
                        borderRadius: 999,
                        padding: "8px 12px",
                        cursor: "pointer",
                      }}
                    >
                      {skill} ×
                    </button>
                  ))}
                </div>
              )}
            </section>

            <section
              style={{
                background: "rgba(255,255,255,.72)",
                border: "1px solid rgba(0,0,0,.08)",
                borderRadius: 24,
                padding: 28,
                marginBottom: 20,
              }}
            >
              <h2 style={{ marginTop: 0 }}>{t.education}</h2>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))",
                  gap: 18,
                }}
              >
                <label>
                  {t.institution}
                  <input
                    value={form.institution}
                    onChange={(e) =>
                      updateField("institution", e.target.value)
                    }
                    style={inputStyle}
                  />
                </label>

                <label>
                  {t.degree}
                  <input
                    value={form.degree}
                    onChange={(e) => updateField("degree", e.target.value)}
                    style={inputStyle}
                  />
                </label>

                <label>
                  {t.field}
                  <input
                    value={form.field}
                    onChange={(e) => updateField("field", e.target.value)}
                    style={inputStyle}
                  />
                </label>
              </div>
            </section>

            <section
              style={{
                background: "rgba(255,255,255,.72)",
                border: "1px solid rgba(0,0,0,.08)",
                borderRadius: 24,
                padding: 28,
                marginBottom: 20,
              }}
            >
              <h2 style={{ marginTop: 0 }}>{t.links}</h2>

              <div style={{ display: "grid", gap: 18 }}>
                <label>
                  {t.website}
                  <input
                    value={form.website}
                    onChange={(e) => updateField("website", e.target.value)}
                    style={inputStyle}
                  />
                </label>

                <label>
                  {t.linkedin}
                  <input
                    value={form.linkedin}
                    onChange={(e) => updateField("linkedin", e.target.value)}
                    style={inputStyle}
                  />
                </label>

                <label>
                  {t.instagram}
                  <input
                    value={form.instagram}
                    onChange={(e) => updateField("instagram", e.target.value)}
                    style={inputStyle}
                  />
                </label>
              </div>
            </section>

            <section
              style={{
                background: "rgba(30,30,30,.04)",
                border: "1px solid rgba(0,0,0,.08)",
                borderRadius: 24,
                padding: 28,
                marginBottom: 24,
              }}
            >
              <h2 style={{ marginTop: 0 }}>{t.verification}</h2>
              <p
                style={{
                  lineHeight: 1.9,
                  opacity: 0.7,
                  marginBottom: 0,
                }}
              >
                {t.verificationText}
              </p>
            </section>

            {saved && (
              <div
                style={{
                  padding: "14px 18px",
                  borderRadius: 14,
                  background: "#e8f5e9",
                  marginBottom: 18,
                }}
              >
                {t.saved}
              </div>
            )}

            <button type="submit" style={primaryButton}>
              {t.save}
            </button>
          </form>
        </div>
      </div>
    </main>
  );
}

const inputStyle: React.CSSProperties = {
  width: "100%",
  boxSizing: "border-box",
  marginTop: 8,
  padding: "13px 14px",
  borderRadius: 12,
  border: "1px solid rgba(0,0,0,.14)",
  background: "rgba(255,255,255,.85)",
  font: "inherit",
  outline: "none",
};

const textareaStyle: React.CSSProperties = {
  ...inputStyle,
  resize: "vertical",
  lineHeight: 1.8,
};

const primaryButton: React.CSSProperties = {
  width: "100%",
  padding: "15px 20px",
  border: 0,
  borderRadius: 14,
  background: "#222",
  color: "#fff",
  font: "inherit",
  fontWeight: 700,
  cursor: "pointer",
};

const secondaryButton: React.CSSProperties = {
  padding: "13px 18px",
  borderRadius: 12,
  border: "1px solid rgba(0,0,0,.14)",
  background: "transparent",
  font: "inherit",
  cursor: "pointer",
};