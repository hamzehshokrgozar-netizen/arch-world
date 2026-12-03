"use client";

import { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
ArrowLeft,
ArrowRight,
MapPinned,
MapPin,
Ruler,
Tag,
} from "lucide-react";

type Locale = "fa" | "en" | "tr" | "ar";

const translations = {
fa: {
back: "بازگشت به ایجاد",
eyebrow: "ایجاد · زمین",
title: "زمین را وارد اکوسیستم کنید.",
description:
"اطلاعات زمین را ثبت کنید تا ظرفیت‌های طراحی، پروژه‌های ممکن و فرصت‌های توسعه آن بهتر دیده شود.",
details: "مشخصات زمین",
detailsText: "اطلاعات پایه سایت را وارد کنید.",
landTitle: "عنوان زمین",
titlePlaceholder: "مثلاً سایت ساحلی شمال",
descriptionLabel: "توضیحات",
descriptionPlaceholder:
"درباره موقعیت، ویژگی‌ها و ظرفیت‌های این زمین توضیح دهید.",
classification: "مشخصات فنی",
classificationText: "اطلاعاتی که به تحلیل بهتر زمین کمک می‌کند.",
category: "کاربری",
area: "مساحت",
areaPlaceholder: "مثلاً 2500 مترمربع",
location: "موقعیت",
locationPlaceholder: "شهر، کشور",
addLand: "ثبت زمین",
previewLabel: "زمین",
previewTitle: "عنوان زمین شما",
previewDescription:
"توضیحات زمین شما هنگام ساخت در اینجا نمایش داده می‌شود.",
nextTitle: "بعد از ثبت زمین چه می‌شود؟",
nextText:
"زمین شما می‌تواند به پروژه‌ها، ایده‌ها، تیم‌ها و فرصت‌های توسعه متصل شود.",
successEyebrow: "زمین ثبت شد",
successTitle: "پروفایل زمین آماده است.",
successText:
"حالا می‌توانید ظرفیت‌های زمین را بررسی کنید و آن را به پروژه‌ها و افراد مناسب متصل کنید.",
exploreLand: "مشاهده زمین‌ها",
exploreProjects: "مشاهده پروژه‌ها",
categories: {
Residential: "مسکونی",
Commercial: "تجاری",
Mixed: "مختلط",
Cultural: "فرهنگی",
Educational: "آموزشی",
Public: "عمومی",
Industrial: "صنعتی",
Agricultural: "کشاورزی",
Other: "سایر",
},
},

en: {
back: "Back to Create",
eyebrow: "CREATE · LAND",
title: "Bring a site into the ecosystem.",
description:
"Register land so its design potential, possible projects and development opportunities can be discovered.",
details: "Land details",
detailsText: "Enter the basic information about the site.",
landTitle: "Land title",
titlePlaceholder: "e.g. Northern Coastal Site",
descriptionLabel: "Description",
descriptionPlaceholder:
"Describe the location, characteristics and potential of this site.",
classification: "Technical information",
classificationText:
"Information that helps others understand the site better.",
category: "Use",
area: "Area",
areaPlaceholder: "e.g. 2,500 sqm",
location: "Location",
locationPlaceholder: "City, Country",
addLand: "Add land",
previewLabel: "LAND",
previewTitle: "Your land title",
previewDescription:
"Your land description will appear here as you build it.",
nextTitle: "What happens after adding land?",
nextText:
"Your site can connect with projects, ideas, teams and development opportunities.",
successEyebrow: "LAND ADDED",
successTitle: "Your land profile is ready.",
successText:
"You can now explore its potential and connect it with relevant projects and people.",
exploreLand: "Explore land",
exploreProjects: "Explore projects",
categories: {
Residential: "Residential",
Commercial: "Commercial",
Mixed: "Mixed Use",
Cultural: "Cultural",
Educational: "Educational",
Public: "Public",
Industrial: "Industrial",
Agricultural: "Agricultural",
Other: "Other",
},
},

tr: {
back: "Oluşturmaya dön",
eyebrow: "OLUŞTUR · ARAZİ",
title: "Araziyi ekosisteme dahil edin.",
description:
"Tasarım potansiyelinin, olası projelerin ve geliştirme fırsatlarının keşfedilebilmesi için araziyi kaydedin.",
details: "Arazi detayları",
detailsText: "Alanla ilgili temel bilgileri girin.",
landTitle: "Arazi başlığı",
titlePlaceholder: "ör. Kuzey Kıyı Alanı",
descriptionLabel: "Açıklama",
descriptionPlaceholder:
"Konumu, özellikleri ve potansiyeli hakkında bilgi verin.",
classification: "Teknik bilgiler",
classificationText:
"Alanı daha iyi anlamaya yardımcı olacak bilgileri girin.",
category: "Kullanım",
area: "Alan",
areaPlaceholder: "ör. 2.500 m²",
location: "Konum",
locationPlaceholder: "Şehir, Ülke",
addLand: "Arazi ekle",
previewLabel: "ARAZİ",
previewTitle: "Arazi başlığınız",
previewDescription:
"Arazi açıklamanız oluştururken burada görünecek.",
nextTitle: "Arazi eklendikten sonra ne olur?",
nextText:
"Alanınız projeler, fikirler, ekipler ve geliştirme fırsatlarıyla bağlantı kurabilir.",
successEyebrow: "ARAZİ EKLENDİ",
successTitle: "Arazi profiliniz hazır.",
successText:
"Artık potansiyelini keşfedebilir ve ilgili projelerle ve kişilerle bağlantı kurabilirsiniz.",
exploreLand: "Arazileri keşfet",
exploreProjects: "Projeleri keşfet",
categories: {
Residential: "Konut",
Commercial: "Ticari",
Mixed: "Karma",
Cultural: "Kültürel",
Educational: "Eğitim",
Public: "Kamusal",
Industrial: "Endüstriyel",
Agricultural: "Tarım",
Other: "Diğer",
},
},

ar: {
back: "العودة إلى الإنشاء",
eyebrow: "إنشاء · أرض",
title: "أدخل الأرض إلى المنظومة.",
description:
"سجّل الأرض حتى يمكن اكتشاف إمكاناتها التصميمية والمشاريع الممكنة وفرص تطويرها.",
details: "تفاصيل الأرض",
detailsText: "أدخل المعلومات الأساسية عن الموقع.",
landTitle: "عنوان الأرض",
titlePlaceholder: "مثال: موقع ساحلي شمالي",
descriptionLabel: "الوصف",
descriptionPlaceholder:
"صف الموقع وخصائصه وإمكاناته.",
classification: "المعلومات الفنية",
classificationText:
"معلومات تساعد الآخرين على فهم الموقع بشكل أفضل.",
category: "الاستخدام",
area: "المساحة",
areaPlaceholder: "مثال: 2500 متر مربع",
location: "الموقع",
locationPlaceholder: "المدينة، الدولة",
addLand: "إضافة أرض",
previewLabel: "أرض",
previewTitle: "عنوان أرضك",
previewDescription:
"سيظهر وصف الأرض هنا أثناء إنشائها.",
nextTitle: "ماذا يحدث بعد إضافة الأرض؟",
nextText:
"يمكن ربط الموقع بالمشاريع والأفكار والفرق وفرص التطوير.",
successEyebrow: "تمت إضافة الأرض",
successTitle: "ملف الأرض جاهز.",
successText:
"يمكنك الآن استكشاف إمكاناتها وربطها بالمشاريع والأشخاص المناسبين.",
exploreLand: "استكشف الأراضي",
exploreProjects: "استكشف المشاريع",
categories: {
Residential: "سكني",
Commercial: "تجاري",
Mixed: "متعدد الاستخدامات",
Cultural: "ثقافي",
Educational: "تعليمي",
Public: "عام",
Industrial: "صناعي",
Agricultural: "زراعي",
Other: "أخرى",
},
},
};

