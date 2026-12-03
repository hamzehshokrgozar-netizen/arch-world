"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useMemo, useState } from "react";

type Locale = "fa" | "en" | "tr" | "ar";
type Category = "all" | "project" | "idea" | "opportunity" | "land" | "challenge";

type CreateItem = {
  id: string;
  category: Exclude<Category, "all">;
  href?: string;
  active: boolean;
  icon: string;
  title: Record<Locale, string>;
  description: Record<Locale, string>;
  status: Record<Locale, string>;
};

const TEXT: Record<Locale, Record<string, string>> = {
  fa: {
    heading: "فضای ایجاد",
    subtitle: "ایده‌ها، پروژه‌ها و فرصت‌های خود را در ARCH.WORLD توسعه دهید.",
    search: "جست‌وجو در امکانات ایجاد...",
    all: "همه",
    project: "پروژه",
    idea: "ایده",
    opportunity: "فرصت",
    land: "زمین و مکان",
    challenge: "چالش",
    ready: "قابل استفاده",
    preparing: "در حال آماده‌سازی",
    browse: "مشاهده مسابقات",
    browseDescription: "مسابقات معماری و طراحی را بررسی و کشف کنید.",
    noResults: "موردی مطابق جست‌وجوی شما پیدا نشد.",
    create: "ورود به بخش ایجاد",
    disabled: "این قابلیت هنوز فعال نشده است.",
  },
  en: {
    heading: "Create Workspace",
    subtitle: "Develop your ideas, projects and opportunities on ARCH.WORLD.",
    search: "Search creation tools...",
    all: "All",
    project: "Project",
    idea: "Idea",
    opportunity: "Opportunity",
    land: "Land & Place",
    challenge: "Challenge",
    ready: "Available",
    preparing: "In preparation",
    browse: "Browse competitions",
    browseDescription: "Explore architecture and design competitions.",
    noResults: "No matching creation tools found.",
    create: "Open workspace",
    disabled: "This capability is not available yet.",
  },
  tr: {
    heading: "Oluşturma Alanı",
    subtitle: "ARCH.WORLD üzerinde fikirlerinizi, projelerinizi ve fırsatlarınızı geliştirin.",
    search: "Oluşturma araçlarında ara...",
    all: "Tümü",
    project: "Proje",
    idea: "Fikir",
    opportunity: "Fırsat",
    land: "Arazi ve Mekân",
    challenge: "Challenge",
    ready: "Kullanılabilir",
    preparing: "Hazırlanıyor",
    browse: "Yarışmaları keşfet",
    browseDescription: "Mimarlık ve tasarım yarışmalarını keşfedin.",
    noResults: "Aramanızla eşleşen bir araç bulunamadı.",
    create: "Çalışma alanını aç",
    disabled: "Bu özellik henüz kullanılamıyor.",
  },
  ar: {
    heading: "مساحة الإنشاء",
    subtitle: "طوّر أفكارك ومشاريعك وفرصك على ARCH.WORLD.",
    search: "ابحث في أدوات الإنشاء...",
    all: "الكل",
    project: "مشروع",
    idea: "فكرة",
    opportunity: "فرصة",
    land: "أرض ومكان",
    challenge: "تحدٍ",
    ready: "متاح",
    preparing: "قيد الإعداد",
    browse: "استكشاف المسابقات",
    browseDescription: "استكشف مسابقات العمارة والتصميم.",
    noResults: "لم يتم العثور على نتائج مطابقة.",
    create: "فتح مساحة العمل",
    disabled: "هذه الميزة غير متاحة بعد.",
  },
};

