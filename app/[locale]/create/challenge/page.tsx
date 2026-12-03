"use client";

import { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
AlertCircle,
ArrowLeft,
ArrowRight,
MapPin,
Tag,
Users,
} from "lucide-react";

type Locale = "fa" | "en" | "tr" | "ar";

const translations = {
fa: {
back: "بازگشت به ایجاد",
eyebrow: "ایجاد · چالش",
title: "یک مسئله واقعی را به یک چالش تبدیل کنید.",
description:
"یک مسئله معماری، شهری یا طراحی را تعریف کنید و از جامعه حرفه‌ای برای پیدا کردن راهکار دعوت کنید.",
details: "جزئیات چالش",
detailsText: "مسئله را واضح و قابل فهم تعریف کنید.",
challengeTitle: "عنوان چالش",
titlePlaceholder: "مثلاً بازآفرینی یک میدان شهری",
descriptionLabel: "شرح مسئله",
descriptionPlaceholder:
"چه مسئله‌ای وجود دارد؟ چرا مهم است و چه نوع راهکاری به دنبال آن هستید؟",
classification: "دسته‌بندی",
classificationText: "چالش خود را برای پیدا شدن بهتر دسته‌بندی کنید.",
category: "دسته",
location: "موقعیت",
locationPlaceholder: "شهر، کشور",
participants: "مخاطبان چالش",
participantsText: "مشخص کنید چه افرادی می‌توانند در حل مسئله مشارکت کنند.",
participantsLabel: "به دنبال چه افرادی هستید؟",
participantsPlaceholder: "مثلاً معمار، شهرساز، دانشجو، پژوهشگر",
publish: "انتشار چالش",
previewLabel: "چالش",
previewTitle: "عنوان چالش شما",
previewDescription:
"شرح مسئله شما هنگام ساخت در اینجا نمایش داده می‌شود.",
nextTitle: "بعد از انتشار چالش چه می‌شود؟",
nextText:
"چالش شما می‌تواند توسط متخصصان دیده شود، راهکارهای مختلف دریافت کند و به یک پروژه یا مسابقه تبدیل شود.",
successEyebrow: "چالش ایجاد شد",
successTitle: "چالش شما آماده است.",
successText:
"حالا می‌توانید مسئله را با جامعه حرفه‌ای به اشتراک بگذارید و راهکارهای جدید دریافت کنید.",
exploreChallenges: "مشاهده چالش‌ها",
findPeople: "پیدا کردن افراد",
categories: {
Architecture: "معماری",
"Urban Design": "طراحی شهری",
"Urban Planning": "برنامه‌ریزی شهری",
Landscape: "معماری منظر",
Sustainability: "پایداری",
Housing: "مسکن",
Mobility: "حمل‌ونقل و جابه‌جایی",
PublicSpace: "فضای عمومی",
Other: "سایر",
},
},

en: {
back: "Back to Create",
eyebrow: "CREATE · CHALLENGE",
title: "Turn a real problem into a challenge.",
description:
"Define an architectural, urban or design problem and invite the professional community to find solutions.",
details: "Challenge details",
detailsText: "Define the problem clearly and simply.",
challengeTitle: "Challenge title",
titlePlaceholder: "e.g. Revitalizing a City Square",
descriptionLabel: "Problem statement",
descriptionPlaceholder:
"What is the problem? Why does it matter and what kind of solution are you looking for?",
classification: "Classification",
classificationText:
"Classify your challenge so people can discover it.",
category: "Category",
location: "Location",
locationPlaceholder: "City, Country",
participants: "Challenge participants",
participantsText:
"Define who can contribute to solving the problem.",
participantsLabel: "Who are you looking for?",
participantsPlaceholder:
"e.g. Architect, Urban Designer, Student, Researcher",
publish: "Publish challenge",
previewLabel: "CHALLENGE",
previewTitle: "Your challenge title",
previewDescription:
"Your problem statement will appear here as you build it.",
nextTitle: "What happens after publishing?",
nextText:
"Your challenge can be discovered by professionals, receive different solutions and become a project or competition.",
successEyebrow: "CHALLENGE CREATED",
successTitle: "Your challenge is ready.",
successText:
"You can now share the problem with the professional community and receive new solutions.",
exploreChallenges: "Explore challenges",
findPeople: "Find people",
categories: {
Architecture: "Architecture",
"Urban Design": "Urban Design",
"Urban Planning": "Urban Planning",
Landscape: "Landscape",
Sustainability: "Sustainability",
Housing: "Housing",
Mobility: "Mobility",
PublicSpace: "Public Space",
Other: "Other",
},
},

tr: {
back: "Oluşturmaya dön",
eyebrow: "OLUŞTUR · SORUN",
title: "Gerçek bir problemi bir mücadeleye dönüştürün.",
description:
"Mimarlık, şehircilik veya tasarım alanındaki bir problemi tanımlayın ve profesyonel topluluğu çözüm üretmeye davet edin.",
details: "Sorun detayları",
detailsText: "Problemi açık ve anlaşılır şekilde tanımlayın.",
challengeTitle: "Sorun başlığı",
titlePlaceholder: "ör. Bir Kent Meydanının Yenilenmesi",
descriptionLabel: "Problem tanımı",
descriptionPlaceholder:
"Problem nedir? Neden önemlidir ve nasıl bir çözüm arıyorsunuz?",
classification: "Sınıflandırma",
classificationText:
"İnsanların sorununuzu keşfetmesini kolaylaştırın.",
category: "Kategori",
location: "Konum",
locationPlaceholder: "Şehir, Ülke",
participants: "Soruna katılacak kişiler",
participantsText:
"Problemin çözümüne kimlerin katkıda bulunabileceğini belirleyin.",
participantsLabel: "Kimleri arıyorsunuz?",
participantsPlaceholder:
"ör. Mimar, Şehir Tasarımcısı, Öğrenci, Araştırmacı",
publish: "Sorunu yayınla",
previewLabel: "SORUN",
previewTitle: "Sorun başlığınız",
previewDescription:
"Problem tanımınız oluştururken burada görünecek.",
nextTitle: "Yayınladıktan sonra ne olur?",
nextText:
"Sorununuz profesyoneller tarafından keşfedilebilir, farklı çözümler alabilir ve bir projeye veya yarışmaya dönüşebilir.",
successEyebrow: "SORUN OLUŞTURULDU",
successTitle: "Sorununuz hazır.",
successText:
"Artık problemi profesyonel toplulukla paylaşabilir ve yeni çözüm önerileri alabilirsiniz.",
exploreChallenges: "Sorunları keşfet",
findPeople: "İnsanları bul",
categories: {
Architecture: "Mimarlık",
"Urban Design": "Kentsel Tasarım",
"Urban Planning": "Şehir Planlama",
Landscape: "Peyzaj",
Sustainability: "Sürdürülebilirlik",
Housing: "Konut",
Mobility: "Ulaşım ve Hareketlilik",
PublicSpace: "Kamusal Alan",
Other: "Diğer",
},
},

ar: {
back: "العودة إلى الإنشاء",
eyebrow: "إنشاء · تحدٍ",
title: "حوّل مشكلة حقيقية إلى تحدٍ.",
description:
"حدّد مشكلة معمارية أو حضرية أو تصميمية وادعُ المجتمع المهني للمساهمة في إيجاد الحلول.",
details: "تفاصيل التحدي",
detailsText: "عرّف المشكلة بوضوح وبطريقة سهلة الفهم.",
challengeTitle: "عنوان التحدي",
titlePlaceholder: "مثال: إعادة تأهيل ساحة حضرية",
descriptionLabel: "وصف المشكلة",
descriptionPlaceholder:
"ما المشكلة؟ ولماذا هي مهمة؟ وما نوع الحل الذي تبحث عنه؟",
classification: "التصنيف",
classificationText:
"صنّف التحدي ليسهل على الآخرين اكتشافه.",
category: "الفئة",
location: "الموقع",
locationPlaceholder: "المدينة، الدولة",
participants: "المشاركون في التحدي",
participantsText:
"حدد الأشخاص الذين يمكنهم المساهمة في حل المشكلة.",
participantsLabel: "عن من تبحث؟",
participantsPlaceholder:
"مثال: معماري، مصمم حضري، طالب، باحث",
publish: "نشر التحدي",
previewLabel: "تحدٍ",
previewTitle: "عنوان التحدي",
previewDescription:
"سيظهر وصف المشكلة هنا أثناء إنشاء التحدي.",
nextTitle: "ماذا يحدث بعد النشر؟",
nextText:
"يمكن للمتخصصين اكتشاف التحدي وتقديم حلول مختلفة وتحويله إلى مشروع أو مسابقة.",
successEyebrow: "تم إنشاء التحدي",
successTitle: "تحديك جاهز.",
successText:
"يمكنك الآن مشاركة المشكلة مع المجتمع المهني والحصول على حلول جديدة.",
exploreChallenges: "استكشف التحديات",
findPeople: "ابحث عن أشخاص",
categories: {
Architecture: "الهندسة المعمارية",
"Urban Design": "التصميم الحضري",
"Urban Planning": "التخطيط الحضري",
Landscape: "تنسيق المواقع",
Sustainability: "الاستدامة",
Housing: "الإسكان",
Mobility: "النقل والحركة",
PublicSpace: "الفضاء العام",
Other: "أخرى",
},
},
};

const categoryKeys = [
"Architecture",
"Urban Design",
"Urban Planning",
"Landscape",
"Sustainability",
"Housing",
"Mobility",
"PublicSpace",
"Other",
] as const;

export default function CreateChallengePage() {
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
const [participants, setParticipants] = useState("");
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
> <section className="success-panel"> <div className="success-icon"> <AlertCircle size={34} /> </div>

```
      <span className="eyebrow">{t.successEyebrow}</span>

      <h1>{t.successTitle}</h1>

      <p>{t.successText}</p>

      <div className="success-actions">
        <Link
          href={`/${locale}/challenges`}
          className="primary-button"
        >
          {t.exploreChallenges}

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
          <AlertCircle size={21} />

          <div>
            <h2>{t.details}</h2>
            <p>{t.detailsText}</p>
          </div>
        </div>

        <label>
          {t.challengeTitle}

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
            <h2>{t.participants}</h2>
            <p>{t.participantsText}</p>
          </div>
        </div>

        <label>
          {t.participantsLabel}

          <input
            value={participants}
            onChange={(event) =>
              setParticipants(event.target.value)
            }
            placeholder={t.participantsPlaceholder}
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
          <AlertCircle size={25} />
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
