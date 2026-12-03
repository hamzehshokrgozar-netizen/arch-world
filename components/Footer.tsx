"use client";

import { useEffect, useState } from "react";

import Link from "next/link";
import { useParams } from "next/navigation";

const footerText = {
  fa: {
    description:
      "پلتفرمی جهانی برای معماری، طراحی و شهرسازی؛ برای اتصال ایده‌ها، افراد، پروژه‌ها، مسابقات و فرصت‌ها.",
    discover: "کاوش",
    ecosystem: "اکوسیستم",
    platform: "پلتفرم",
    explore: "کاوش",
    competitions: "مسابقات",
    projects: "پروژه‌ها",
    ideas: "ایده‌ها",
    challenges: "چالش‌ها",
    land: "زمین",
    opportunities: "فرصت‌ها",
    people: "افراد",
    create: "ایجاد",
    jury: "داوری",
    organizers: "برگزارکنندگان",
    profile: "پروفایل",
    tagline: "معماری · طراحی · شهرسازی",
  },
  en: {
    description:
      "A global platform for architecture, design and urbanism — connecting ideas, people, projects, competitions and opportunities.",
    discover: "Discover",
    ecosystem: "Ecosystem",
    platform: "Platform",
    explore: "Explore",
    competitions: "Competitions",
    projects: "Projects",
    ideas: "Ideas",
    challenges: "Challenges",
    land: "Land",
    opportunities: "Opportunities",
    people: "People",
    create: "Create",
    jury: "Jury",
    organizers: "Organizers",
    profile: "Profile",
    tagline: "Architecture · Design · Urbanism",
  },
  tr: {
    description:
      "Mimarlık, tasarım ve şehircilik için fikirleri, insanları, projeleri, yarışmaları ve fırsatları birbirine bağlayan küresel platform.",
    discover: "Keşfet",
    ecosystem: "Ekosistem",
    platform: "Platform",
    explore: "Keşfet",
    competitions: "Yarışmalar",
    projects: "Projeler",
    ideas: "Fikirler",
    challenges: "Meydan Okumalar",
    land: "Arazi",
    opportunities: "Fırsatlar",
    people: "İnsanlar",
    create: "Oluştur",
    jury: "Jüri",
    organizers: "Organizatörler",
    profile: "Profil",
    tagline: "Mimarlık · Tasarım · Şehircilik",
  },
  ar: {
    description:
      "منصة عالمية للهندسة المعمارية والتصميم والتخطيط العمراني، تربط الأفكار والأشخاص والمشاريع والمسابقات والفرص.",
    discover: "اكتشف",
    ecosystem: "النظام البيئي",
    platform: "المنصة",
    explore: "استكشف",
    competitions: "المسابقات",
    projects: "المشاريع",
    ideas: "الأفكار",
    challenges: "التحديات",
    land: "الأراضي",
    opportunities: "الفرص",
    people: "الأشخاص",
    create: "إنشاء",
    jury: "التحكيم",
    organizers: "المنظمون",
    profile: "الملف الشخصي",
    tagline: "الهندسة المعمارية · التصميم · التخطيط العمراني",
  },
} as const;

export default function Footer() {
  const params = useParams<{ locale?: string }>();

  const locale =
    params?.locale === "en" ||
    params?.locale === "tr" ||
    params?.locale === "ar"
      ? params.locale
      : "fa";

  const t = footerText[locale];

  const [footerCmsDescription, setFooterCmsDescription] = useState("");

  useEffect(() => {
    let cancelled = false;

    async function loadFooterSettings() {
      try {
        const response = await fetch(
          `/api/site-settings?key=home.${locale}`,
          { cache: "no-store" }
        );

        if (!response.ok) {
          return;
        }

        const data = await response.json();

        if (!cancelled) {
          const description =
            data?.setting?.value?.footer?.description?.trim() || "";

          setFooterCmsDescription(description);
        }
      } catch (error) {
        console.error("FOOTER_SITE_SETTINGS_LOAD_ERROR", error);
      }
    }

    loadFooterSettings();

    return () => {
      cancelled = true;
    };
  }, [locale]);

  const footerDescription =
    footerCmsDescription || t.description;

  const href = (path: string) => `/${locale}${path}`;

  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link href={`/${locale}`} className="brand">
              <span className="brand-mark">A</span>
              <span className="brand-text">ARCH.WORLD</span>
            </Link>

            <p>{footerDescription}</p>
          </div>

          <div className="footer-column">
            <h3>{t.discover}</h3>
            <Link href={href("/explore")}>{t.explore}</Link>
            <Link href={href("/competitions")}>{t.competitions}</Link>
            <Link href={href("/projects")}>{t.projects}</Link>
            <Link href={href("/ideas")}>{t.ideas}</Link>
          </div>

          <div className="footer-column">
            <h3>{t.ecosystem}</h3>
            <Link href={href("/challenges")}>{t.challenges}</Link>
            <Link href={href("/land")}>{t.land}</Link>
            <Link href={href("/opportunities")}>{t.opportunities}</Link>
            <Link href={href("/people")}>{t.people}</Link>
          </div>

          <div className="footer-column">
            <h3>{t.platform}</h3>
            <Link href={href("/create")}>{t.create}</Link>
            <Link href={href("/jury")}>{t.jury}</Link>
            <Link href={href("/organizers")}>{t.organizers}</Link>
            <Link href={href("/profile")}>{t.profile}</Link>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} ARCH.WORLD</span>
          <span>{t.tagline}</span>
        </div>
      </div>
    </footer>
  );
}