const ITEMS: CreateItem[] = [
  {
    id: "idea",
    category: "idea",
    href: "/create/idea",
    active: true,
    icon: "💡",
    title: {
      fa: "ایجاد ایده",
      en: "Create Idea",
      tr: "Fikir Oluştur",
      ar: "إنشاء فكرة",
    },
    description: {
      fa: "ثبت و توسعه ایده‌های خلاقانه و تخصصی.",
      en: "Capture and develop creative and professional ideas.",
      tr: "Yaratıcı ve profesyonel fikirlerinizi geliştirin.",
      ar: "سجّل وطوّر الأفكار الإبداعية والمهنية.",
    },
    status: {
      fa: "قابل استفاده",
      en: "Available",
      tr: "Kullanılabilir",
      ar: "متاح",
    },
  },
  {
    id: "land",
    category: "land",
    href: "/create/land",
    active: true,
    icon: "🌍",
    title: {
      fa: "ثبت زمین و مکان",
      en: "Create Land & Place",
      tr: "Arazi ve Mekân Oluştur",
      ar: "إنشاء أرض ومكان",
    },
    description: {
      fa: "ثبت و معرفی زمین‌ها، مکان‌ها و بسترهای پروژه.",
      en: "Register places, land and project locations.",
      tr: "Arazi, mekân ve proje konumlarını kaydedin.",
      ar: "سجّل الأراضي والأماكن ومواقع المشاريع.",
    },
    status: {
      fa: "قابل استفاده",
      en: "Available",
      tr: "Kullanılabilir",
      ar: "متاح",
    },
  },
  {
    id: "challenge",
    category: "challenge",
    href: "/create/challenge",
    active: true,
    icon: "🎯",
    title: {
      fa: "ایجاد چالش",
      en: "Create Challenge",
      tr: "Challenge Oluştur",
      ar: "إنشاء تحدٍ",
    },
    description: {
      fa: "تعریف مسئله و دعوت به ارائه راهکار.",
      en: "Define a problem and invite solutions.",
      tr: "Bir problem tanımlayın ve çözüm çağrısı yapın.",
      ar: "حدّد مشكلة وادعُ إلى تقديم الحلول.",
    },
    status: {
      fa: "قابل استفاده",
      en: "Available",
      tr: "Kullanılabilir",
      ar: "متاح",
    },
  },
  {
    id: "opportunity",
    category: "opportunity",
    href: "/create/opportunity",
    active: true,
    icon: "🚀",
    title: {
      fa: "ایجاد فرصت",
      en: "Create Opportunity",
      tr: "Fırsat Oluştur",
      ar: "إنشاء فرصة",
    },
    description: {
      fa: "تعریف فرصت حرفه‌ای، پروژه یا همکاری.",
      en: "Define a professional opportunity, project or collaboration.",
      tr: "Profesyonel fırsat, proje veya iş birliği oluşturun.",
      ar: "أنشئ فرصة مهنية أو مشروعًا أو تعاونًا.",
    },
    status: {
      fa: "قابل استفاده",
      en: "Available",
      tr: "Kullanılabilir",
      ar: "متاح",
    },
  },
  {
    id: "project",
    category: "project",
    active: false,
    icon: "🏗️",
    title: {
      fa: "ایجاد پروژه",
      en: "Create Project",
      tr: "Proje Oluştur",
      ar: "إنشاء مشروع",
    },
    description: {
      fa: "فضای ایجاد و مدیریت پروژه در حال توسعه است.",
      en: "Project creation and management workspace is under development.",
      tr: "Proje oluşturma ve yönetim alanı geliştiriliyor.",
      ar: "مساحة إنشاء وإدارة المشاريع قيد التطوير.",
    },
    status: {
      fa: "در حال آماده‌سازی",
      en: "In preparation",
      tr: "Hazırlanıyor",
      ar: "قيد الإعداد",
    },
  },
];

