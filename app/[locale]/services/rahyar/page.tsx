import Link from "next/link";
import { ArrowUpLeft, ArrowUpRight, Bot, Building2, CarFront, ExternalLink, MapPinned, ShieldCheck } from "lucide-react";

export const dynamic = "force-dynamic";

type Locale = "fa" | "en" | "tr" | "ar";

const copy = {
  fa: {
    eyebrow: "ARCH.WORLD / URBAN INTELLIGENCE",
    title: "راهیار",
    subtitle: "سامانه هوشمندی شهری و مدیریت تحرک",
    intro: "راهیار، سرویس تخصصی مدیریت پارکینگ و عملیات تحرک شهری است؛ با قابلیت توسعه به یک زیرساخت داده‌محور برای مدیریت و تحلیل خدمات شهری.",
    launch: "ورود به محیط راهیار",
    notReady: "نشانی محیط راهیار هنوز تنظیم نشده است.",
    setup: "برای اتصال محیط مستقل، متغیر RAHYAR_APP_URL را در تنظیمات محیطی ARCH.WORLD قرار دهید.",
    statusConnected: "محیط مستقل پیکربندی شده",
    statusPending: "در انتظار پیکربندی اتصال",
    capabilities: "حوزه‌های خدمات",
    parking: "مدیریت پارکینگ",
    parkingText: "ظرفیت، رزرو، تعرفه و عملیات بهره‌برداری.",
    gis: "GIS و داده مکانی",
    gisText: "موقعیت تأسیسات، محدوده‌های شهری و داده‌های مکانی.",
    operations: "عملیات شهری",
    operationsText: "گردش‌کار اپراتورها، شهرداری و گزارش‌های مدیریتی.",
    intelligence: "تحلیل و هوش مصنوعی",
    intelligenceText: "آماده‌سازی داده‌ها برای تحلیل تقاضا و دستیار هوشمند.",
    architecture: "معماری یکپارچه‌سازی",
    architectureText: "راهیار به‌صورت سرویس مستقل باقی می‌ماند. اتصال حساب کاربری، مجوزها و تبادل داده با ARCH.WORLD از طریق API امن و پس از استقرار محیط سرویس فعال می‌شود.",
    back: "بازگشت به خدمات",
    local: "برای اجرای محلی، سرویس Rahyar را روی پورت 3001 اجرا کنید و RAHYAR_APP_URL را برابر http://localhost:3001 قرار دهید."
  },
  en: {
    eyebrow: "ARCH.WORLD / URBAN INTELLIGENCE",
    title: "RAHYAR",
    subtitle: "Urban intelligence & mobility operations",
    intro: "RAHYAR is a specialized parking and urban-mobility operations service, designed to evolve into a data-driven layer for managing and analyzing city services.",
    launch: "Open RAHYAR",
    notReady: "The RAHYAR application URL has not been configured.",
    setup: "Set RAHYAR_APP_URL in the ARCH.WORLD environment to connect the standalone service.",
    statusConnected: "Standalone environment configured",
    statusPending: "Connection configuration pending",
    capabilities: "Service capabilities",
    parking: "Parking operations",
    parkingText: "Capacity, reservations, pricing and facility operations.",
    gis: "GIS & geospatial data",
    gisText: "Facility locations, urban areas and spatial datasets.",
    operations: "Municipal operations",
    operationsText: "Operator workflows, municipal oversight and management reports.",
    intelligence: "Analytics & AI",
    intelligenceText: "Prepare operational data for demand analysis and an intelligent assistant.",
    architecture: "Integration architecture",
    architectureText: "RAHYAR remains an independent service. Shared identity, permissions and data exchange with ARCH.WORLD will be enabled through a secure API after the service environment is deployed.",
    back: "Back to services",
    local: "For local testing, run Rahyar on port 3001 and set RAHYAR_APP_URL to http://localhost:3001."
  },
  tr: {
    eyebrow: "ARCH.WORLD / KENTSEL ZEKÂ",
    title: "RAHYAR",
    subtitle: "Kentsel zekâ ve hareketlilik operasyonları",
    intro: "RAHYAR, otopark ve kentsel hareketlilik operasyonları için uzmanlaşmış bir hizmettir; şehir hizmetlerinin yönetimi ve analizi için veri odaklı bir katmana dönüşmek üzere tasarlanmıştır.",
    launch: "RAHYAR'ı aç",
    notReady: "RAHYAR uygulama adresi henüz yapılandırılmadı.",
    setup: "Bağımsız hizmeti bağlamak için ARCH.WORLD ortamında RAHYAR_APP_URL değişkenini ayarlayın.",
    statusConnected: "Bağımsız ortam yapılandırıldı",
    statusPending: "Bağlantı yapılandırması bekleniyor",
    capabilities: "Hizmet yetenekleri",
    parking: "Otopark operasyonları",
    parkingText: "Kapasite, rezervasyon, fiyatlandırma ve tesis operasyonları.",
    gis: "GIS ve coğrafi veriler",
    gisText: "Tesis konumları, kentsel alanlar ve mekânsal veri kümeleri.",
    operations: "Belediye operasyonları",
    operationsText: "Operatör iş akışları, belediye gözetimi ve yönetim raporları.",
    intelligence: "Analitik ve yapay zekâ",
    intelligenceText: "Talep analizi ve akıllı asistan için operasyonel verileri hazırlayın.",
    architecture: "Entegrasyon mimarisi",
    architectureText: "RAHYAR bağımsız bir hizmet olarak kalır. ARCH.WORLD ile ortak kimlik, izinler ve veri alışverişi, hizmet ortamı dağıtıldıktan sonra güvenli API üzerinden etkinleştirilir.",
    back: "Hizmetlere dön",
    local: "Yerel test için Rahyar'ı 3001 portunda çalıştırın ve RAHYAR_APP_URL değerini http://localhost:3001 yapın."
  },
  ar: {
    eyebrow: "ARCH.WORLD / الذكاء الحضري",
    title: "رهیار",
    subtitle: "الذكاء الحضري وعمليات التنقل",
    intro: "رهیار خدمة متخصصة لإدارة مواقف السيارات وعمليات التنقل الحضري، ومصممة لتتطور إلى طبقة قائمة على البيانات لإدارة الخدمات الحضرية وتحليلها.",
    launch: "فتح رهیار",
    notReady: "لم يتم إعداد عنوان تطبيق رهیار بعد.",
    setup: "اضبط المتغير RAHYAR_APP_URL في بيئة ARCH.WORLD لربط الخدمة المستقلة.",
    statusConnected: "تم إعداد البيئة المستقلة",
    statusPending: "بانتظار إعداد الاتصال",
    capabilities: "قدرات الخدمة",
    parking: "عمليات مواقف السيارات",
    parkingText: "السعة والحجوزات والتسعير وتشغيل المرافق.",
    gis: "نظم المعلومات الجغرافية",
    gisText: "مواقع المرافق والمناطق الحضرية ومجموعات البيانات المكانية.",
    operations: "العمليات البلدية",
    operationsText: "سير عمل المشغلين والإشراف البلدي والتقارير الإدارية.",
    intelligence: "التحليلات والذكاء الاصطناعي",
    intelligenceText: "إعداد البيانات التشغيلية لتحليل الطلب والمساعد الذكي.",
    architecture: "معمارية التكامل",
    architectureText: "تبقى رهیار خدمة مستقلة. وسيتم تفعيل الهوية والصلاحيات وتبادل البيانات مع ARCH.WORLD عبر واجهة API آمنة بعد نشر بيئة الخدمة.",
    back: "العودة إلى الخدمات",
    local: "للاختبار المحلي، شغّل Rahyar على المنفذ 3001 واضبط RAHYAR_APP_URL على http://localhost:3001."
  }
} as const;

