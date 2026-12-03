"use client";

import { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
ArrowLeft,
ArrowRight,
BriefcaseBusiness,
MapPin,
Tag,
Users,
} from "lucide-react";

type Locale = "fa" | "en" | "tr" | "ar";

const translations = {
fa: {
back: "بازگشت به ایجاد",
eyebrow: "ایجاد · فرصت",
title: "یک فرصت حرفه‌ای ایجاد کنید.",
description:
"یک همکاری، موقعیت حرفه‌ای یا فرصت جدید را منتشر کنید و افراد مناسب را پیدا کنید.",
details: "جزئیات فرصت",
detailsText: "اطلاعات اصلی فرصت را وارد کنید.",
opportunityTitle: "عنوان فرصت",
titlePlaceholder: "مثلاً همکاری در طراحی یک پروژه شهری",
descriptionLabel: "توضیحات",
descriptionPlaceholder:
"این فرصت چیست؟ چه کاری باید انجام شود و چه ارزش یا نتیجه‌ای ایجاد می‌کند؟",
classification: "دسته‌بندی",
classificationText: "فرصت خود را برای پیدا شدن بهتر دسته‌بندی کنید.",
category: "دسته",
location: "موقعیت",
locationPlaceholder: "شهر، کشور یا Remote",
collaboration: "نوع همکاری",
collaborationText: "نوع همکاری مورد نظر خود را مشخص کنید.",
collaborationLabel: "نوع همکاری",
collaborationPlaceholder: "مثلاً پروژه‌ای، تمام‌وقت، پاره‌وقت",
publish: "انتشار فرصت",
previewLabel: "فرصت",
previewTitle: "عنوان فرصت شما",
previewDescription:
"توضیحات فرصت شما هنگام ساخت در اینجا نمایش داده می‌شود.",
nextTitle: "بعد از انتشار فرصت چه می‌شود؟",
nextText:
"فرصت شما می‌تواند توسط افراد مناسب دیده شود و به یک همکاری حرفه‌ای واقعی تبدیل شود.",
successEyebrow: "فرصت ایجاد شد",
successTitle: "فرصت شما آماده است.",
successText:
"حالا می‌توانید فرصت را منتشر کنید و افراد مناسب را به آن متصل کنید.",
exploreOpportunities: "مشاهده فرصت‌ها",
findPeople: "پیدا کردن افراد",
categories: {
Architecture: "معماری",
"Urban Design": "طراحی شهری",
"Urban Planning": "برنامه‌ریزی شهری",
Landscape: "معماری منظر",
"Interior Design": "طراحی داخلی",
Research: "پژوهش",
Engineering: "مهندسی",
Technology: "فناوری",
Education: "آموزش",
Other: "سایر",
},
},

en: {
back: "Back to Create",
eyebrow: "CREATE · OPPORTUNITY",
title: "Create a professional opportunity.",
description:
"Post a collaboration, professional role or new opportunity and find the right people.",
details: "Opportunity details",
detailsText: "Enter the core information about the opportunity.",
opportunityTitle: "Opportunity title",
titlePlaceholder: "e.g. Collaboration on an Urban Design Project",
descriptionLabel: "Description",
descriptionPlaceholder:
"What is the opportunity? What needs to be done and what value or outcome will it create?",
classification: "Classification",
classificationText:
"Classify your opportunity so people can discover it.",
category: "Category",
location: "Location",
locationPlaceholder: "City, Country or Remote",
collaboration: "Collaboration",
collaborationText:
"Define the type of collaboration you are offering.",
collaborationLabel: "Collaboration type",
collaborationPlaceholder:
"e.g. Project-based, Full-time, Part-time",
publish: "Publish opportunity",
previewLabel: "OPPORTUNITY",
previewTitle: "Your opportunity title",
previewDescription:
"Your opportunity description will appear here as you build it.",
nextTitle: "What happens after publishing?",
nextText:
"Your opportunity can be discovered by the right people and become a real professional collaboration.",
successEyebrow: "OPPORTUNITY CREATED",
successTitle: "Your opportunity is ready.",
successText:
"You can now publish the opportunity and connect it with the right people.",
exploreOpportunities: "Explore opportunities",
findPeople: "Find people",
categories: {
Architecture: "Architecture",
"Urban Design": "Urban Design",
"Urban Planning": "Urban Planning",
Landscape: "Landscape",
"Interior Design": "Interior Design",
Research: "Research",
Engineering: "Engineering",
Technology: "Technology",
Education: "Education",
Other: "Other",
},
},

tr: {
back: "Oluşturmaya dön",
eyebrow: "OLUŞTUR · FIRSAT",
title: "Profesyonel bir fırsat oluşturun.",
description:
"Bir iş birliği, profesyonel pozisyon veya yeni fırsat yayınlayın ve doğru kişileri bulun.",
details: "Fırsat detayları",
detailsText: "Fırsatın temel bilgilerini girin.",
opportunityTitle: "Fırsat başlığı",
titlePlaceholder: "ör. Bir Kentsel Tasarım Projesinde İş Birliği",
descriptionLabel: "Açıklama",
descriptionPlaceholder:
"Bu fırsat nedir? Ne yapılması gerekiyor ve hangi değer veya sonuç ortaya çıkacak?",
classification: "Sınıflandırma",
classificationText:
"İnsanların fırsatınızı keşfetmesini kolaylaştırın.",
category: "Kategori",
location: "Konum",
locationPlaceholder: "Şehir, Ülke veya Uzaktan",
collaboration: "İş birliği",
collaborationText:
"Sunduğunuz iş birliği türünü belirleyin.",
collaborationLabel: "İş birliği türü",
collaborationPlaceholder:
"ör. Proje bazlı, Tam zamanlı, Yarı zamanlı",
publish: "Fırsatı yayınla",
previewLabel: "FIRSAT",
previewTitle: "Fırsat başlığınız",
previewDescription:
"Fırsat açıklamanız oluştururken burada görünecek.",
nextTitle: "Yayınladıktan sonra ne olur?",
nextText:
"Fırsatınız doğru kişiler tarafından keşfedilebilir ve gerçek bir profesyonel iş birliğine dönüşebilir.",
successEyebrow: "FIRSAT OLUŞTURULDU",
successTitle: "Fırsatınız hazır.",
successText:
"Artık fırsatı yayınlayabilir ve doğru kişilerle bağlantı kurabilirsiniz.",
exploreOpportunities: "Fırsatları keşfet",
findPeople: "İnsanları bul",
categories: {
Architecture: "Mimarlık",
"Urban Design": "Kentsel Tasarım",
"Urban Planning": "Şehir Planlama",
Landscape: "Peyzaj",
"Interior Design": "İç Mekan Tasarımı",
Research: "Araştırma",
Engineering: "Mühendislik",
Technology: "Teknoloji",
Education: "Eğitim",
Other: "Diğer",
},
},

ar: {
back: "العودة إلى الإنشاء",
eyebrow: "إنشاء · فرصة",
title: "أنشئ فرصة مهنية.",
description:
"انشر تعاونًا أو فرصة مهنية جديدة واعثر على الأشخاص المناسبين.",
details: "تفاصيل الفرصة",
detailsText: "أدخل المعلومات الأساسية عن الفرصة.",
opportunityTitle: "عنوان الفرصة",
titlePlaceholder: "مثال: تعاون في مشروع تصميم حضري",
descriptionLabel: "الوصف",
descriptionPlaceholder:
"ما هي الفرصة؟ وما المطلوب إنجازه وما القيمة أو النتيجة المتوقعة؟",
classification: "التصنيف",
classificationText:
"صنّف الفرصة ليسهل على الآخرين اكتشافها.",
category: "الفئة",
location: "الموقع",
locationPlaceholder: "المدينة، الدولة أو عن بُعد",
collaboration: "التعاون",
collaborationText:
"حدد نوع التعاون الذي تقدمه.",
collaborationLabel: "نوع التعاون",
collaborationPlaceholder:
"مثال: مشروع، دوام كامل، دوام جزئي",
publish: "نشر الفرصة",
previewLabel: "فرصة",
previewTitle: "عنوان فرصتك",
previewDescription:
"سيظهر وصف الفرصة هنا أثناء إنشائها.",
nextTitle: "ماذا يحدث بعد النشر؟",
nextText:
"يمكن للأشخاص المناسبين اكتشاف فرصتك وتحويلها إلى تعاون مهني حقيقي.",
successEyebrow: "تم إنشاء الفرصة",
successTitle: "فرصتك جاهزة.",
successText:
"يمكنك الآن نشر الفرصة وربطها بالأشخاص المناسبين.",
exploreOpportunities: "استكشف الفرص",
findPeople: "ابحث عن أشخاص",
categories: {
Architecture: "الهندسة المعمارية",
"Urban Design": "التصميم الحضري",
"Urban Planning": "التخطيط الحضري",
Landscape: "تنسيق المواقع",
"Interior Design": "التصميم الداخلي",
Research: "البحث",
Engineering: "الهندسة",
Technology: "التكنولوجيا",
Education: "التعليم",
Other: "أخرى",
},
},
};

