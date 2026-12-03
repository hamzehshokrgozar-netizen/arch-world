"use client";

import { useState } from "react";

type Locale = "fa" | "en" | "tr" | "ar";

const copy = {
  fa: {
    title: "تحلیل داده و هوشمندی",
    subtitle: "مرکز تحلیل عملکرد اکوسیستم ARCH.WORLD",
    range: "بازه زمانی",
    ranges: ["۷ روز گذشته", "۳۰ روز گذشته", "۹۰ روز گذشته"],
    users: "کاربران فعال",
    competitions: "مسابقات فعال",
    submissions: "ارسال آثار",
    conversion: "نرخ تبدیل",
    trend: "روند فعالیت",
    competitionStatus: "وضعیت مسابقات",
    activity: "ترکیب فعالیت‌ها",
    insight: "هوشمندی مدیریتی",
    unavailable: "در انتظار اتصال داده واقعی",
    noData: "داده‌ای برای نمایش وجود ندارد",
    note: "این صفحه هنوز به API تحلیلی متصل نیست. هیچ عدد آزمایشی به‌عنوان آمار واقعی نمایش داده نمی‌شود.",
    refresh: "به‌روزرسانی",
    overview: "نمای کلی",
    education: "آموزش",
    jury: "داوری",
    network: "شبکه حرفه‌ای",
  },
  en: {
    title: "Data Analytics & Intelligence",
    subtitle: "ARCH.WORLD ecosystem performance center",
    range: "Time range",
    ranges: ["Last 7 days", "Last 30 days", "Last 90 days"],
    users: "Active users",
    competitions: "Active competitions",
    submissions: "Submissions",
    conversion: "Conversion rate",
    trend: "Activity trend",
    competitionStatus: "Competition status",
    activity: "Activity distribution",
    insight: "Management intelligence",
    unavailable: "Waiting for real data connection",
    noData: "No data available",
    note: "This page is not connected to the analytics API yet. No sample values are presented as real metrics.",
    refresh: "Refresh",
    overview: "Overview",
    education: "Education",
    jury: "Jury",
    network: "Professional network",
  },
  tr: {
    title: "Veri Analitiği ve Zekâ",
    subtitle: "ARCH.WORLD ekosistem performans merkezi",
    range: "Zaman aralığı",
    ranges: ["Son 7 gün", "Son 30 gün", "Son 90 gün"],
    users: "Aktif kullanıcılar",
    competitions: "Aktif yarışmalar",
    submissions: "Gönderiler",
    conversion: "Dönüşüm oranı",
    trend: "Aktivite eğilimi",
    competitionStatus: "Yarışma durumu",
    activity: "Aktivite dağılımı",
    insight: "Yönetim zekâsı",
    unavailable: "Gerçek veri bağlantısı bekleniyor",
    noData: "Gösterilecek veri yok",
    note: "Bu sayfa henüz analiz API'sine bağlı değildir. Gerçek metrik olarak örnek değer gösterilmez.",
    refresh: "Yenile",
    overview: "Genel bakış",
    education: "Eğitim",
    jury: "Jüri",
    network: "Profesyonel ağ",
  },
  ar: {
    title: "تحليلات البيانات والذكاء",
    subtitle: "مركز تحليل أداء منظومة ARCH.WORLD",
    range: "الفترة الزمنية",
    ranges: ["آخر 7 أيام", "آخر 30 يومًا", "آخر 90 يومًا"],
    users: "المستخدمون النشطون",
    competitions: "المسابقات النشطة",
    submissions: "المشاركات",
    conversion: "معدل التحويل",
    trend: "اتجاه النشاط",
    competitionStatus: "حالة المسابقات",
    activity: "توزيع النشاط",
    insight: "الذكاء الإداري",
    unavailable: "بانتظار اتصال البيانات الحقيقية",
    noData: "لا توجد بيانات للعرض",
    note: "هذه الصفحة غير متصلة بعد بواجهة التحليلات. لن تُعرض بيانات تجريبية على أنها مؤشرات حقيقية.",
    refresh: "تحديث",
    overview: "نظرة عامة",
    education: "التعليم",
    jury: "التحكيم",
    network: "الشبكة المهنية",
  },
} as const;