const categoryKeys = [
"Residential",
"Commercial",
"Mixed",
"Cultural",
"Educational",
"Public",
"Industrial",
"Agricultural",
"Other",
] as const;

export default function CreateLandPage() {
const params = useParams();

const rawLocale = Array.isArray(params.locale)
? params.locale[0]
: params.locale;

const locale: Locale =
rawLocale === "en" ||
rawLocale === "tr" ||
rawLocale === "ar"
? rawLocale
: "fa";

const t = translations[locale];
const isRTL = locale === "fa" || locale === "ar";

const [title, setTitle] = useState("");
const [description, setDescription] = useState("");
const [category, setCategory] = useState("Residential");
const [area, setArea] = useState("");
const [location, setLocation] = useState("");
const [submitted, setSubmitted] = useState(false);

function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
event.preventDefault();


if (!title.trim() || !description.trim()) {
  return;
}

setSubmitted(true);


}

if (submitted) {
return (
<main
className="platform-page"
dir={isRTL ? "rtl" : "ltr"}
lang={locale}
> <section className="success-panel"> <div className="success-icon"> <MapPinned size={34} /> </div>

```
      <span className="eyebrow">{t.successEyebrow}</span>

      <h1>{t.successTitle}</h1>

      <p>{t.successText}</p>

      <div className="success-actions">
        <Link
          href={`/${locale}/land`}
          className="primary-button"
        >
          {t.exploreLand}
          <ArrowRight
            size={17}
            style={{
              transform: isRTL ? "rotate(180deg)" : "none",
            }}
          />
        </Link>

        <Link
          href={`/${locale}/projects`}
          className="secondary-button"
        >
          {t.exploreProjects}
        </Link>
      </div>
    </section>
  </main>
);


}

return (
<main
className="platform-page"
dir={isRTL ? "rtl" : "ltr"}
lang={locale}
> <section className="page-hero">
<Link
href={`/${locale}/create`}
className="back-link"
>
{isRTL ? ( <ArrowRight size={16} />
) : ( <ArrowLeft size={16} />
)}

```
      {t.back}
    </Link>

    <span className="eyebrow">{t.eyebrow}</span>

    <h1>{t.title}</h1>

    <p>{t.description}</p>
  </section>

  <section className="form-layout">
    <form
      className="creation-form"
      onSubmit={handleSubmit}
    >
      <div className="form-section">
        <div className="form-section-heading">
          <MapPinned size={21} />

          <div>
            <h2>{t.details}</h2>
            <p>{t.detailsText}</p>
          </div>
        </div>

        <label>
          {t.landTitle}

          <input
            value={title}
            onChange={(event) =>
              setTitle(event.target.value)
            }
            placeholder={t.titlePlaceholder}
            required
          />
        </label>

        <label>
          {t.descriptionLabel}

          <textarea
            value={description}
            onChange={(event) =>
              setDescription(event.target.value)
            }
            placeholder={t.descriptionPlaceholder}
            rows={7}
            required
          />
        </label>
      </div>

      <div className="form-section">
        <div className="form-section-heading">
          <Tag size={21} />

          <div>
            <h2>{t.classification}</h2>
            <p>{t.classificationText}</p>
          </div>
        </div>

        <label>
          {t.category}

          <select
            value={category}
            onChange={(event) =>
              setCategory(event.target.value)
            }
          >
            {categoryKeys.map((key) => (
              <option
                key={key}
                value={key}
              >
                {t.categories[key]}
              </option>
            ))}
          </select>
        </label>

        <label>
          {t.area}

          <div className="input-with-icon">
            <Ruler size={18} />

            <input
              value={area}
              onChange={(event) =>
                setArea(event.target.value)
              }
              placeholder={t.areaPlaceholder}
            />
          </div>
        </label>

        <label>
          {t.location}

          <div className="input-with-icon">
            <MapPin size={18} />

            <input
              value={location}
              onChange={(event) =>
                setLocation(event.target.value)
              }
              placeholder={t.locationPlaceholder}
            />
          </div>
        </label>
      </div>

      <button
        type="submit"
        className="primary-button submit-button"
      >
        {t.addLand}

        <ArrowRight
          size={17}
          style={{
            transform: isRTL
              ? "rotate(180deg)"
              : "none",
          }}
        />
      </button>
    </form>

    <aside className="creation-sidebar">
      <div className="idea-preview">
        <div className="idea-preview-icon">
          <MapPinned size={25} />
        </div>

        <span>{t.previewLabel}</span>

        <h2>
          {title || t.previewTitle}
        </h2>

        <p>
          {description ||
            t.previewDescription}
        </p>

        <div className="preview-meta">
          <span>
            {t.categories[
              category as keyof typeof t.categories
            ] || category}
          </span>

          {area && <span>{area}</span>}

          {location && (
            <span>{location}</span>
          )}
        </div>
      </div>

      <div className="info-box">
        <strong>{t.nextTitle}</strong>

        <p>{t.nextText}</p>
      </div>
    </aside>
  </section>
</main>


);
}
