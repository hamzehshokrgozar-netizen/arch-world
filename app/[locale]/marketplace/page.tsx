import {
  ArrowUpRight,
  Box,
  FileBox,
  Shapes,
  type LucideIcon,
} from "lucide-react";

type Locale = "fa" | "en" | "tr" | "ar";

const translations = {
  fa: {
    eyebrow: "بازار",
    title: "منابع طراحی ساخته‌شده توسط جامعه.",
    description:
      "فایل‌های CAD، BIM، مدل‌های سه‌بعدی، پژوهش‌ها، دیتیل‌ها، قالب‌ها و دیگر منابع حرفه‌ای را کشف کنید.",
    viewAsset: "مشاهده منبع",
    assets: [
      {
        title: "پکیج CAD معماری",
        type: "CAD / DWG",
        price: "$12",
      },
      {
        title: "کیت طراحی داخلی مدرن",
        type: "3D / BIM",
        price: "$9",
      },
      {
        title: "مجموعه مبلمان شهری",
        type: "مدل‌های سه‌بعدی",
        price: "$15",
      },
    ],
  },

  en: {
    eyebrow: "MARKETPLACE",
    title: "Design assets made by the community.",
    description:
      "Discover CAD, BIM, 3D models, research, details, templates and other professional assets.",
    viewAsset: "View asset",
    assets: [
      {
        title: "Architectural CAD Package",
        type: "CAD / DWG",
        price: "$12",
      },
      {
        title: "Modern Interior Kit",
        type: "3D / BIM",
        price: "$9",
      },
      {
        title: "Urban Furniture Set",
        type: "3D Models",
        price: "$15",
      },
    ],
  },

  tr: {
    eyebrow: "PAZARYERİ",
    title: "Topluluk tarafından oluşturulan tasarım kaynakları.",
    description:
      "CAD, BIM, 3D modeller, araştırmalar, detaylar, şablonlar ve diğer profesyonel kaynakları keşfedin.",
    viewAsset: "Kaynağı görüntüle",
    assets: [
      {
        title: "Mimari CAD Paketi",
        type: "CAD / DWG",
        price: "$12",
      },
      {
        title: "Modern İç Mekan Kiti",
        type: "3D / BIM",
        price: "$9",
      },
      {
        title: "Kentsel Mobilya Seti",
        type: "3D Modeller",
        price: "$15",
      },
    ],
  },

  ar: {
    eyebrow: "السوق",
    title: "موارد تصميم أنشأها المجتمع.",
    description:
      "اكتشف ملفات CAD وBIM والنماذج ثلاثية الأبعاد والأبحاث والتفاصيل والقوالب وغيرها من الموارد الاحترافية.",
    viewAsset: "عرض المورد",
    assets: [
      {
        title: "حزمة CAD معمارية",
        type: "CAD / DWG",
        price: "$12",
      },
      {
        title: "مجموعة تصميم داخلي حديث",
        type: "3D / BIM",
        price: "$9",
      },
      {
        title: "مجموعة أثاث حضري",
        type: "نماذج ثلاثية الأبعاد",
        price: "$15",
      },
    ],
  },
};

const icons: LucideIcon[] = [FileBox, Box, Shapes];

export default async function MarketplacePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;

  let locale: Locale = "fa";

  if (rawLocale === "en") {
    locale = "en";
  } else if (rawLocale === "tr") {
    locale = "tr";
  } else if (rawLocale === "ar") {
    locale = "ar";
  }

  const t = translations[locale];
  const isRTL = locale === "fa" || locale === "ar";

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
      </section>

      <section className="platform-grid">
        {t.assets.map((asset, index) => {
          const Icon = icons[index];

          return (
            <article className="market-card" key={asset.title}>
              <div className="market-icon">
                <Icon size={30} />
              </div>

              <span>{asset.type}</span>

              <h2>{asset.title}</h2>

              <strong>{asset.price}</strong>

              <button>
                {t.viewAsset}
                <ArrowUpRight
                  size={15}
                  style={{
                    transform: isRTL ? "rotate(-90deg)" : "none",
                  }}
                />
              </button>
            </article>
          );
        })}
      </section>
    </main>
  );
}