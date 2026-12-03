import Link from "next/link";
import type { Locale } from "@/lib/data";

type LocalizedText = Record<Locale, string>;

type LandItem = {
  slug: string;
  title: LocalizedText;
  type: LocalizedText;
  location: LocalizedText;
  area: string;
  status: LocalizedText;
  potential: LocalizedText;
  description: LocalizedText;
  identity: LocalizedText;
  risk: LocalizedText;
  riskSummary: LocalizedText;
  planning: LocalizedText;
  physical: LocalizedText;
  architecture: LocalizedText;
  market: LocalizedText;
  locationIntelligence: LocalizedText;
};

const lands: LandItem[] = [
  {
    slug: "gilan-coastal-site",
    title: {
      fa: "سایت ساحلی گیلان",
      en: "Gilan Coastal Site",
      tr: "Gilan Kıyı Alanı",
      ar: "الموقع الساحلي في جيلان",
    },
    type: {
      fa: "زمین ساحلی",
      en: "Coastal Land",
      tr: "Kıyı Arazisi",
      ar: "أرض ساحلية",
    },
    location: {
      fa: "گیلان، ایران",
      en: "Gilan, Iran",
      tr: "Gilan, İran",
      ar: "جيلان، إيران",
    },
    area: "4,800 m²",
    status: {
      fa: "در بررسی",
      en: "Under review",
      tr: "İnceleniyor",
      ar: "قيد المراجعة",
    },
    potential: {
      fa: "توسعه کم‌تراکم",
      en: "Low-density development",
      tr: "Düşük yoğunluklu gelişim",
      ar: "تطوير منخفض الكثافة",
    },
    description: {
      fa: "یک سایت نمونه برای نمایش ساختار تحلیل زمین، موقعیت، پتانسیل توسعه و لایه‌های ریسک.",
      en: "A sample site demonstrating land analysis, location intelligence, development potential, and risk layers.",
      tr: "Arazi analizi, konum zekâsı, geliştirme potansiyeli ve risk katmanlarını gösteren örnek bir alan.",
      ar: "موقع نموذجي لعرض تحليل الأرض وذكاء الموقع وإمكانات التطوير وطبقات المخاطر.",
    },
    identity: {
      fa: "سایت نمونه ساحلی",
      en: "Sample coastal site",
      tr: "Örnek kıyı alanı",
      ar: "موقع ساحلي نموذجي",
    },
    risk: {
      fa: "نیازمند راستی‌آزمایی",
      en: "Verification required",
      tr: "Doğrulama gerekli",
      ar: "يتطلب التحقق",
    },
    riskSummary: {
      fa: "برای تصمیم نهایی باید اسناد، کاربری، دسترسی و محدودیت‌های محیطی با داده معتبر بررسی شوند.",
      en: "Documents, land use, access, and environmental constraints must be verified before any final decision.",
      tr: "Nihai karar öncesinde belgeler, kullanım, erişim ve çevresel kısıtlar doğrulanmalıdır.",
      ar: "يجب التحقق من المستندات والاستخدام والوصول والقيود البيئية قبل اتخاذ أي قرار نهائي.",
    },
    planning: {
      fa: "بررسی کاربری و ضوابط محلی پیش از هر تصمیم ضروری است.",
      en: "Local land-use rules and planning constraints require verification before any decision.",
      tr: "Karar öncesinde yerel kullanım kuralları ve planlama kısıtları doğrulanmalıdır.",
      ar: "يجب التحقق من قواعد استخدام الأرض والقيود التخطيطية المحلية قبل اتخاذ القرار.",
    },
    physical: {
      fa: "توپوگرافی، آب، خاک، دسترسی و شرایط اقلیمی باید با داده معتبر بررسی شوند.",
      en: "Topography, water, soil, access, and climate conditions require reliable data.",
      tr: "Topografya, su, zemin, erişim ve iklim koşulları güvenilir verilerle incelenmelidir.",
      ar: "يجب دراسة التضاريس والمياه والتربة والوصول والظروف المناخية ببيانات موثوقة.",
    },
    architecture: {
      fa: "ظرفیت توسعه کم‌تراکم؛ نیازمند مطالعه دقیق حجم، دسترسی و ضوابط.",
      en: "Low-density development potential; requires detailed study of massing, access, and regulations.",
      tr: "Düşük yoğunluklu gelişim potansiyeli; kütle, erişim ve mevzuat için ayrıntılı çalışma gerekir.",
      ar: "إمكانات تطوير منخفض الكثافة؛ تتطلب دراسة دقيقة للكتلة والوصول واللوائح.",
    },
    market: {
      fa: "ارزیابی بازار نیازمند مقایسه معاملات و عرضه و تقاضای محلی است.",
      en: "Market assessment requires comparison of local transactions, supply, and demand.",
      tr: "Piyasa değerlendirmesi yerel işlemler, arz ve talep karşılaştırmasını gerektirir.",
      ar: "يتطلب تقييم السوق مقارنة المعاملات المحلية والعرض والطلب.",
    },
    locationIntelligence: {
      fa: "تحلیل دسترسی، همجواری‌ها و ارتباط با شبکه شهری.",
      en: "Analysis of access, surroundings, and connection to the urban network.",
      tr: "Erişim, çevre ilişkileri ve kentsel ağ bağlantısının analizi.",
      ar: "تحليل الوصول والمجاورات والارتباط بشبكة المدينة.",
    },
  },
  {
    slug: "urban-edge-tehran",
    title: {
      fa: "لبه شهری تهران",
      en: "Tehran Urban Edge",
      tr: "Tahran Kentsel Kenarı",
      ar: "الحافة الحضرية في طهران",
    },
    type: {
      fa: "زمین شهری",
      en: "Urban Land",
      tr: "Kentsel Arazi",
      ar: "أرض حضرية",
    },
    location: {
      fa: "تهران، ایران",
      en: "Tehran, Iran",
      tr: "Tahran, İran",
      ar: "طهران، إيران",
    },
    area: "2,150 m²",
    status: {
      fa: "ارزیابی اولیه",
      en: "Initial assessment",
      tr: "İlk değerlendirme",
      ar: "التقييم الأولي",
    },
    potential: {
      fa: "توسعه شهری",
      en: "Urban development",
      tr: "Kentsel gelişim",
      ar: "تطوير حضري",
    },
    description: {
      fa: "نمونه‌ای برای بررسی رابطه زمین با ساختار شهری و ظرفیت‌های توسعه.",
      en: "A sample site for studying the relationship between land, urban structure, and development capacity.",
      tr: "Arazi, kentsel yapı ve geliştirme kapasitesi arasındaki ilişkiyi inceleyen örnek alan.",
      ar: "موقع نموذجي لدراسة العلاقة بين الأرض والبنية الحضرية وقدرة التطوير.",
    },
    identity: {
      fa: "سایت نمونه لبه شهری",
      en: "Sample urban-edge site",
      tr: "Örnek kentsel kenar alanı",
      ar: "موقع نموذجي على الحافة الحضرية",
    },
    risk: {
      fa: "نیازمند راستی‌آزمایی",
      en: "Verification required",
      tr: "Doğrulama gerekli",
      ar: "يتطلب التحقق",
    },
    riskSummary: {
      fa: "وضعیت کاربری، دسترسی، ضوابط ساخت و اسناد باید پیش از تصمیم بررسی شوند.",
      en: "Land use, access, development rules, and documentation require verification before a decision.",
      tr: "Kullanım, erişim, yapılaşma kuralları ve belgeler karar öncesinde doğrulanmalıdır.",
      ar: "يجب التحقق من الاستخدام والوصول وقواعد البناء والمستندات قبل اتخاذ القرار.",
    },
    planning: {
      fa: "بررسی طرح‌ها، کاربری و محدودیت‌های توسعه ضروری است.",
      en: "Plans, land use, and development constraints require review.",
      tr: "Planlar, kullanım ve geliştirme kısıtları incelenmelidir.",
      ar: "يجب مراجعة المخططات والاستخدام وقيود التطوير.",
    },
    physical: {
      fa: "دسترسی، توپوگرافی، زیرساخت و شرایط فیزیکی باید ارزیابی شوند.",
      en: "Access, topography, infrastructure, and physical conditions should be assessed.",
      tr: "Erişim, topografya, altyapı ve fiziksel koşullar değerlendirilmelidir.",
      ar: "يجب تقييم الوصول والتضاريس والبنية التحتية والظروف الفيزيائية.",
    },
    architecture: {
      fa: "ظرفیت توسعه شهری وابسته به ضوابط، دسترسی و ساختار پیرامونی است.",
      en: "Urban development capacity depends on regulations, access, and surrounding structure.",
      tr: "Kentsel geliştirme kapasitesi mevzuat, erişim ve çevre yapısına bağlıdır.",
      ar: "تعتمد قدرة التطوير الحضري على اللوائح والوصول والبنية المحيطة.",
    },
    market: {
      fa: "برای تحلیل بازار باید نمونه‌های مشابه و معاملات محلی بررسی شوند.",
      en: "Comparable sites and local transactions should be reviewed for market analysis.",
      tr: "Piyasa analizi için benzer alanlar ve yerel işlemler incelenmelidir.",
      ar: "يجب مراجعة المواقع المماثلة والمعاملات المحلية لتحليل السوق.",
    },
    locationIntelligence: {
      fa: "تحلیل اتصال به شبکه شهری، دسترسی‌ها و همجواری‌های سایت.",
      en: "Analysis of urban network connections, access, and site surroundings.",
      tr: "Kentsel ağ bağlantıları, erişim ve çevre ilişkilerinin analizi.",
      ar: "تحليل الاتصال بالشبكة الحضرية والوصول ومجاورات الموقع.",
    },
  },
  {
    slug: "rural-development-site",
    title: {
      fa: "سایت توسعه روستایی",
      en: "Rural Development Site",
      tr: "Kırsal Gelişim Alanı",
      ar: "موقع التنمية الريفية",
    },
    type: {
      fa: "زمین روستایی",
      en: "Rural Land",
      tr: "Kırsal Arazi",
      ar: "أرض ريفية",
    },
    location: {
      fa: "مازندران، ایران",
      en: "Mazandaran, Iran",
      tr: "Mazandaran, İran",
      ar: "مازندران، إيران",
    },
    area: "8,600 m²",
    status: {
      fa: "مطالعه امکان‌سنجی",
      en: "Feasibility study",
      tr: "Fizibilite çalışması",
      ar: "دراسة جدوى",
    },
    potential: {
      fa: "توسعه گردشگری",
      en: "Tourism development",
      tr: "Turizm gelişimi",
      ar: "تطوير سياحي",
    },
    description: {
      fa: "نمونه‌ای برای نمایش ارزیابی اولیه ظرفیت توسعه در یک سایت روستایی.",
      en: "A sample site demonstrating preliminary development assessment in a rural context.",
      tr: "Kırsal bağlamda ön geliştirme değerlendirmesini gösteren örnek alan.",
      ar: "موقع نموذجي لعرض التقييم الأولي لإمكانات التطوير في سياق ريفي.",
    },
    identity: {
      fa: "سایت نمونه روستایی",
      en: "Sample rural site",
      tr: "Örnek kırsal alan",
      ar: "موقع ريفي نموذجي",
    },
    risk: {
      fa: "نیازمند بررسی",
      en: "Review required",
      tr: "İnceleme gerekli",
      ar: "يتطلب المراجعة",
    },
    riskSummary: {
      fa: "کاربری، محدودیت‌های محیطی، دسترسی و امکان توسعه باید با مدارک و داده معتبر بررسی شوند.",
      en: "Land use, environmental constraints, access, and development feasibility require verified data.",
      tr: "Kullanım, çevresel kısıtlar, erişim ve geliştirme fizibilitesi doğrulanmış verilerle incelenmelidir.",
      ar: "يجب دراسة الاستخدام والقيود البيئية والوصول وإمكانات التطوير ببيانات موثوقة.",
    },
    planning: {
      fa: "ضوابط کاربری زمین و محدودیت‌های توسعه باید به‌صورت رسمی بررسی شوند.",
      en: "Land-use rules and development restrictions should be formally verified.",
      tr: "Arazi kullanım kuralları ve geliştirme kısıtları resmi olarak doğrulanmalıdır.",
      ar: "يجب التحقق رسميًا من قواعد استخدام الأرض وقيود التطوير.",
    },
    physical: {
      fa: "توپوگرافی، پوشش گیاهی، آب، خاک و دسترسی از لایه‌های کلیدی تحلیل هستند.",
      en: "Topography, vegetation, water, soil, and access are key analysis layers.",
      tr: "Topografya, bitki örtüsü, su, zemin ve erişim temel analiz katmanlarıdır.",
      ar: "التضاريس والغطاء النباتي والمياه والتربة والوصول هي طبقات رئيسية للتحليل.",
    },
    architecture: {
      fa: "پتانسیل توسعه گردشگری نیازمند بررسی ظرفیت سایت و محدودیت‌های محیطی است.",
      en: "Tourism development potential requires assessment of site capacity and environmental constraints.",
      tr: "Turizm geliştirme potansiyeli, alan kapasitesi ve çevresel kısıtların değerlendirilmesini gerektirir.",
      ar: "تتطلب إمكانات التطوير السياحي تقييم قدرة الموقع والقيود البيئية.",
    },
    market: {
      fa: "تقاضای گردشگری، نمونه‌های مشابه و اقتصاد محلی باید بررسی شوند.",
      en: "Tourism demand, comparable projects, and local economics should be assessed.",
      tr: "Turizm talebi, benzer projeler ve yerel ekonomi değerlendirilmelidir.",
      ar: "يجب تقييم الطلب السياحي والمشاريع المماثلة والاقتصاد المحلي.",
    },
    locationIntelligence: {
      fa: "دسترسی، ارتباط با مراکز جمعیتی و شبکه گردشگری باید تحلیل شود.",
      en: "Access, connections to population centers, and tourism networks should be analyzed.",
      tr: "Erişim, nüfus merkezleri ve turizm ağlarıyla bağlantılar analiz edilmelidir.",
      ar: "يجب تحليل الوصول والارتباط بمراكز السكان وشبكات السياحة.",
    },
  },
  {
    slug: "mixed-use-development-site",
    title: {
      fa: "سایت توسعه چندمنظوره",
      en: "Mixed-Use Development Site",
      tr: "Karma Kullanımlı Gelişim Alanı",
      ar: "موقع تطوير متعدد الاستخدامات",
    },
    type: {
      fa: "زمین توسعه",
      en: "Development Land",
      tr: "Geliştirme Arazisi",
      ar: "أرض تطوير",
    },
    location: {
      fa: "دبی، امارات",
      en: "Dubai, UAE",
      tr: "Dubai, BAE",
      ar: "دبي، الإمارات",
    },
    area: "12,400 m²",
    status: {
      fa: "تحلیل پتانسیل",
      en: "Potential analysis",
      tr: "Potansiyel analizi",
      ar: "تحليل الإمكانات",
    },
    potential: {
      fa: "توسعه چندمنظوره",
      en: "Mixed-use development",
      tr: "Karma kullanımlı gelişim",
      ar: "تطوير متعدد الاستخدامات",
    },
    description: {
      fa: "نمونه‌ای برای نمایش تحلیل چندلایه یک سایت توسعه و بررسی سناریوهای احتمالی.",
      en: "A sample site for demonstrating multi-layer development analysis and potential scenarios.",
      tr: "Çok katmanlı geliştirme analizi ve potansiyel senaryoları gösteren örnek alan.",
      ar: "موقع نموذجي لعرض التحليل متعدد الطبقات وسيناريوهات التطوير المحتملة.",
    },
    identity: {
      fa: "سایت نمونه توسعه",
      en: "Sample development site",
      tr: "Örnek geliştirme alanı",
      ar: "موقع تطوير نموذجي",
    },
    risk: {
      fa: "نیازمند راستی‌آزمایی",
      en: "Verification required",
      tr: "Doğrulama gerekli",
      ar: "يتطلب التحقق",
    },
    riskSummary: {
      fa: "ضوابط توسعه، زیرساخت، بازار و اسناد باید پیش از هر تصمیم سرمایه‌گذاری بررسی شوند.",
      en: "Development rules, infrastructure, market conditions, and documentation require verification before investment decisions.",
      tr: "Geliştirme kuralları, altyapı, piyasa koşulları ve belgeler yatırım öncesinde doğrulanmalıdır.",
      ar: "يجب التحقق من قواعد التطوير والبنية التحتية والسوق والمستندات قبل قرارات الاستثمار.",
    },
    planning: {
      fa: "کاربری‌های مجاز، تراکم، ارتفاع و سایر ضوابط توسعه باید بررسی شوند.",
      en: "Permitted uses, density, height, and other development rules should be verified.",
      tr: "İzin verilen kullanımlar, yoğunluk, yükseklik ve diğer geliştirme kuralları doğrulanmalıdır.",
      ar: "يجب التحقق من الاستخدامات المسموح بها والكثافة والارتفاع وقواعد التطوير الأخرى.",
    },
    physical: {
      fa: "زیرساخت، دسترسی، شرایط سایت و محدودیت‌های فیزیکی باید ارزیابی شوند.",
      en: "Infrastructure, access, site conditions, and physical constraints should be assessed.",
      tr: "Altyapı, erişim, alan koşulları ve fiziksel kısıtlar değerlendirilmelidir.",
      ar: "يجب تقييم البنية التحتية والوصول وظروف الموقع والقيود الفيزيائية.",
    },
    architecture: {
      fa: "پتانسیل چندمنظوره نیازمند مطالعه سناریوهای برنامه‌ریزی، حجم و عملکرد است.",
      en: "Mixed-use potential requires scenario studies for planning, massing, and program.",
      tr: "Karma kullanım potansiyeli planlama, kütle ve program senaryolarının incelenmesini gerektirir.",
      ar: "تتطلب إمكانات الاستخدام المتعدد دراسة سيناريوهات التخطيط والكتلة والبرنامج.",
    },
    market: {
      fa: "ارزیابی بازار باید بر اساس معاملات، پروژه‌های رقیب و تقاضای واقعی انجام شود.",
      en: "Market assessment should be based on transactions, competing projects, and real demand.",
      tr: "Piyasa değerlendirmesi işlemler, rakip projeler ve gerçek talebe dayanmalıdır.",
      ar: "يجب أن يستند تقييم السوق إلى المعاملات والمشاريع المنافسة والطلب الحقيقي.",
    },
    locationIntelligence: {
      fa: "تحلیل شبکه دسترسی، همجواری‌ها، خدمات و ارتباطات شهری.",
      en: "Analysis of access networks, surroundings, services, and urban connections.",
      tr: "Erişim ağları, çevre ilişkileri, hizmetler ve kentsel bağlantıların analizi.",
      ar: "تحليل شبكات الوصول والمجاورات والخدمات والروابط الحضرية.",
    },
  },
];

