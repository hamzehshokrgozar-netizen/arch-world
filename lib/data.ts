export type Locale = "fa" | "en" | "tr" | "ar";

export type LocalizedText = {
  fa: string;
  en: string;
  tr: string;
  ar: string;
};

export type Competition = {
  id: string;
  slug: string;

  title: LocalizedText;
  description: LocalizedText;

  location: LocalizedText;
  category: LocalizedText;

  deadline: LocalizedText;
  prize: LocalizedText;

  entry: LocalizedText;
  status: LocalizedText;

  featured?: boolean;

  organizer: LocalizedText;
};

export const competitions: Competition[] = [
  {
    id: "1",
    slug: "future-cultural-center",

    title: {
      fa: "مرکز فرهنگی آینده",
      en: "Future Cultural Center",
      tr: "Geleceğin Kültür Merkezi",
      ar: "المركز الثقافي المستقبلي",
    },

    description: {
      fa: "طراحی یک مرکز فرهنگی معاصر که زندگی عمومی، معماری و هویت محلی را به یکدیگر پیوند دهد.",
      en: "Design a contemporary cultural center that connects public life, architecture and local identity.",
      tr: "Kamusal yaşamı, mimariyi ve yerel kimliği bir araya getiren çağdaş bir kültür merkezi tasarlayın.",
      ar: "صمّم مركزًا ثقافيًا معاصرًا يربط بين الحياة العامة والعمارة والهوية المحلية.",
    },

    location: {
      fa: "بین‌المللی · آزاد",
      en: "International · Open",
      tr: "Uluslararası · Açık",
      ar: "دولي · مفتوح",
    },

    category: {
      fa: "معماری",
      en: "Architecture",
      tr: "Mimarlık",
      ar: "العمارة",
    },

    deadline: {
      fa: "۱۸ اکتبر ۲۰۲۶",
      en: "18 Oct 2026",
      tr: "18 Eki 2026",
      ar: "18 أكتوبر 2026",
    },

    prize: {
      fa: "۲۵٬۰۰۰ دلار",
      en: "$25,000",
      tr: "$25,000",
      ar: "25,000 دولار",
    },

    entry: {
      fa: "پرداختی",
      en: "Paid",
      tr: "Ücretli",
      ar: "مدفوع",
    },

    status: {
      fa: "ثبت‌نام باز است",
      en: "Registration open",
      tr: "Kayıt açık",
      ar: "التسجيل مفتوح",
    },

    featured: true,

    organizer: {
      fa: "آرک‌چلنج",
      en: "ArchChallenge",
      tr: "ArchChallenge",
      ar: "ArchChallenge",
    },
  },

  {
    id: "2",
    slug: "green-city-2050",

    title: {
      fa: "شهر سبز ۲۰۵۰",
      en: "Green City 2050",
      tr: "Yeşil Şehir 2050",
      ar: "المدينة الخضراء 2050",
    },

    description: {
      fa: "یک منطقه شهری تاب‌آور را برای آینده‌ای کم‌کربن و انسان‌محور بازطراحی کنید.",
      en: "Reimagine a resilient district for a low-carbon, people-first future.",
      tr: "Düşük karbonlu ve insan odaklı bir gelecek için dirençli bir kentsel bölgeyi yeniden tasarlayın.",
      ar: "أعد تصور منطقة حضرية مرنة لمستقبل منخفض الكربون يضع الإنسان في المقدمة.",
    },

    location: {
      fa: "جهانی · شهرسازی",
      en: "Global · Urban Design",
      tr: "Küresel · Kentsel Tasarım",
      ar: "عالمي · التصميم الحضري",
    },

    category: {
      fa: "شهرسازی",
      en: "Urban Design",
      tr: "Kentsel Tasarım",
      ar: "التصميم الحضري",
    },

    deadline: {
      fa: "۲ نوامبر ۲۰۲۶",
      en: "02 Nov 2026",
      tr: "02 Kas 2026",
      ar: "2 نوفمبر 2026",
    },

    prize: {
      fa: "۱۵٬۰۰۰ دلار",
      en: "$15,000",
      tr: "$15,000",
      ar: "15,000 دولار",
    },

    entry: {
      fa: "رایگان",
      en: "Free",
      tr: "Ücretsiz",
      ar: "مجاني",
    },

    status: {
      fa: "ثبت‌نام باز است",
      en: "Registration open",
      tr: "Kayıt açık",
      ar: "التسجيل مفتوح",
    },

    featured: true,

    organizer: {
      fa: "آزمایشگاه آینده شهری",
      en: "Urban Futures Lab",
      tr: "Urban Futures Lab",
      ar: "مختبر المستقبل الحضري",
    },
  },

  {
    id: "3",
    slug: "small-space-big-idea",

    title: {
      fa: "فضای کوچک، ایده بزرگ",
      en: "Small Space, Big Idea",
      tr: "Küçük Alan, Büyük Fikir",
      ar: "مساحة صغيرة، فكرة كبيرة",
    },

    description: {
      fa: "یک فضای داخلی انعطاف‌پذیر برای زندگی شهری در فضاهای کوچک طراحی کنید.",
      en: "Create an adaptable interior for compact urban living.",
      tr: "Kompakt kentsel yaşam için uyarlanabilir bir iç mekân tasarlayın.",
      ar: "صمّم مساحة داخلية مرنة للحياة الحضرية في المساحات الصغيرة.",
    },

    location: {
      fa: "مسابقه دانشجویی",
      en: "Student Competition",
      tr: "Öğrenci Yarışması",
      ar: "مسابقة طلابية",
    },

    category: {
      fa: "طراحی داخلی",
      en: "Interior",
      tr: "İç Mekân",
      ar: "التصميم الداخلي",
    },

    deadline: {
      fa: "۲۵ نوامبر ۲۰۲۶",
      en: "25 Nov 2026",
      tr: "25 Kas 2026",
      ar: "25 نوفمبر 2026",
    },

    prize: {
      fa: "۸٬۰۰۰ دلار",
      en: "$8,000",
      tr: "$8,000",
      ar: "8,000 دولار",
    },

    entry: {
      fa: "رایگان",
      en: "Free",
      tr: "Ücretsiz",
      ar: "مجاني",
    },

    status: {
      fa: "به‌زودی",
      en: "Coming soon",
      tr: "Yakında",
      ar: "قريبًا",
    },

    organizer: {
      fa: "شبکه مدارس طراحی",
      en: "Design School Network",
      tr: "Design School Network",
      ar: "شبكة مدارس التصميم",
    },
  },

  {
    id: "4",
    slug: "coastal-resilience",

    title: {
      fa: "تاب‌آوری ساحلی",
      en: "Coastal Resilience",
      tr: "Kıyı Direnci",
      ar: "المرونة الساحلية",
    },

    description: {
      fa: "یک راهبرد منظر برای جوامعی طراحی کنید که با عدم قطعیت‌های اقلیمی زندگی می‌کنند.",
      en: "Develop a landscape strategy for communities living with climate uncertainty.",
      tr: "İklim belirsizliğiyle yaşayan topluluklar için bir peyzaj stratejisi geliştirin.",
      ar: "طوّر استراتيجية للمناظر الطبيعية للمجتمعات التي تعيش مع عدم اليقين المناخي.",
    },

    location: {
      fa: "بین‌المللی",
      en: "International",
      tr: "Uluslararası",
      ar: "دولي",
    },

    category: {
      fa: "منظر",
      en: "Landscape",
      tr: "Peyzaj",
      ar: "تنسيق المواقع",
    },

    deadline: {
      fa: "۱۲ دسامبر ۲۰۲۶",
      en: "12 Dec 2026",
      tr: "12 Ara 2026",
      ar: "12 ديسمبر 2026",
    },

    prize: {
      fa: "۲۰٬۰۰۰ دلار",
      en: "$20,000",
      tr: "$20,000",
      ar: "20,000 دولار",
    },

    entry: {
      fa: "پرداختی",
      en: "Paid",
      tr: "Ücretli",
      ar: "مدفوع",
    },

    status: {
      fa: "ثبت‌نام باز است",
      en: "Registration open",
      tr: "Kayıt açık",
      ar: "التسجيل مفتوح",
    },

    organizer: {
      fa: "بلو گراند",
      en: "Blue Ground",
      tr: "Blue Ground",
      ar: "Blue Ground",
    },
  },
];