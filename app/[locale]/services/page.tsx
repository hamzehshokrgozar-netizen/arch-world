import Link from "next/link";
import { ArrowUpLeft, ArrowUpRight, Building2, MapPinned, Sparkles } from "lucide-react";

type Locale = "fa" | "en" | "tr" | "ar";

const copy = {
  fa: {
    eyebrow: "ARCH.WORLD / SERVICES",
    title: "خدمات هوشمند برای محیط ساخته‌شده",
    intro: "سرویس‌های تخصصی ARCH.WORLD برای تحلیل زمین، شهر، تحرک و توسعه محیط‌های انسانی.",
    rahyar: "راهیار",
    rahyarSub: "هوشمندی شهری و مدیریت تحرک",
    rahyarText: "زیرساخت مستقل برای مدیریت پارکینگ، داده‌های مکانی، عملیات شهری و تحلیل الگوهای تحرک.",
    land: "هوش زمین",
    landSub: "تحلیل زمینه مکانی",
    landText: "بررسی مقدماتی داده‌های پیرامونی، ساختمان‌ها، معابر و فضاهای سبز با داده‌های باز.",
    open: "مشاهده سرویس",
    status: "سرویس مستقل در حال یکپارچه‌سازی",
    note: "هر سرویس می‌تواند مستقل اجرا شود و از طریق رابط‌های امن با اکوسیستم ARCH.WORLD ارتباط بگیرد."
  },
  en: {
    eyebrow: "ARCH.WORLD / SERVICES",
    title: "Intelligence services for the built environment",
    intro: "Specialized ARCH.WORLD services for land, cities, mobility and human environments.",
    rahyar: "RAHYAR",
    rahyarSub: "Urban intelligence & mobility",
    rahyarText: "An independent service for parking operations, geospatial data, municipal workflows and mobility analysis.",
    land: "Land Intelligence",
    landSub: "Spatial context analysis",
    landText: "Preliminary analysis of surrounding data, buildings, streets and green spaces using open data.",
    open: "Explore service",
    status: "Independent service · Integration in progress",
    note: "Each service can run independently and connect to the ARCH.WORLD ecosystem through secure interfaces."
  },
  tr: {
    eyebrow: "ARCH.WORLD / HİZMETLER",
    title: "Yapılı çevre için akıllı hizmetler",
    intro: "Arazi, kent, hareketlilik ve insan çevreleri için ARCH.WORLD uzman hizmetleri.",
    rahyar: "RAHYAR",
    rahyarSub: "Kentsel zekâ ve hareketlilik",
    rahyarText: "Otopark operasyonları, coğrafi veriler, belediye iş akışları ve hareketlilik analizi için bağımsız hizmet.",
    land: "Arazi Zekâsı",
    landSub: "Mekânsal bağlam analizi",
    landText: "Açık verilerle çevredeki verilerin, binaların, sokakların ve yeşil alanların ön analizi.",
    open: "Hizmeti incele",
    status: "Bağımsız hizmet · Entegrasyon sürüyor",
    note: "Her hizmet bağımsız çalışabilir ve güvenli arayüzlerle ARCH.WORLD ekosistemine bağlanabilir."
  },
  ar: {
    eyebrow: "ARCH.WORLD / الخدمات",
    title: "خدمات ذكية للبيئة المبنية",
    intro: "خدمات ARCH.WORLD المتخصصة للأراضي والمدن والتنقل والبيئات الإنسانية.",
    rahyar: "رهیار",
    rahyarSub: "الذكاء الحضري والتنقل",
    rahyarText: "خدمة مستقلة لإدارة مواقف السيارات والبيانات الجغرافية والعمليات البلدية وتحليل التنقل.",
    land: "ذكاء الأراضي",
    landSub: "تحليل السياق المكاني",
    landText: "تحليل أولي للبيانات المحيطة والمباني والشوارع والمساحات الخضراء باستخدام البيانات المفتوحة.",
    open: "استكشف الخدمة",
    status: "خدمة مستقلة · التكامل قيد التنفيذ",
    note: "يمكن لكل خدمة العمل بشكل مستقل والاتصال بمنظومة ARCH.WORLD عبر واجهات آمنة."
  }
} as const;

export default async function ServicesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale: Locale = raw === "en" || raw === "tr" || raw === "ar" ? raw : "fa";
  const t = copy[locale];
  const rtl = locale === "fa" || locale === "ar";
  const Arrow = rtl ? ArrowUpLeft : ArrowUpRight;

  return (
    <main lang={locale} dir={rtl ? "rtl" : "ltr"} style={{ maxWidth: 1240, margin: "0 auto", padding: "64px 24px 96px" }}>
      <div style={{ color: "#8a8b78", fontSize: 11, fontWeight: 800, letterSpacing: 2 }}>{t.eyebrow}</div>
      <h1 style={{ maxWidth: 850, fontSize: "clamp(38px, 6vw, 72px)", lineHeight: 1.12, margin: "18px 0" }}>{t.title}</h1>
      <p style={{ maxWidth: 760, color: "#6d706e", fontSize: 17, lineHeight: 1.9, marginBottom: 42 }}>{t.intro}</p>

      <section aria-label={t.eyebrow} style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,360px),1fr))", gap: 18 }}>
        <Link href={`/${locale}/services/rahyar`} style={{ textDecoration: "none", display: "block", borderRadius: 22, padding: 28, background: "linear-gradient(145deg,#172b2b 0%,#203e3b 58%,#344b43 100%)", color: "#f7f7f1", minHeight: 310 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontSize: 11, letterSpacing: 2, opacity: .7 }}>01 / URBAN SYSTEMS</span>
            <Building2 size={22} />
          </div>
          <div style={{ marginTop: 54, fontSize: 34, fontWeight: 750, letterSpacing: "-.04em" }}>{t.rahyar}</div>
          <div style={{ fontSize: 15, opacity: .82, marginTop: 5 }}>{t.rahyarSub}</div>
          <p style={{ maxWidth: 520, lineHeight: 1.9, opacity: .78, marginTop: 18 }}>{t.rahyarText}</p>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 24, fontSize: 13, fontWeight: 700 }}>
            <span>{t.open}</span><Arrow size={19} />
          </div>
        </Link>

        <Link href={`/${locale}/land-intelligence`} style={{ color: "inherit", textDecoration: "none", display: "block", border: "1px solid #dcded8", borderRadius: 22, padding: 28, background: "#f0eee7", minHeight: 310 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", color: "#6e7667" }}>
            <span style={{ fontSize: 11, letterSpacing: 2, fontWeight: 800 }}>02 / LAND SYSTEMS</span>
            <MapPinned size={22} />
          </div>
          <div style={{ marginTop: 54, fontSize: 34, fontWeight: 750, letterSpacing: "-.04em", color: "#242720" }}>{t.land}</div>
          <div style={{ fontSize: 15, color: "#697064", marginTop: 5 }}>{t.landSub}</div>
          <p style={{ maxWidth: 520, lineHeight: 1.9, color: "#666c62", marginTop: 18 }}>{t.landText}</p>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 24, fontSize: 13, fontWeight: 700, color: "#242720" }}>
            <span>{t.open}</span><Arrow size={19} />
          </div>
        </Link>
      </section>

      <div style={{ display: "flex", alignItems: "center", gap: 10, marginTop: 28, color: "#72776e", fontSize: 12 }}>
        <Sparkles size={15} /><span>{t.note}</span>
      </div>
    </main>
  );
}