const text: Record<
  Locale,
  {
    kicker: string;
    back: string;
    sample: string;
    sampleNote: string;
    overview: string;
    locationIntelligence: string;
    planning: string;
    physical: string;
    development: string;
    architecture: string;
    market: string;
    risk: string;
    identity: string;
    decision: string;
    decisionText: string;
    location: string;
    area: string;
    type: string;
    status: string;
    potential: string;
    related: string;
    analyse: string;
    comingSoon: string;
    map: string;
    mapNote: string;
    notFound: string;
  }
> = {
  fa: {
    kicker: "ARCH.WORLD / LAND",
    back: "بازگشت به زمین‌ها",
    sample: "نمونه مفهومی",
    sampleNote:
      "این صفحه یک نمونه مفهومی از ساختار تحلیل زمین در ARCH.WORLD است و داده‌های آن برای تصمیم واقعی کافی نیست.",
    overview: "نمای کلی زمین",
    locationIntelligence: "هوش مکانی",
    planning: "برنامه‌ریزی و کاربری زمین",
    physical: "فیزیکی و محیطی",
    development: "پتانسیل توسعه",
    architecture: "پتانسیل معماری",
    market: "دید بازار",
    risk: "نمای ریسک",
    identity: "هویت سایت",
    decision: "لایه تصمیم",
    decisionText:
      "وضعیت فعلی صرفاً یک ارزیابی اولیه است. تصمیم نهایی باید بر پایه شواهد معتبر، استعلام‌ها و تحلیل تخصصی انجام شود.",
    location: "موقعیت",
    area: "مساحت",
    type: "نوع زمین",
    status: "وضعیت",
    potential: "پتانسیل",
    related: "زمین‌های مرتبط",
    analyse: "شروع تحلیل سایت",
    comingSoon: "به‌زودی",
    map: "نمایش شماتیک موقعیت",
    mapNote: "این نقشه نمونه است و موقعیت واقعی ملک را نمایش نمی‌دهد.",
    notFound: "زمین موردنظر پیدا نشد.",
  },
  en: {
    kicker: "ARCH.WORLD / LAND",
    back: "Back to land",
    sample: "Conceptual sample",
    sampleNote:
      "This page is a conceptual sample of ARCH.WORLD land analysis. Its data is not sufficient for a real-world decision.",
    overview: "Land overview",
    locationIntelligence: "Location intelligence",
    planning: "Planning & land use",
    physical: "Physical & environmental",
    development: "Development potential",
    architecture: "Architecture potential",
    market: "Market view",
    risk: "Risk overview",
    identity: "Site identity",
    decision: "Decision layer",
    decisionText:
      "The current status is preliminary. Final decisions should rely on verified evidence, official inquiries, and expert analysis.",
    location: "Location",
    area: "Area",
    type: "Land type",
    status: "Status",
    potential: "Potential",
    related: "Related land",
    analyse: "Start site analysis",
    comingSoon: "Coming soon",
    map: "Schematic location",
    mapNote: "This is a sample map and does not represent the real property location.",
    notFound: "The requested land was not found.",
  },
  tr: {
    kicker: "ARCH.WORLD / LAND",
    back: "Arazilere dön",
    sample: "Kavramsal örnek",
    sampleNote:
      "Bu sayfa ARCH.WORLD arazi analiz yapısının kavramsal bir örneğidir. Veriler gerçek bir karar için yeterli değildir.",
    overview: "Arazi özeti",
    locationIntelligence: "Konum zekâsı",
    planning: "Planlama ve arazi kullanımı",
    physical: "Fiziksel ve çevresel",
    development: "Geliştirme potansiyeli",
    architecture: "Mimari potansiyel",
    market: "Piyasa görünümü",
    risk: "Risk özeti",
    identity: "Alan kimliği",
    decision: "Karar katmanı",
    decisionText:
      "Mevcut durum ön değerlendirmedir. Nihai kararlar doğrulanmış kanıtlara, resmi sorgulara ve uzman analizine dayanmalıdır.",
    location: "Konum",
    area: "Alan",
    type: "Arazi türü",
    status: "Durum",
    potential: "Potansiyel",
    related: "İlgili araziler",
    analyse: "Alan analizini başlat",
    comingSoon: "Yakında",
    map: "Şematik konum",
    mapNote: "Bu örnek bir haritadır ve gerçek mülk konumunu göstermez.",
    notFound: "İstenen arazi bulunamadı.",
  },
  ar: {
    kicker: "ARCH.WORLD / LAND",
    back: "العودة إلى الأراضي",
    sample: "نموذج مفاهيمي",
    sampleNote:
      "هذه الصفحة نموذج مفاهيمي لبنية تحليل الأراضي في ARCH.WORLD، والبيانات المعروضة غير كافية لاتخاذ قرار واقعي.",
    overview: "نظرة عامة على الأرض",
    locationIntelligence: "ذكاء الموقع",
    planning: "التخطيط واستخدام الأرض",
    physical: "الجوانب الفيزيائية والبيئية",
    development: "إمكانات التطوير",
    architecture: "الإمكانات المعمارية",
    market: "رؤية السوق",
    risk: "نظرة المخاطر",
    identity: "هوية الموقع",
    decision: "طبقة القرار",
    decisionText:
      "الحالة الحالية أولية فقط. يجب أن تستند القرارات النهائية إلى الأدلة الموثقة والاستعلامات الرسمية والتحليل المتخصص.",
    location: "الموقع",
    area: "المساحة",
    type: "نوع الأرض",
    status: "الحالة",
    potential: "الإمكانات",
    related: "أراضٍ ذات صلة",
    analyse: "بدء تحليل الموقع",
    comingSoon: "قريبًا",
    map: "الموقع التخطيطي",
    mapNote: "هذه خريطة نموذجية ولا تمثل الموقع الحقيقي للعقار.",
    notFound: "لم يتم العثور على الأرض المطلوبة.",
  },
};

