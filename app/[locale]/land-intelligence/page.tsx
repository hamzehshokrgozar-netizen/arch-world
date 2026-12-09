"use client";

import { useMemo, useState } from "react";
import { useParams } from "next/navigation";

type Locale = "fa" | "en" | "tr" | "ar";
type Report = {
  location: string;
  coordinates: { lat: number; lon: number };
  radiusMeters: number;
  source: string;
  analyzedAt: string;
  analysisStatus?: "complete" | "partial";
  indicators: { roads: number | null; buildings: number | null; amenities: number | null; greenSpaces: number | null; waterFeatures: number | null };
  limitations: string[];
};

const copy = {
  fa: {
    eyebrow: "ARCH.WORLD / LAND INTELLIGENCE", title: "هوش زمین",
    intro: "یک نقطه را روی نقشه مشخص کنید و زمینه مکانی پیرامون آن را با داده‌های آزاد OpenStreetMap بررسی کنید.",
    lat: "عرض جغرافیایی", lon: "طول جغرافیایی", radius: "شعاع بررسی",
    analyze: "تحلیل محدوده", analyzing: "در حال دریافت و تحلیل داده‌ها…",
    map: "پیش‌نمایش نقشه", results: "شاخص‌های پیرامونی", roads: "عناصر راه و معابر",
    buildings: "ساختمان‌های نقشه‌شده", amenities: "خدمات و امکانات ثبت‌شده",
    green: "فضاهای سبز و طبیعی", water: "عناصر آبی و آبراهه‌ها",
    note: "این گزارش، تحلیل مقدماتی زمینه مکانی است و جایگزین استعلام رسمی، برداشت نقشه‌برداری یا ضوابط شهرسازی نیست.",
    limitations: "محدودیت‌های تحلیل", source: "منبع داده", error: "تحلیل انجام نشد",
    sample: "نمونه: مرکز رشت", radius500: "۵۰۰ متر", radius1000: "۱۰۰۰ متر", radius250: "۲۵۰ متر",
    location: "موقعیت تحلیل‌شده", noResult: "برای مشاهده شاخص‌ها، مختصات را وارد و تحلیل را اجرا کنید."
  },
  en: {
    eyebrow: "ARCH.WORLD / LAND INTELLIGENCE", title: "Land Intelligence",
    intro: "Choose a point and inspect its surrounding spatial context using open OpenStreetMap data.",
    lat: "Latitude", lon: "Longitude", radius: "Analysis radius", analyze: "Analyze area", analyzing: "Retrieving and analyzing data…",
    map: "Map preview", results: "Context indicators", roads: "Road and street features", buildings: "Mapped buildings",
    amenities: "Registered amenities", green: "Green and natural spaces", water: "Water features and waterways",
    note: "This is a preliminary spatial-context report, not a legal land survey, official zoning inquiry or planning approval.",
    limitations: "Analysis limitations", source: "Data source", error: "Analysis failed", sample: "Sample: Rasht center",
    radius500: "500 m", radius1000: "1,000 m", radius250: "250 m", location: "Analyzed location",
    noResult: "Enter coordinates and run the analysis to see indicators."
  },
  tr: {
    eyebrow: "ARCH.WORLD / LAND INTELLIGENCE", title: "Arazi Zekâsı",
    intro: "Bir nokta seçin ve açık OpenStreetMap verileriyle çevresindeki mekânsal bağlamı inceleyin.",
    lat: "Enlem", lon: "Boylam", radius: "Analiz yarıçapı", analyze: "Alanı analiz et", analyzing: "Veriler alınıyor ve analiz ediliyor…",
    map: "Harita önizlemesi", results: "Çevresel göstergeler", roads: "Yol ve sokak öğeleri", buildings: "Haritalanmış binalar",
    amenities: "Kayıtlı hizmetler", green: "Yeşil ve doğal alanlar", water: "Su öğeleri ve kanallar",
    note: "Bu ön değerlendirmedir; resmi imar sorgusu, kadastro ölçümü veya planlama onayı değildir.",
    limitations: "Analiz sınırlamaları", source: "Veri kaynağı", error: "Analiz başarısız", sample: "Örnek: Rasht merkezi",
    radius500: "500 m", radius1000: "1.000 m", radius250: "250 m", location: "Analiz konumu",
    noResult: "Göstergeleri görmek için koordinatları girip analizi başlatın."
  },
  ar: {
    eyebrow: "ARCH.WORLD / LAND INTELLIGENCE", title: "ذكاء الأراضي",
    intro: "حدد نقطة وافحص السياق المكاني المحيط بها باستخدام بيانات OpenStreetMap المفتوحة.",
    lat: "خط العرض", lon: "خط الطول", radius: "نطاق التحليل", analyze: "تحليل المنطقة", analyzing: "جارٍ جلب البيانات وتحليلها…",
    map: "معاينة الخريطة", results: "مؤشرات السياق", roads: "عناصر الطرق والشوارع", buildings: "المباني المسجلة على الخريطة",
    amenities: "الخدمات والمرافق المسجلة", green: "المساحات الخضراء والطبيعية", water: "المسطحات والمجاري المائية",
    note: "هذا تقرير أولي للسياق المكاني وليس بديلاً عن المسح القانوني أو الاستعلام الرسمي عن التنظيم.",
    limitations: "حدود التحليل", source: "مصدر البيانات", error: "فشل التحليل", sample: "مثال: مركز رشت",
    radius500: "٥٠٠ م", radius1000: "١٠٠٠ م", radius250: "٢٥٠ م", location: "الموقع الذي تم تحليله",
    noResult: "أدخل الإحداثيات وشغّل التحليل لعرض المؤشرات."
  }
} as const;