const categoryKeys = [
"Architecture",
"Urban Design",
"Urban Planning",
"Landscape",
"Interior Design",
"Research",
"Engineering",
"Technology",
"Education",
"Other",
] as const;

export default function CreateOpportunityPage() {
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

const submissionNotice = {
  fa: "فرم و اطلاعات شما حفظ شده‌اند، اما ثبت دائمی فرصت هنوز به سامانه متصل نشده است. در این مرحله چیزی در پایگاه داده ذخیره نشده است.",
  en: "Your form and entered information are preserved, but permanent opportunity submission is not connected yet. Nothing has been saved to the database.",
  tr: "Formunuz ve girdiğiniz bilgiler korunmuştur; ancak fırsatın kalıcı olarak kaydedilmesi henüz sisteme bağlanmamıştır. Veritabanına henüz hiçbir bilgi kaydedilmedi.",
  ar: "تم الاحتفاظ بالنموذج والمعلومات التي أدخلتها، لكن الحفظ الدائم للفرصة غير متصل بالنظام بعد. لم يتم حفظ أي بيانات في قاعدة البيانات."
}[locale];
const isRTL = locale === "fa" || locale === "ar";

const [title, setTitle] = useState("");
const [description, setDescription] = useState("");
const [category, setCategory] = useState("Architecture");
const [location, setLocation] = useState("");
const [collaboration, setCollaboration] = useState("");
const [submitAttempted, setSubmitAttempted] = useState(false);

function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
event.preventDefault();

if (!title.trim() || !description.trim()) {
  return;
}

setSubmitAttempted(true);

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


      {t.back}
    </Link>

    <span className="eyebrow">
      {t.eyebrow}
    </span>

    <h1>{t.title}</h1>

    <p>{t.description}</p>
  </section>

  <section className="form-layout">
    <form
      className="creation-form"
      onSubmit={handleSubmit}
    >
      {submitAttempted && (
        <div
          role="status"
          aria-live="polite"
          style={{
            marginBottom: 20,
            padding: "14px 16px",
            border: "1px solid #d97706",
            borderRadius: 12,
            background: "rgba(217, 119, 6, 0.08)",
          }}
        >
          {submissionNotice}
        </div>
      )}
      <div className="form-section">
        <div className="form-section-heading">
          <BriefcaseBusiness size={21} />

          <div>
            <h2>{t.details}</h2>
            <p>{t.detailsText}</p>
          </div>
        </div>

        <label>
          {t.opportunityTitle}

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
            placeholder={
              t.descriptionPlaceholder
            }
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
          {t.location}

          <div className="input-with-icon">
            <MapPin size={18} />

            <input
              value={location}
              onChange={(event) =>
                setLocation(event.target.value)
              }
              placeholder={
                t.locationPlaceholder
              }
            />
          </div>
        </label>
      </div>

      <div className="form-section">
        <div className="form-section-heading">
          <Users size={21} />

          <div>
            <h2>{t.collaboration}</h2>
            <p>{t.collaborationText}</p>
          </div>
        </div>

        <label>
          {t.collaborationLabel}

          <input
            value={collaboration}
            onChange={(event) =>
              setCollaboration(event.target.value)
            }
            placeholder={
              t.collaborationPlaceholder
            }
          />
        </label>
      </div>

      <button
        type="submit"
        className="primary-button submit-button"
      >
        {t.publish}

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
          <BriefcaseBusiness size={25} />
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