export default async function LandDetail({
  params,
}: {
  params: Promise<{ locale: Locale; slug: string }>;
}) {
  const { locale, slug } = await params;

  const currentLocale: Locale =
    locale === "fa" || locale === "en" || locale === "tr" || locale === "ar"
      ? locale
      : "en";

  const t = text[currentLocale];
  const land = lands.find((item) => item.slug === slug);

  const direction = currentLocale === "fa" || currentLocale === "ar" ? "rtl" : "ltr";

  if (!land) {
    return (
      <main className="aw-land-detail" dir={direction} lang={currentLocale}>
        <div className="aw-land-detail-shell">
          <Link className="aw-land-detail-back" href={`/${currentLocale}/land`}>
            ← {t.back}
          </Link>

          <section className="aw-land-detail-empty">
            <span>{t.kicker}</span>
            <h1>{t.notFound}</h1>
          </section>
        </div>
      </main>
    );
  }

  const related = lands
    .filter((item) => item.slug !== land.slug)
    .slice(0, 2);

  const layers = [
    {
      number: "01",
      title: t.identity,
      text: land.identity[currentLocale],
    },
    {
      number: "02",
      title: t.locationIntelligence,
      text: land.locationIntelligence[currentLocale],
    },
    {
      number: "03",
      title: t.planning,
      text: land.planning[currentLocale],
    },
    {
      number: "04",
      title: t.physical,
      text: land.physical[currentLocale],
    },
    {
      number: "05",
      title: t.development,
      text: land.potential[currentLocale],
    },
    {
      number: "06",
      title: t.architecture,
      text: land.architecture[currentLocale],
    },
    {
      number: "07",
      title: t.market,
      text: land.market[currentLocale],
    },
    {
      number: "08",
      title: t.risk,
      text: land.riskSummary[currentLocale],
    },
  ];

  return (
    <main className="aw-land-detail" dir={direction} lang={currentLocale}>
      <div className="aw-land-detail-shell">
        <Link className="aw-land-detail-back" href={`/${currentLocale}/land`}>
          ← {t.back}
        </Link>

        <div className="aw-land-detail-sample">
          <span>{t.sample}</span>
          <p>{t.sampleNote}</p>
        </div>

        <section className="aw-land-detail-hero">
          <div className="aw-land-detail-hero-copy">
            <span className="aw-land-detail-kicker">{t.kicker}</span>

            <h1>{land.title[currentLocale]}</h1>

            <p className="aw-land-detail-description">
              {land.description[currentLocale]}
            </p>

            <div className="aw-land-detail-meta">
              <span>{land.type[currentLocale]}</span>
              <span>{land.location[currentLocale]}</span>
              <span>{land.area}</span>
            </div>
          </div>

          <div className="aw-land-detail-map" aria-label={t.map}>
            <div className="aw-land-detail-map-grid" />
            <div className="aw-land-detail-map-point" />
            <div className="aw-land-detail-map-label">
              <strong>{t.map}</strong>
              <span>{t.mapNote}</span>
            </div>
          </div>
        </section>

        <section className="aw-land-detail-overview">
          <div className="aw-land-detail-section-head">
            <span>00</span>
            <h2>{t.overview}</h2>
          </div>

          <div className="aw-land-detail-facts">
            <div>
              <span>{t.type}</span>
              <strong>{land.type[currentLocale]}</strong>
            </div>

            <div>
              <span>{t.location}</span>
              <strong>{land.location[currentLocale]}</strong>
            </div>

            <div>
              <span>{t.area}</span>
              <strong>{land.area}</strong>
            </div>

            <div>
              <span>{t.status}</span>
              <strong>{land.status[currentLocale]}</strong>
            </div>

            <div>
              <span>{t.potential}</span>
              <strong>{land.potential[currentLocale]}</strong>
            </div>
          </div>
        </section>

        <section className="aw-land-detail-main-grid">
          <div className="aw-land-detail-layers">
            <div className="aw-land-detail-section-head">
              <span>01—08</span>
              <h2>LAND INTELLIGENCE</h2>
            </div>

            <div className="aw-land-detail-layer-grid">
              {layers.map((layer) => (
                <article className="aw-land-detail-layer" key={layer.number}>
                  <span className="aw-land-detail-layer-number">{layer.number}</span>
                  <h3>{layer.title}</h3>
                  <p>{layer.text}</p>
                </article>
              ))}
            </div>
          </div>

          <aside className="aw-land-detail-decision">
            <span className="aw-land-detail-decision-kicker">
              {t.decision}
            </span>

            <div className="aw-land-detail-risk-mark">
              <span />
              <strong>{land.risk[currentLocale]}</strong>
            </div>

            <p>{t.decisionText}</p>

            <div className="aw-land-detail-decision-line">
              <span>{t.status}</span>
              <strong>{land.status[currentLocale]}</strong>
            </div>

            <div className="aw-land-detail-decision-line">
              <span>{t.potential}</span>
              <strong>{land.potential[currentLocale]}</strong>
            </div>

            <button
              className="aw-land-detail-disabled-cta"
              type="button"
              disabled
              title={t.comingSoon}
            >
              {t.analyse}
              <small>{t.comingSoon}</small>
            </button>
          </aside>
        </section>

        <section className="aw-land-detail-related">
          <div className="aw-land-detail-section-head">
            <span>09</span>
            <h2>{t.related}</h2>
          </div>

          <div className="aw-land-detail-related-grid">
            {related.map((item) => (
              <Link
                className="aw-land-detail-related-card"
                href={`/${currentLocale}/land/${item.slug}`}
                key={item.slug}
              >
                <span>{item.type[currentLocale]}</span>
                <h3>{item.title[currentLocale]}</h3>
                <p>{item.location[currentLocale]}</p>
                <strong>{item.area}</strong>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
