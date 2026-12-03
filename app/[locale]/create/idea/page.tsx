"use client";

import { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Lightbulb,
  MapPin,
  Tag,
} from "lucide-react";

type Locale = "fa" | "en" | "tr" | "ar";

const translations = {
  fa: {
    back: "بازگشت به ایجاد",
    eyebrow: "ایجاد · ایده",
    title: "فکر خود را به یک ایده تبدیل کنید.",
    description:
      "ایده خود را توضیح دهید، به آن جهت بدهید و آن را به افرادی معرفی کنید که می‌توانند توسعه‌اش دهند.",
    details: "جزئیات ایده",
    detailsText: "از هسته اصلی ایده خود شروع کنید.",
    ideaTitle: "عنوان ایده",
    titlePlaceholder: "مثلاً ساحل تطبیق‌پذیر",
    descriptionLabel: "توضیحات",
    descriptionPlaceholder:
      "ایده شما چیست؟ چه مسئله‌ای را حل می‌کند؟",
    classification: "دسته‌بندی",
    classificationText: "به دیگران کمک کنید ایده شما را پیدا کنند.",
    category: "دسته",
    location: "موقعیت",
    locationPlaceholder: "شهر، کشور",
    publish: "انتشار ایده",
    previewLabel: "ایده",
    previewTitle: "عنوان ایده شما",
    previewDescription:
      "توضیحات ایده شما هنگام ساخت در اینجا نمایش داده می‌شود.",
    nextTitle: "بعد از این چه اتفاقی می‌افتد؟",
    nextText:
      "ایده شما می‌تواند به افراد متصل شود، به یک تیم تبدیل شود، به پروژه برسد، وارد یک مسابقه شود یا به یک فرصت واقعی تبدیل شود.",
    successEyebrow: "ایده ایجاد شد",
    successTitle: "ایده شما آماده است.",
    successText:
      "مرحله بعدی، اتصال ایده شما به افراد مناسب و تبدیل آن به یک پروژه است.",
    exploreIdeas: "کاوش ایده‌ها",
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
    eyebrow: "CREATE · IDEA",
    title: "Turn your thought into an idea.",
    description:
      "Describe your idea, give it a direction and introduce it to people who can help develop it.",
    details: "Idea details",
    detailsText: "Start with the core of your idea.",
    ideaTitle: "Idea title",
    titlePlaceholder: "e.g. Adaptive Waterfront",
    descriptionLabel: "Description",
    descriptionPlaceholder:
      "What is your idea? What problem does it solve?",
    classification: "Classification",
    classificationText: "Help people discover your idea.",
    category: "Category",
    location: "Location",
    locationPlaceholder: "City, Country",
    publish: "Publish idea",
    previewLabel: "IDEA",
    previewTitle: "Your idea title",
    previewDescription:
      "Your idea description will appear here as you build it.",
    nextTitle: "What happens next?",
    nextText:
      "Your idea can connect with people, become a team, turn into a project, enter a competition or become a real opportunity.",
    successEyebrow: "IDEA CREATED",
    successTitle: "Your idea is ready.",
    successText:
      "The next step is connecting your idea with the right people and turning it into a project.",
    exploreIdeas: "Explore ideas",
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
    eyebrow: "OLUŞTUR · FİKİR",
    title: "Düşüncenizi bir fikre dönüştürün.",
    description:
      "Fikrinizi açıklayın, ona bir yön verin ve geliştirebilecek kişilerle tanıştırın.",
    details: "Fikir detayları",
    detailsText: "Fikrinizin temelinden başlayın.",
    ideaTitle: "Fikir başlığı",
    titlePlaceholder: "ör. Uyarlanabilir Kıyı Alanı",
    descriptionLabel: "Açıklama",
    descriptionPlaceholder:
      "Fikriniz nedir? Hangi problemi çözüyor?",
    classification: "Sınıflandırma",
    classificationText: "İnsanların fikrinizi keşfetmesine yardımcı olun.",
    category: "Kategori",
    location: "Konum",
    locationPlaceholder: "Şehir, Ülke",
    publish: "Fikri yayınla",
    previewLabel: "FİKİR",
    previewTitle: "Fikir başlığınız",
    previewDescription:
      "Fikrinizi oluştururken açıklaması burada görünecek.",
    nextTitle: "Sırada ne var?",
    nextText:
      "Fikriniz insanlarla bağlantı kurabilir, bir ekibe dönüşebilir, projeye dönüşebilir, bir yarışmaya katılabilir veya gerçek bir fırsata dönüşebilir.",
    successEyebrow: "FİKİR OLUŞTURULDU",
    successTitle: "Fikriniz hazır.",
    successText:
      "Sıradaki adım, fikrinizi doğru kişilerle buluşturmak ve onu bir projeye dönüştürmektir.",
    exploreIdeas: "Fikirleri keşfet",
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
    eyebrow: "إنشاء · فكرة",
    title: "حوّل فكرتك إلى فكرة قابلة للتطوير.",
    description:
      "صف فكرتك وحدد اتجاهها وقدمها إلى الأشخاص القادرين على تطويرها.",
    details: "تفاصيل الفكرة",
    detailsText: "ابدأ بجوهر فكرتك.",
    ideaTitle: "عنوان الفكرة",
    titlePlaceholder: "مثال: واجهة بحرية متكيفة",
    descriptionLabel: "الوصف",
    descriptionPlaceholder:
      "ما هي فكرتك؟ وما المشكلة التي تحلها؟",
    classification: "التصنيف",
    classificationText: "ساعد الآخرين على اكتشاف فكرتك.",
    category: "الفئة",
    location: "الموقع",
    locationPlaceholder: "المدينة، الدولة",
    publish: "نشر الفكرة",
    previewLabel: "فكرة",
    previewTitle: "عنوان فكرتك",
    previewDescription:
      "سيظهر وصف فكرتك هنا أثناء إنشائها.",
    nextTitle: "ماذا يحدث بعد ذلك؟",
    nextText:
      "يمكن لفكرتك أن تتصل بالأشخاص، أو تتحول إلى فريق، أو مشروع، أو تدخل مسابقة، أو تصبح فرصة حقيقية.",
    successEyebrow: "تم إنشاء الفكرة",
    successTitle: "فكرتك جاهزة.",
    successText:
      "الخطوة التالية هي ربط فكرتك بالأشخاص المناسبين وتحويلها إلى مشروع.",
    exploreIdeas: "استكشف الأفكار",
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

export default function CreateIdeaPage() {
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
      >
        <section className="success-panel">
          <div className="success-icon">
            <Lightbulb size={34} />
          </div>

          <span className="eyebrow">{t.successEyebrow}</span>

          <h1>{t.successTitle}</h1>

          <p>{t.successText}</p>

          <div className="success-actions">
            <Link
              href={`/${locale}/ideas`}
              className="primary-button"
            >
              {t.exploreIdeas}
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
    >
      <section className="page-hero">
        <Link
          href={`/${locale}/create`}
          className="back-link"
        >
          {isRTL ? (
            <ArrowRight size={16} />
          ) : (
            <ArrowLeft size={16} />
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
              <Lightbulb size={21} />

              <div>
                <h2>{t.details}</h2>
                <p>{t.detailsText}</p>
              </div>
            </div>

            <label>
              {t.ideaTitle}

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
                  <option key={key} value={key}>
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

          <button
            type="submit"
            className="primary-button submit-button"
          >
            {t.publish}

            <ArrowRight
              size={17}
              style={{
                transform: isRTL ? "rotate(180deg)" : "none",
              }}
            />
          </button>
        </form>

        <aside className="creation-sidebar">
          <div className="idea-preview">
            <div className="idea-preview-icon">
              <Lightbulb size={25} />
            </div>

            <span>{t.previewLabel}</span>

            <h2>{title || t.previewTitle}</h2>

            <p>
              {description || t.previewDescription}
            </p>

            <div className="preview-meta">
              <span>
                {t.categories[
                  category as keyof typeof t.categories
                ] || category}
              </span>

              {location && <span>{location}</span>}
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