export default async function RahyarServicePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale: Locale = raw === "en" || raw === "tr" || raw === "ar" ? raw : "fa";
  const t = copy[locale];
  const rtl = locale === "fa" || locale === "ar";
  const appUrl = process.env.RAHYAR_APP_URL?.trim() || "";
  const Arrow = rtl ? ArrowUpLeft : ArrowUpRight;

  const items = [
    { icon: CarFront, title: t.parking, text: t.parkingText },
    { icon: MapPinned, title: t.gis, text: t.gisText },
    { icon: Building2, title: t.operations, text: t.operationsText },
    { icon: Bot, title: t.intelligence, text: t.intelligenceText }
  ];

  return (
    <main lang={locale} dir={rtl ? "rtl" : "ltr"} style={{ maxWidth: 1240, margin: "0 auto", padding: "54px 24px 96px" }}>
      <div style={{ color: "#7d8d77", fontSize: 11, fontWeight: 800, letterSpacing: 2 }}>{t.eyebrow}</div>
      <section style={{ marginTop: 18, borderRadius: 26, padding: "clamp(28px,5vw,62px)", color: "#f6f7f0", background: "radial-gradient(circle at 85% 15%,rgba(164,190,154,.25),transparent 30%),linear-gradient(125deg,#142725,#213d39 60%,#344b42)", overflow: "hidden" }}>
        <div style={{ display: "flex", justifyContent: "space-between", gap: 20, alignItems: "start", flexWrap: "wrap" }}>
          <div>
            <div style={{ fontSize: 12, letterSpacing: 3, opacity: .68 }}>RAHYAR / 01</div>
            <h1 style={{ color: "inherit", fontSize: "clamp(52px,9vw,100px)", margin: "24px 0 8px", letterSpacing: "-.065em" }}>{t.title}</h1>
            <div style={{ fontSize: "clamp(18px,2.4vw,25px)", opacity: .88 }}>{t.subtitle}</div>
          </div>
          <div style={{ border: "1px solid rgba(255,255,255,.25)", borderRadius: 999, padding: "9px 14px", fontSize: 12, display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ width: 7, height: 7, borderRadius: 20, background: appUrl ? "#9ad1a4" : "#e2bd76" }} />
            {appUrl ? t.statusConnected : t.statusPending}
          </div>
        </div>
        <p style={{ maxWidth: 760, fontSize: 16, lineHeight: 2, opacity: .8, marginTop: 28 }}>{t.intro}</p>
        <div style={{ marginTop: 30 }}>
          {appUrl ? (
            <a href={appUrl} target="_blank" rel="noopener noreferrer" style={{ display: "inline-flex", alignItems: "center", gap: 10, padding: "14px 20px", borderRadius: 10, background: "#f4f3e9", color: "#1d302b", fontWeight: 800, textDecoration: "none" }}>
              {t.launch}<ExternalLink size={17} />
            </a>
          ) : (
            <div style={{ maxWidth: 760, border: "1px solid rgba(255,255,255,.24)", background: "rgba(0,0,0,.12)", borderRadius: 12, padding: 16, lineHeight: 1.9, fontSize: 13 }}>
              <strong>{t.notReady}</strong><br />{t.setup}<br /><span style={{ opacity: .72 }}>{t.local}</span>
            </div>
          )}
        </div>
      </section>

      <section style={{ marginTop: 48 }}>
        <h2 style={{ fontSize: 25, marginBottom: 20 }}>{t.capabilities}</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,250px),1fr))", gap: 14 }}>
          {items.map(({ icon: Icon, title, text }) => (
            <article key={title} style={{ padding: 22, border: "1px solid #dedfd9", borderRadius: 16, background: "#fff" }}>
              <Icon size={22} strokeWidth={1.6} color="#61776a" />
              <h3 style={{ fontSize: 18, margin: "18px 0 8px" }}>{title}</h3>
              <p style={{ color: "#71766e", lineHeight: 1.85, fontSize: 13, margin: 0 }}>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section style={{ marginTop: 34, padding: 24, borderRadius: 16, background: "#eeefe9", display: "grid", gridTemplateColumns: "auto 1fr", gap: 16, alignItems: "start" }}>
        <ShieldCheck size={24} color="#667a69" />
        <div>
          <h2 style={{ fontSize: 19, margin: "0 0 8px" }}>{t.architecture}</h2>
          <p style={{ color: "#656d65", lineHeight: 1.9, margin: 0, fontSize: 13 }}>{t.architectureText}</p>
        </div>
      </section>

      <div style={{ marginTop: 28 }}>
        <Link href={`/${locale}/services`} style={{ display: "inline-flex", alignItems: "center", gap: 8, color: "#4c6254", fontWeight: 700, textDecoration: "none" }}>
          <Arrow size={17} />{t.back}
        </Link>
      </div>
    </main>
  );
}
