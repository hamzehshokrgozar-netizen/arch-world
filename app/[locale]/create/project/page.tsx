"use client";

import { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
ArrowLeft,
ArrowRight,
Building2,
MapPin,
Tag,
Users,
} from "lucide-react";

type Locale = "fa" | "en" | "tr" | "ar";

const translations = {
fa: {
back: "بازگشت به ایجاد",
eyebrow: "ایجاد · پروژه",
title: "ایده را به یک پروژه واقعی تبدیل کنید.",
description:
"پروژه خود را معرفی کنید، هدف آن را مشخص کنید و افرادی را پیدا کنید که می‌توانند در ساخت آن همراه شما باشند.",
details: "جزئیات پروژه",
detailsText: "اطلاعات اصلی پروژه را وارد کنید.",
projectTitle: "عنوان پروژه",
titlePlaceholder: "مثلاً مرکز فرهنگی آینده",
descriptionLabel: "توضیحات پروژه",
descriptionPlaceholder:
"پروژه چیست؟ چه هدفی دارد و قرار است چه مسئله‌ای را حل کند؟",
classification: "دسته‌بندی",
classificationText: "پروژه خود را برای پیدا شدن بهتر دسته‌بندی کنید.",
category: "دسته",
location: "موقعیت",
locationPlaceholder: "شهر، کشور",
team: "تیم پروژه",
teamText: "نوع همکاری مورد نیاز را مشخص کنید.",
lookingFor: "به دنبال چه افرادی هستید؟",
lookingForPlaceholder: "مثلاً معمار، شهرساز، طراح منظر",
create: "ایجاد پروژه",
previewLabel: "پروژه",
previewTitle: "عنوان پروژه شما",
previewDescription:
"توضیحات پروژه شما هنگام ساخت در اینجا نمایش داده می‌شود.",
nextTitle: "بعد از ایجاد پروژه چه می‌شود؟",
nextText:
"پروژه شما می‌تواند افراد مناسب را جذب کند، یک تیم تشکیل دهد، وارد یک مسابقه شود یا به یک فرصت واقعی تبدیل شود.",
successEyebrow: "پروژه ایجاد شد",
successTitle: "پروژه شما آماده است.",
successText:
"حالا می‌توانید افراد مناسب را پیدا کنید و پروژه را به مرحله بعد ببرید.",
exploreProjects: "مشاهده پروژه‌ها",
findPeople: "پیدا کردن افراد",
categories: {
Architecture: "معماری",
"Urban Design": "طراحی شهری",
"Urban Planning": "برنامه‌ریزی شهری",
Landscape: "معماری منظر",
"Interior Design": "طراحی داخلی",
Research: "پژوهش",
Sustainability: "پایداری",
Technology: "فناوری",
Other: "سایر",
},
},

en: {
back: "Back to Create",
eyebrow: "CREATE · PROJECT",
title: "Turn an idea into a real project.",
description:
"Introduce your project, define its goal and find people who can help you build it.",
details: "Project details",
detailsText: "Enter the core information about your project.",
projectTitle: "Project title",
titlePlaceholder: "e.g. Future Cultural Center",
descriptionLabel: "Project description",
descriptionPlaceholder:
"What is the project? What is its goal and what problem does it solve?",
classification: "Classification",
classificationText: "Classify your project so people can discover it.",
category: "Category",
location: "Location",
locationPlaceholder: "City, Country",
team: "Project team",
teamText: "Define the type of collaboration you need.",
lookingFor: "Who are you looking for?",
lookingForPlaceholder: "e.g. Architect, Urban Designer, Landscape Architect",
create: "Create project",
previewLabel: "PROJECT",
previewTitle: "Your project title",
previewDescription:
"Your project description will appear here as you build it.",
nextTitle: "What happens after creating a project?",
nextText:
"Your project can attract the right people, form a team, enter a competition or become a real opportunity.",
successEyebrow: "PROJECT CREATED",
successTitle: "Your project is ready.",
successText:
"Now you can find the right people and move your project to the next stage.",
exploreProjects: "Explore projects",
findPeople: "Find people",
categories: {
Architecture: "Architecture",
"Urban Design": "Urban Design",
"Urban Planning": "Urban Planning",
Landscape: "Landscape",
"Interior Design": "Interior Design",
Research: "Research",
Sustainability: "Sustainability",
Technology: "Technology",
Other: "Other",
},
},

tr: {
back: "Oluşturmaya dön",
eyebrow: "OLUŞTUR · PROJE",
title: "Bir fikri gerçek bir projeye dönüştürün.",
description:
"Projenizi tanıtın, hedefini belirleyin ve projeyi geliştirebilecek kişileri bulun.",
details: "Proje detayları",
detailsText: "Projenizin temel bilgilerini girin.",
projectTitle: "Proje başlığı",
titlePlaceholder: "ör. Geleceğin Kültür Merkezi",
descriptionLabel: "Proje açıklaması",
descriptionPlaceholder:
"Proje nedir? Amacı nedir ve hangi problemi çözüyor?",
classification: "Sınıflandırma",
classificationText: "İnsanların projenizi keşfetmesini kolaylaştırın.",
category: "Kategori",
location: "Konum",
locationPlaceholder: "Şehir, Ülke",
team: "Proje ekibi",
teamText: "İhtiyacınız olan iş birliği türünü belirleyin.",
lookingFor: "Kimleri arıyorsunuz?",
lookingForPlaceholder: "ör. Mimar, Şehir Tasarımcısı, Peyzaj Mimarı",
create: "Proje oluştur",
previewLabel: "PROJE",
previewTitle: "Proje başlığınız",
previewDescription:
"Projenizi oluştururken açıklaması burada görünecek.",
nextTitle: "Proje oluşturduktan sonra ne olur?",
nextText:
"Projeniz doğru kişileri çekebilir, bir ekip oluşturabilir, bir yarışmaya katılabilir veya gerçek bir fırsata dönüşebilir.",
successEyebrow: "PROJE OLUŞTURULDU",
successTitle: "Projeniz hazır.",
successText:
"Şimdi doğru kişileri bulabilir ve projenizi bir sonraki aşamaya taşıyabilirsiniz.",
exploreProjects: "Projeleri keşfet",
findPeople: "İnsanları bul",
categories: {
Architecture: "Mimarlık",
"Urban Design": "Kentsel Tasarım",
"Urban Planning": "Şehir Planlama",
Landscape: "Peyzaj",
"Interior Design": "İç Mekan Tasarımı",
Research: "Araştırma",
Sustainability: "Sürdürülebilirlik",
Technology: "Teknoloji",
Other: "Diğer",
},
},

ar: {
back: "العودة إلى الإنشاء",
eyebrow: "إنشاء · مشروع",
title: "حوّل الفكرة إلى مشروع حقيقي.",
description:
"عرّف بمشروعك وحدد هدفه واعثر على الأشخاص القادرين على المساعدة في تطويره.",
details: "تفاصيل المشروع",
detailsText: "أدخل المعلومات الأساسية للمشروع.",
projectTitle: "عنوان المشروع",
titlePlaceholder: "مثال: المركز الثقافي المستقبلي",
descriptionLabel: "وصف المشروع",
descriptionPlaceholder:
"ما هو المشروع؟ وما هدفه وما المشكلة التي يحلها؟",
classification: "التصنيف",
classificationText: "صنّف مشروعك ليسهل على الآخرين اكتشافه.",
category: "الفئة",
location: "الموقع",
locationPlaceholder: "المدينة، الدولة",
team: "فريق المشروع",
teamText: "حدد نوع التعاون الذي تحتاج إليه.",
lookingFor: "من تبحث عنه؟",
lookingForPlaceholder: "مثال: معماري، مصمم حضري، مهندس تنسيق مواقع",
create: "إنشاء المشروع",
previewLabel: "مشروع",
previewTitle: "عنوان مشروعك",
previewDescription:
"سيظهر وصف مشروعك هنا أثناء إنشائه.",
nextTitle: "ماذا يحدث بعد إنشاء المشروع؟",
nextText:
"يمكن لمشروعك جذب الأشخاص المناسبين وتكوين فريق والدخول في مسابقة أو التحول إلى فرصة حقيقية.",
successEyebrow: "تم إنشاء المشروع",
successTitle: "مشروعك جاهز.",
successText:
"يمكنك الآن العثور على الأشخاص المناسبين ونقل مشروعك إلى المرحلة التالية.",
exploreProjects: "استكشف المشاريع",
findPeople: "ابحث عن أشخاص",
categories: {
Architecture: "الهندسة المعمارية",
"Urban Design": "التصميم الحضري",
"Urban Planning": "التخطيط الحضري",
Landscape: "تنسيق المواقع",
"Interior Design": "التصميم الداخلي",
Research: "البحث",
Sustainability: "الاستدامة",
Technology: "التكنولوجيا",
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
"Sustainability",
"Technology",
"Other",
] as const;

export default function CreateProjectPage() {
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
const [category, setCategory] = useState("Architecture");
const [location, setLocation] = useState("");
const [lookingFor, setLookingFor] = useState("");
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
> <section className="success-panel"> <div className="success-icon"> <Building2 size={34} /> </div>

```
      <span className="eyebrow">{t.successEyebrow}</span>

      <h1>{t.successTitle}</h1>

      <p>{t.successText}</p>

      <div className="success-actions">
        <Link
          href={`/${locale}/projects`}
          className="primary-button"
        >
          {t.exploreProjects}
          <ArrowRight
            size={17}
            style={{
              transform: isRTL ? "rotate(180deg)" : "none",
            }}
          />
        </Link>

        <Link
          href={`/${locale}/people`}
          className="secondary-button"
        >
          {t.findPeople}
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
          <Building2 size={21} />

          <div>
            <h2>{t.details}</h2>
            <p>{t.detailsText}</p>
          </div>
        </div>

        <label>
          {t.projectTitle}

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

      <div className="form-section">
        <div className="form-section-heading">
          <Users size={21} />

          <div>
            <h2>{t.team}</h2>
            <p>{t.teamText}</p>
          </div>
        </div>

        <label>
          {t.lookingFor}

          <input
            value={lookingFor}
            onChange={(event) =>
              setLookingFor(event.target.value)
            }
            placeholder={t.lookingForPlaceholder}
          />
        </label>
      </div>

      <button
        type="submit"
        className="primary-button submit-button"
      >
        {t.create}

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
          <Building2 size={25} />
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