export default function LandIntelligencePage() {
  const params = useParams<{ locale: string }>();
  const routeLocale = (["fa", "en", "tr", "ar"].includes(params.locale) ? params.locale : "fa") as Locale;
  const [localeOverride, setLocaleOverride] = useState<Locale | null>(null);
  const locale = localeOverride ?? routeLocale;
  const [lat, setLat] = useState("37.2808");
  const [lon, setLon] = useState("49.5832");
  const [radius, setRadius] = useState("500");
  const [report, setReport] = useState<Report | null>(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const t = copy[locale];
  const rtl = locale === "fa" || locale === "ar";
  const mapUrl = useMemo(() => {
    const y = Number(lat), x = Number(lon);
    if (!Number.isFinite(y) || !Number.isFinite(x) || Math.abs(y) > 90 || Math.abs(x) > 180) return "";
    const d = 0.008;
    return `https://www.openstreetmap.org/export/embed.html?bbox=${x-d}%2C${y-d}%2C${x+d}%2C${y+d}&layer=mapnik&marker=${y}%2C${x}`;
  }, [lat, lon]);

  async function runAnalysis() {
    setBusy(true);
    setError("");
    setReport(null);

    const messages = {
      fa: { unavailable: "سرویس نقشه موقتاً شلوغ یا در دسترس نیست. لطفاً دوباره تلاش کنید.", rate: "تعداد درخواست‌ها زیاد است. کمی صبر کنید و دوباره تلاش کنید.", network: "ارتباط با سرویس تحلیل برقرار نشد. اتصال اینترنت را بررسی کنید.", retry: "تلاش مجدد" },
      en: { unavailable: "The map data service is temporarily busy or unavailable. Please try again.", rate: "Too many requests. Please wait and try again.", network: "Could not connect to the analysis service. Check your internet connection.", retry: "Try again" },
      tr: { unavailable: "Harita veri hizmeti geçici olarak yoğun veya kullanılamıyor. Lütfen tekrar deneyin.", rate: "Çok fazla istek gönderildi. Lütfen bekleyip tekrar deneyin.", network: "Analiz hizmetine bağlanılamadı. İnternet bağlantınızı kontrol edin.", retry: "Tekrar dene" },
      ar: { unavailable: "خدمة بيانات الخرائط مشغولة مؤقتًا أو غير متاحة. يُرجى المحاولة مرة أخرى.", rate: "عدد الطلبات كبير. يُرجى الانتظار ثم المحاولة مجددًا.", network: "تعذر الاتصال بخدمة التحليل. تحقق من اتصال الإنترنت.", retry: "إعادة المحاولة" }
    }[locale];

    try {
      for (let attempt = 0; attempt < 3; attempt++) {
        let response: Response;
        try {
          response = await fetch("/api/land-intelligence", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ lat: Number(lat), lon: Number(lon), radius: Number(radius) })
          });
        } catch {
          if (attempt < 2) {
            await new Promise(resolve => setTimeout(resolve, 1000 * (2 ** attempt)));
            continue;
          }
          setError(messages.network);
          return;
        }

        const data = await response.json().catch(() => ({}));
        if (response.ok) {
          setReport(data as Report);
          return;
        }

        if ([429, 502, 503, 504].includes(response.status) && attempt < 2) {
          await new Promise(resolve => setTimeout(resolve, 1000 * (2 ** attempt)));
          continue;
        }

        setError(response.status === 429 ? messages.rate : [502, 503, 504].includes(response.status) ? messages.unavailable : (data.error || t.error));
        return;
      }
    } finally {
      setBusy(false);
    }
  }

  async function analyze(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    await runAnalysis();
  }

  const metrics = report ? [
    [t.roads, report.indicators.roads],
    [t.buildings, report.indicators.buildings],
    [t.amenities, report.indicators.amenities],
    [t.green, report.indicators.greenSpaces],
    [t.water, report.indicators.waterFeatures],
  ] as const : [];

  return <main dir={rtl ? "rtl" : "ltr"} lang={locale} style={{ maxWidth: 1240, margin: "0 auto", padding: "42px 22px 80px", color: "var(--aw-text, #20242a)" }}>
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16, flexWrap: "wrap" }}>
      <span style={{ fontSize: 11, letterSpacing: 2, fontWeight: 700, color: "#91a500" }}>{t.eyebrow}</span>
      <select aria-label="Language" value={locale} onChange={e => setLocaleOverride(e.target.value as Locale)} style={{ padding: 9, border: "1px solid #d5d9df", borderRadius: 8, background: "white" }}>
        <option value="fa">فارسی</option><option value="en">English</option><option value="tr">Türkçe</option><option value="ar">العربية</option>
      </select>
    </div>
    <h1 style={{ fontSize: "clamp(34px,5vw,58px)", margin: "18px 0 10px", letterSpacing: "-1.5px" }}>{t.title}</h1>
    <p style={{ maxWidth: 760, lineHeight: 1.9, color: "#69717c", marginBottom: 30 }}>{t.intro}</p>

    <form onSubmit={analyze} style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(170px,1fr))", gap: 14, padding: 20, border: "1px solid #e1e5e9", borderRadius: 14, background: "#fbfcfd", marginBottom: 22 }}>
      <label style={{ display: "grid", gap: 7, fontSize: 13 }}>{t.lat}<input required type="number" step="any" min="-90" max="90" value={lat} onChange={e => setLat(e.target.value)} style={inputStyle}/></label>
      <label style={{ display: "grid", gap: 7, fontSize: 13 }}>{t.lon}<input required type="number" step="any" min="-180" max="180" value={lon} onChange={e => setLon(e.target.value)} style={inputStyle}/></label>
      <label style={{ display: "grid", gap: 7, fontSize: 13 }}>{t.radius}<select value={radius} onChange={e => setRadius(e.target.value)} style={inputStyle}><option value="250">{t.radius250}</option><option value="500">{t.radius500}</option><option value="1000">{t.radius1000}</option></select></label>
      <div style={{ display: "flex", alignItems: "end" }}><button disabled={busy} type="submit" style={{ width: "100%", padding: "13px 18px", border: 0, borderRadius: 9, background: "#111", color: "#fff", fontWeight: 700, cursor: busy ? "wait" : "pointer" }}>{busy ? t.analyzing : t.analyze}</button></div>
      <button type="button" onClick={() => { setLat("37.2808"); setLon("49.5832"); }} style={{ border: 0, background: "transparent", color: "#69717c", textAlign: rtl ? "right" : "left", cursor: "pointer" }}>{t.sample}</button>
    </form>

    {error && <div role="alert" style={{ padding: 14, background: "#fff1f0", color: "#a12620", borderRadius: 8, marginBottom: 16 }}>
      <p style={{ margin: "0 0 10px" }}>{error}</p>
      <button type="button" disabled={busy} onClick={runAnalysis} style={{ padding: "9px 14px", border: "1px solid #a12620", borderRadius: 7, background: "#fff", color: "#a12620", cursor: busy ? "wait" : "pointer" }}>
        {locale === "fa" ? "تلاش مجدد" : locale === "tr" ? "Tekrar dene" : locale === "ar" ? "إعادة المحاولة" : "Try again"}
      </button>
    </div>}
    <section style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,380px),1fr))", gap: 22, alignItems: "start" }}>
      <div>
        <h2 style={sectionHeading}>{t.map}</h2>
        {mapUrl ? <iframe title={t.map} src={mapUrl} loading="lazy" style={{ width: "100%", height: 430, border: "1px solid #dce1e6", borderRadius: 12 }} /> : <p>Invalid coordinates</p>}
        <small style={{ display: "block", marginTop: 8, color: "#7a838d" }}>© OpenStreetMap contributors</small>
      </div>
      <div>
        <h2 style={sectionHeading}>{t.results}</h2>
        {report ? <>
          <p style={{ lineHeight: 1.8, color: "#626b76", marginBottom: 16 }}>{t.location}: {report.location}</p>
          {report.analysisStatus === "partial" && <p role="status" style={{ padding: 12, marginBottom: 14, borderRadius: 8, background: "#fff8e6", color: "#795b12", lineHeight: 1.8 }}>{locale === "fa" ? "گزارش ناقص است؛ برخی منابع داده موقتاً در دسترس نیستند. خط تیره یعنی داده‌ای دریافت نشده است." : locale === "tr" ? "Rapor kısmi; bazı veri kaynakları geçici olarak kullanılamıyor. Tire, verinin alınamadığını gösterir." : locale === "ar" ? "التقرير جزئي؛ بعض مصادر البيانات غير متاحة مؤقتًا. تشير الشرطة إلى عدم توفر البيانات." : "This report is partial; some data sources are temporarily unavailable. A dash means no data was retrieved."}</p>}
          <div style={{ display: "grid", gap: 10 }}>
            {metrics.map(([label, value]) => <div key={label} style={{ display: "flex", justifyContent: "space-between", gap: 12, padding: 17, border: "1px solid #e2e6ea", borderRadius: 10, background: "#fff" }}><span>{label}</span><strong style={{ fontSize: 22 }}>{value === null ? "—" : value.toLocaleString(locale)}</strong></div>)}
          </div>
          <h3 style={{ marginTop: 24 }}>{t.limitations}</h3>
          <ul style={{ paddingInlineStart: 22, lineHeight: 1.9, color: "#68717b" }}>{report.limitations.map(item => <li key={item}>{item}</li>)}</ul>
          <p style={{ fontSize: 12, color: "#7b838c" }}>{t.source}: {report.source}</p>
        </> : <div style={{ minHeight: 240, display: "grid", placeItems: "center", padding: 25, border: "1px dashed #cfd5dc", borderRadius: 12, color: "#7b838c", textAlign: "center", lineHeight: 1.9 }}>{t.noResult}</div>}
      </div>
    </section>
    <p style={{ marginTop: 28, padding: 17, background: "#f5f6f2", borderInlineStart: "3px solid #a8bd18", borderRadius: 8, lineHeight: 1.9, color: "#5f6871", fontSize: 13 }}>{t.note}</p>
  </main>;
}

const inputStyle: React.CSSProperties = { width: "100%", padding: "12px 13px", border: "1px solid #d6dbe1", borderRadius: 8, background: "#fff", minHeight: 44 };
const sectionHeading: React.CSSProperties = { fontSize: 19, margin: "0 0 14px", fontWeight: 700 };
