"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, ArrowUpRight, Globe2, Layers3, Lightbulb, Sparkles } from "lucide-react";
import { useParams } from "next/navigation";


const homeText = {
  fa: {
    people: "افراد",
    projects: "پروژه‌ها",
    competitions: "مسابقات",
    ideas: "ایده‌ها",
    idea: "ایده",
    problem: "مسئله",
    project: "پروژه",
    result: "نتیجه",
    exploreEcosystem: "کاوش در اکوسیستم",
    scrollToExplore: "برای کاوش به پایین بروید",
  },
  en: {
    people: "People",
    projects: "Projects",
    competitions: "Competitions",
    ideas: "Ideas",
    idea: "Idea",
    problem: "Problem",
    project: "Project",
    result: "Outcome",
    exploreEcosystem: "Explore the ecosystem",
    scrollToExplore: "SCROLL TO EXPLORE",
  },
  tr: {
    people: "İnsanlar",
    projects: "Projeler",
    competitions: "Yarışmalar",
    ideas: "Fikirler",
    idea: "Fikir",
    problem: "Problem",
    project: "Proje",
    result: "Sonuç",
    exploreEcosystem: "Ekosistemi keşfet",
    scrollToExplore: "KEŞFETMEK İÇİN KAYDIRIN",
  },
  ar: {
    people: "الأشخاص",
    projects: "المشاريع",
    competitions: "المسابقات",
    ideas: "الأفكار",
    idea: "الفكرة",
    problem: "المشكلة",
    project: "المشروع",
    result: "النتيجة",
    exploreEcosystem: "استكشف المنظومة",
    scrollToExplore: "مرّر لاستكشاف المنصة",
  },
} as const;

const content = {
  fa: {
    eyebrow: "ARCH.WORLD / پلتفرم جهانی معماری",
    title: "ایده‌ها را به\nپروژه تبدیل کن.",
    description:
      "اکوسیستمی جهانی برای معماری، طراحی و شهرسازی؛ برای کشف فرصت‌ها، ساخت پروژه، شرکت در مسابقات و ایجاد اعتبار حرفه‌ای.",
    primary: "کاوش پلتفرم",
    secondary: "شروع یک پروژه",
    exploreTitle: "جهانی برای معماری.",
    exploreText:
      "مسابقات، چالش‌ها، ایده‌ها، پروژه‌ها، زمین و فرصت‌ها در یک محیط به‌هم‌پیوسته.",
    loopTitle: "از مسئله تا نتیجه.",
    loopText:
      "ARCH.WORLD مسیر کامل یک پروژه را به هم متصل می‌کند؛ از مسئله یا ایده تا پروژه، مسابقه، داوری و نتیجه.",
    globalTitle: "شبکه‌ای جهانی از افراد و ایده‌ها.",
    globalText:
      "معماران، طراحان، شهرسازان، دانشجویان، کارفرمایان، برگزارکنندگان و داوران را در یک اکوسیستم حرفه‌ای به هم متصل کنید.",
    ctaTitle: "جایگاه خود را در دنیای معماری بساز.",
    ctaText:
      "پروژه، ایده، چالش یا فرصت خود را منتشر کن و به شبکه جهانی ARCH.WORLD بپیوند.",
    create: "ایجاد",
  },
  en: {
    eyebrow: "ARCH.WORLD / GLOBAL ARCHITECTURE PLATFORM",
    title: "Turn ideas into\nprojects.",
    description:
      "A global ecosystem for architecture, design and urbanism — built to discover opportunities, create projects, enter competitions and build reputation.",
    primary: "Explore platform",
    secondary: "Start a project",
    exploreTitle: "A world for architecture.",
    exploreText:
      "Competitions, challenges, ideas, projects, land and opportunities in one connected environment.",
    loopTitle: "From problem to outcome.",
    loopText:
      "ARCH.WORLD connects the complete project journey — from a problem or idea to project, competition, jury and result.",
    globalTitle: "A global network of people and ideas.",
    globalText:
      "Connect architects, designers, urbanists, students, clients, organizers and jurors in one professional ecosystem.",
    ctaTitle: "Build your place in the architecture world.",
    ctaText:
      "Publish a project, idea, challenge or opportunity and become part of the ARCH.WORLD global network.",
    create: "Create",
  },
  tr: {
    eyebrow: "ARCH.WORLD / KÜRESEL MİMARLIK PLATFORMU",
    title: "Fikirleri\nprojelere dönüştür.",
    description:
      "Mimarlık, tasarım ve şehircilik için küresel bir ekosistem. Fırsatları keşfet, projeler üret, yarışmalara katıl ve görünür ol.",
    primary: "Platformu keşfet",
    secondary: "Proje başlat",
    exploreTitle: "Mimarlık için bir dünya.",
    exploreText:
      "Yarışmalar, meydan okumalar, fikirler, projeler, araziler ve fırsatlar tek bir bağlantılı ortamda.",
    loopTitle: "Problemden sonuca.",
    loopText:
      "ARCH.WORLD bir projenin tüm yolculuğunu birbirine bağlar: problem veya fikirden projeye, yarışmaya, jüriye ve sonuca.",
    globalTitle: "İnsanlar ve fikirlerden oluşan küresel ağ.",
    globalText:
      "Mimarları, tasarımcıları, şehir plancılarını, öğrencileri, müşterileri, organizatörleri ve jüri üyelerini tek bir profesyonel ekosistemde buluştur.",
    ctaTitle: "Mimarlık dünyasındaki yerini oluştur.",
    ctaText:
      "Proje, fikir, meydan okuma veya fırsatını yayınla ve ARCH.WORLD küresel ağına katıl.",
    create: "Oluştur",
  },
  ar: {
    eyebrow: "ARCH.WORLD / منصة العمارة العالمية",
    title: "حوّل الأفكار إلى\nمشاريع.",
    description:
      "منظومة عالمية للعمارة والتصميم والتخطيط الحضري، لاكتشاف الفرص وإنشاء المشاريع والمشاركة في المسابقات وبناء السمعة المهنية.",
    primary: "استكشف المنصة",
    secondary: "ابدأ مشروعًا",
    exploreTitle: "عالم للعمارة.",
    exploreText:
      "مسابقات وتحديات وأفكار ومشاريع وأراضٍ وفرص في بيئة واحدة مترابطة.",
    loopTitle: "من المشكلة إلى النتيجة.",
    loopText:
      "تربط ARCH.WORLD رحلة المشروع كاملة، من المشكلة أو الفكرة إلى المشروع والمسابقة وهيئة التحكيم والنتيجة.",
    globalTitle: "شبكة عالمية من الأشخاص والأفكار.",
    globalText:
      "اربط المعماريين والمصممين والمخططين الحضريين والطلاب والعملاء والمنظمين والمحكمين في منظومة مهنية واحدة.",
    ctaTitle: "ابنِ مكانك في عالم العمارة.",
    ctaText:
      "انشر مشروعًا أو فكرة أو تحديًا أو فرصة وانضم إلى شبكة ARCH.WORLD العالمية.",
    create: "إنشاء",
  },
} as const;