export default function CreatePage() {
  const params = useParams();
  const rawLocale = params?.locale;
  const locale: Locale =
    rawLocale === "en" || rawLocale === "tr" || rawLocale === "ar"
      ? rawLocale
      : "fa";

  const t = TEXT[locale];
  const isRTL = locale === "fa" || locale === "ar";

  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<Category>("all");

  const filteredItems = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase();

    return ITEMS.filter((item) => {
      const matchesCategory =
        category === "all" || item.category === category;

      const searchableText = [
        item.title[locale],
        item.description[locale],
        item.category,
      ]
        .join(" ")
        .toLocaleLowerCase();

      const matchesQuery =
        !normalizedQuery || searchableText.includes(normalizedQuery);

      return matchesCategory && matchesQuery;
    });
  }, [query, category, locale]);

  const categories: Category[] = [
    "all",
    "project",
    "idea",
    "opportunity",
    "land",
    "challenge",
  ];

  const label: Record<Category, string> = {
    all: t.all,
    project: t.project,
    idea: t.idea,
    opportunity: t.opportunity,
    land: t.land,
    challenge: t.challenge,
  };

  return (
    <main
      className="platform-page"
      dir={isRTL ? "rtl" : "ltr"}
      lang={locale}
      style={{ maxWidth: 1280, margin: "0 auto", padding: "24px 20px 64px" }}
    >
      <header className="page-hero" style={{ marginBottom: 28 }}>
        <h1>{t.heading}</h1>
        <p>{t.subtitle}</p>
      </header>

      <section
        aria-label={t.heading}
        style={{
          display: "grid",
          gap: 16,
          marginBottom: 28,
        }}
      >
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder={t.search}
          aria-label={t.search}
          style={{
            width: "100%",
            minHeight: 48,
            padding: "12px 16px",
            borderRadius: 12,
            border: "1px solid var(--border, #d0d5dd)",
            background: "var(--card, #fff)",
            color: "inherit",
            font: "inherit",
            boxSizing: "border-box",
          }}
        />

        <div
          role="group"
          aria-label={t.all}
          style={{ display: "flex", flexWrap: "wrap", gap: 8 }}
        >
          {categories.map((item) => {
            const selected = category === item;

            return (
              <button
                key={item}
                type="button"
                onClick={() => setCategory(item)}
                aria-pressed={selected}
                style={{
                  padding: "9px 15px",
                  borderRadius: 999,
                  border: "1px solid",
                  borderColor: selected
                    ? "var(--primary, #2563eb)"
                    : "var(--border, #d0d5dd)",
                  background: selected
                    ? "var(--primary, #2563eb)"
                    : "transparent",
                  color: selected ? "#fff" : "inherit",
                  cursor: "pointer",
                  font: "inherit",
                }}
              >
                {label[item]}
              </button>
            );
          })}
        </div>
      </section>

      <section className="create-grid" aria-live="polite">
        {filteredItems.length === 0 ? (
          <p>{t.noResults}</p>
        ) : (
          filteredItems.map((item) => {
            const content = (
              <>
                <div style={{ fontSize: 28, marginBottom: 12 }}>{item.icon}</div>
                <h2>{item.title[locale]}</h2>
                <p>{item.description[locale]}</p>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    flexWrap: "wrap",
                    gap: 8,
                    marginTop: 16,
                  }}
                >
                  <span
                    style={{
                      fontSize: 13,
                      opacity: 0.8,
                    }}
                  >
                    {item.status[locale]}
                  </span>
                  {item.active && (
                    <span style={{ fontWeight: 600 }}>{t.create} ←</span>
                  )}
                </div>
              </>
            );

            return item.active && item.href ? (
              <Link
                key={item.id}
                href={`/${locale}${item.href}`}
                className="create-card"
                style={{ textDecoration: "none", color: "inherit" }}
              >
                {content}
              </Link>
            ) : (
              <article
                key={item.id}
                className="create-card"
                aria-disabled="true"
                style={{ opacity: 0.7, cursor: "not-allowed" }}
              >
                {content}
              </article>
            );
          })
        )}
      </section>

      <section
        style={{
          marginTop: 36,
          padding: 20,
          border: "1px solid var(--border, #d0d5dd)",
          borderRadius: 16,
        }}
      >
        <h2>{t.browse}</h2>
        <p>{t.browseDescription}</p>
        <Link href={`/${locale}/competitions`}>
          {t.browse} ←
        </Link>
      </section>
    </main>
  );
}