function Panel({
  title,
  children,
  className = "",
}: {
  title: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section className={`rounded-2xl border border-white/10 bg-[#111827] p-5 ${className}`}>
      <h2 className="mb-5 text-sm font-semibold text-white">{title}</h2>
      {children}
    </section>
  );
}

function EmptyChart({ label }: { label: string }) {
  return (
    <div className="flex min-h-[210px] flex-col items-center justify-center rounded-xl border border-dashed border-white/10 bg-white/[0.02] p-6 text-center">
      <svg width="72" height="52" viewBox="0 0 72 52" fill="none" aria-hidden="true">
        <path d="M5 45H67" stroke="#374151" strokeWidth="1.5"/>
        <path d="M8 35L22 25L36 31L51 12L64 19" stroke="#64748b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="4 4"/>
        <circle cx="51" cy="12" r="3" fill="#94a3b8"/>
      </svg>
      <p className="mt-3 text-sm text-gray-400">{label}</p>
    </div>
  );
}

export default function AnalyticsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const [locale, setLocale] = useState<Locale>("fa");
  const [period, setPeriod] = useState("30");
  const t = copy[locale];
  const rtl = locale === "fa" || locale === "ar";

  return (
    <main
      dir={rtl ? "rtl" : "ltr"}
      className="min-h-screen bg-[#080d18] p-4 text-gray-100 sm:p-7"
    >
      <div className="mx-auto max-w-7xl space-y-6">
        <header className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="mb-2 flex items-center gap-2 text-xs text-indigo-300">
              <span className="h-2 w-2 rounded-full bg-indigo-400"/>
              ARCH.WORLD / ANALYTICS
            </div>
            <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">{t.title}</h1>
            <p className="mt-2 text-sm text-gray-400">{t.subtitle}</p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <select
              aria-label="Language"
              value={locale}
              onChange={(e) => setLocale(e.target.value as Locale)}
              className="rounded-xl border border-white/10 bg-[#111827] px-3 py-2 text-sm"
            >
              <option value="fa">فارسی</option>
              <option value="en">English</option>
              <option value="tr">Türkçe</option>
              <option value="ar">العربية</option>
            </select>
            <select
              aria-label={t.range}
              value={period}
              onChange={(e) => setPeriod(e.target.value)}
              className="rounded-xl border border-white/10 bg-[#111827] px-3 py-2 text-sm"
            >
              <option value="7">{t.ranges[0]}</option>
              <option value="30">{t.ranges[1]}</option>
              <option value="90">{t.ranges[2]}</option>
            </select>
          </div>
        </header>

        <div className="rounded-xl border border-amber-400/20 bg-amber-400/[0.06] px-4 py-3 text-sm leading-6 text-amber-200/90">
          <span className="font-semibold">● </span>{t.note}
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {[t.users, t.competitions, t.submissions, t.conversion].map((label, i) => (
            <div key={label} className="rounded-2xl border border-white/10 bg-[#111827] p-5">
              <div className="flex items-center justify-between">
                <p className="text-sm text-gray-400">{label}</p>
                <span className="rounded-lg bg-indigo-400/10 px-2 py-1 text-indigo-300">
                  {["01", "02", "03", "04"][i]}
                </span>
              </div>
              <div className="mt-4 text-2xl font-semibold text-gray-300">—</div>
              <p className="mt-2 text-xs text-gray-500">{t.unavailable}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
          <Panel title={t.trend} className="xl:col-span-2">
            <EmptyChart label={t.noData}/>
          </Panel>
          <Panel title={t.competitionStatus}>
            <EmptyChart label={t.noData}/>
          </Panel>
          <Panel title={t.activity}>
            <EmptyChart label={t.noData}/>
          </Panel>
          <Panel title={t.insight} className="xl:col-span-2">
            <div className="flex min-h-[210px] flex-col justify-center gap-3">
              {[
                t.education,
                t.jury,
                t.network,
                t.overview,
              ].map((item) => (
                <div key={item} className="flex items-center justify-between rounded-xl border border-white/5 bg-white/[0.025] px-4 py-3">
                  <span className="text-sm text-gray-300">{item}</span>
                  <span className="text-xs text-gray-500">—</span>
                </div>
              ))}
            </div>
          </Panel>
        </div>

        <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4 text-xs text-gray-500">
          <span>ARCH.WORLD · Data & Intelligence</span>
          <span>{t.unavailable} · {period}d</span>
        </footer>
      </div>
    </main>
  );
}