export default function HomePage() {
  const params = useParams<{ locale?: string }>();
  const locale =
    params?.locale === "en" || params?.locale === "tr" || params?.locale === "ar"
      ? params.locale
      : "fa";

  const [editorContent, setEditorContent] = useState<any>(null);

  useEffect(() => {
    let cancelled = false;

    async function loadSiteSettings() {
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
          setEditorContent(data?.setting?.value ?? null);
        }
      } catch (error) {
        console.error("HOME_SITE_SETTINGS_LOAD_ERROR", error);
      }
    }

    loadSiteSettings();


  return () => {
      cancelled = true;
    };
  }, [locale]);

  const base = content[locale];

const cmsExploreTitle =
  editorContent?.explore?.title?.trim() || base.exploreTitle;

const cmsExploreText =
  editorContent?.explore?.description?.trim() || base.exploreText;

const cmsLoopTitle =
  editorContent?.loop?.title?.trim() || base.loopTitle;

const cmsLoopText =
  editorContent?.loop?.description?.trim() || base.loopText;

const cmsGlobalTitle =
  editorContent?.globalNetwork?.title?.trim() || base.globalTitle;

const cmsGlobalText =
  editorContent?.globalNetwork?.description?.trim() || base.globalText;
const cmsCtaTitle =
  editorContent?.cta?.title?.trim() || base.ctaTitle;

const cmsCtaText =
  editorContent?.cta?.description?.trim() || base.ctaText;

  const t = {
    ...base,

    title:
      editorContent?.hero?.title?.trim() ||
      base.title,

    description:
      editorContent?.hero?.description?.trim() ||
      base.description,

    primary:
      editorContent?.hero?.primaryButton?.trim() ||
      base.primary,

    secondary:
      editorContent?.hero?.secondaryButton?.trim() ||
      base.secondary,

    ctaTitle:
      editorContent?.cta?.title?.trim() ||
      base.ctaTitle,

    ctaText:
      editorContent?.cta?.description?.trim() ||
      base.ctaText,

    create:
      editorContent?.cta?.button?.trim() ||
      base.create,

    featuredCompetitionsTitle:
      editorContent?.featuredCompetitions?.title?.trim() ||
      homeText[locale].competitions,

    projectsTitle:
      editorContent?.projects?.title?.trim() ||
      homeText[locale].projects,

    ideasTitle:
      editorContent?.ideas?.title?.trim() ||
      homeText[locale].ideas,
  };

  const showCompetitions =
    editorContent?.featuredCompetitions?.enabled !== false;

  const showProjects =
    editorContent?.projects?.enabled !== false;

  const showIdeas =
    editorContent?.ideas?.enabled !== false;
  return (
    <main className="aw-home">
      <section className="aw-home-hero">
        <div className="aw-home-hero-grid">
          <div className="aw-home-hero-copy">
            <div className="aw-eyebrow">
              <span className="aw-eyebrow-line" />
              <span>{t.eyebrow}</span>
            </div>

            <h1>{t.title}</h1>

            <p className="aw-home-lead">{t.description}</p>

            <div className="aw-home-actions">
              <Link href={`/${locale}/explore`} className="aw-button aw-button-dark">
                {t.primary}
                <ArrowRight size={17} />
              </Link>

              <Link href={`/${locale}/create/project`} className="aw-button aw-button-light">
                {t.secondary}
                <ArrowUpRight size={17} />
              </Link>
            </div>
          </div>

          <div className="aw-home-hero-art" aria-hidden="true">
            <div className="aw-art-frame">
              <div className="aw-art-label">01 / WORLD</div>
              <div className="aw-art-square" />
              <div className="aw-art-circle" />
              <div className="aw-art-line aw-art-line-one" />
              <div className="aw-art-line aw-art-line-two" />
              <div className="aw-art-dot" />
            </div>
          </div>
        </div>

        <div className="aw-home-scroll">
          <span>{homeText[locale].scrollToExplore}</span>
          <span className="aw-scroll-line" />
        </div>
      </section>

      <section className="aw-home-section aw-home-explore">
        <div className="aw-home-section-head">
          <div className="aw-section-number">01</div>
          <div>
            <h2>{cmsExploreTitle}</h2>
            <p>{cmsExploreText}</p>
          </div>
        </div>

        <div className="aw-home-feature-grid">
          {showCompetitions && (
            <Link href={`/${locale}/competitions`} className="aw-home-feature">
              <span className="aw-feature-icon"><Sparkles size={22} /></span>
              <strong>{t.featuredCompetitionsTitle}</strong>
              <span className="aw-feature-arrow"><ArrowUpRight size={18} /></span>
            </Link>
          )}

          {showProjects && (
            <Link href={`/${locale}/projects`} className="aw-home-feature">
              <span className="aw-feature-icon"><Layers3 size={22} /></span>
              <strong>{t.projectsTitle}</strong>
              <span className="aw-feature-arrow"><ArrowUpRight size={18} /></span>
            </Link>
          )}
          {showIdeas && (
            <Link href={`/${locale}/ideas`} className="aw-home-feature">
              <span className="aw-feature-icon"><Lightbulb size={22} /></span>
              <strong>{t.ideasTitle}</strong>
              <span className="aw-feature-arrow"><ArrowUpRight size={18} /></span>
            </Link>
          )}

          <Link href={`/${locale}/people`} className="aw-home-feature">
            <span className="aw-feature-icon"><Globe2 size={22} /></span>
            <strong>{homeText[locale].people}</strong>
            <span className="aw-feature-arrow"><ArrowUpRight size={18} /></span>
          </Link>
        </div>
      </section>

      <section className="aw-home-section aw-home-loop">
        <div className="aw-loop-visual">
          <div className="aw-loop-node node-one">{homeText[locale].problem}</div>
          <div className="aw-loop-node node-two">{homeText[locale].idea}</div>
          <div className="aw-loop-node node-three">{homeText[locale].project}</div>
          <div className="aw-loop-node node-four">{homeText[locale].result}</div>
          <div className="aw-loop-center">AW</div>
          <div className="aw-loop-line line-a" />
          <div className="aw-loop-line line-b" />
          <div className="aw-loop-line line-c" />
          <div className="aw-loop-line line-d" />
        </div>

        <div className="aw-loop-copy">
          <div className="aw-section-number">02</div>
          <h2>{cmsLoopTitle}</h2>
          <p>{cmsLoopText}</p>
          <Link href={`/${locale}/explore`} className="aw-text-link">
            {homeText[locale].exploreEcosystem}
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      <section className="aw-home-global">
        <div className="aw-global-overlay">
          <div className="aw-section-number">03</div>
          <h2>{cmsGlobalTitle}</h2>
          <p>{cmsGlobalText}</p>
        </div>

        <div className="aw-global-grid" aria-hidden="true">
          {Array.from({ length: 48 }).map((_, index) => (
            <span key={index} />
          ))}
        </div>
      </section>

      <section className="aw-home-cta">
        <div className="aw-home-cta-inner">
          <div>
            <div className="aw-section-number">04</div>
            <h2>{cmsCtaTitle}</h2>
            <p>{cmsCtaText}</p>
          </div>

          <Link href={`/${locale}/create`} className="aw-cta-button">
            <span>{t.create}</span>
            <ArrowUpRight size={21} />
          </Link>
        </div>
      </section>
    </main>
  );
}




