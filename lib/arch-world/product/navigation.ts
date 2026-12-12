import {
  PRODUCT_AXES,
  getProductAxis,
} from "./page-catalog";

export type ProductLocale = "fa" | "en" | "tr" | "ar";

export type ProductNavigationItem = {
  id: string;
  axis: "create" | "discover" | "connect";
  title: string;
  href: string;
  available: boolean;
  pageId: string;
};

const LOCALES: readonly ProductLocale[] = ["fa", "en", "tr", "ar"];

/**
 * Only routes that are confirmed to exist in the current application.
 * Catalog entries without a real route remain discoverable but inactive.
 */
const ROUTE_BY_PAGE_ID: Readonly<Record<string, string>> = {
  project: "/create/project",
  opportunity: "/create/opportunity",
  projects: "/projects",
  competitions: "/competitions",
  opportunities: "/opportunities",
  people: "/people",
  organizations: "/organizers",
  events: "/challenges",
  "land-intelligence": "/land-intelligence",
};

const AXIS_LABELS: Record<ProductLocale, Record<string, string>> = {
  fa: {
    create: "خلق و آفرینش",
    discover: "کشف و جست‌وجو",
    connect: "ارتباط و همکاری",
  },
  en: {
    create: "Create",
    discover: "Discover",
    connect: "Connect",
  },
  tr: {
    create: "Oluştur",
    discover: "Keşfet",
    connect: "Bağlan",
  },
  ar: {
    create: "إنشاء",
    discover: "اكتشف",
    connect: "تواصل",
  },
};

const PAGE_LABELS: Record<ProductLocale, Record<string, string>> = {
  fa: {
    project: "ایجاد پروژه",
    opportunity: "ایجاد فرصت",
    challenge: "ایجاد چالش",
    idea: "ثبت ایده",
    land: "ثبت زمین",
    profile: "ساخت پروفایل",
    projects: "پروژه‌ها",
    competitions: "مسابقات",
    opportunities: "فرصت‌ها",
    people: "افراد",
    organizations: "سازمان‌ها",
    events: "رویدادها و چالش‌ها",
    "land-intelligence": "هوش زمین",
  },
  en: {
    project: "Create project",
    opportunity: "Create opportunity",
    challenge: "Create challenge",
    idea: "Submit idea",
    land: "Register land",
    profile: "Create profile",
    projects: "Projects",
    competitions: "Competitions",
    opportunities: "Opportunities",
    people: "People",
    organizations: "Organizations",
    events: "Events and challenges",
    "land-intelligence": "Land Intelligence",
  },
  tr: {
    project: "Proje oluştur",
    opportunity: "Fırsat oluştur",
    challenge: "Meydan okuma oluştur",
    idea: "Fikir gönder",
    land: "Arazi kaydet",
    profile: "Profil oluştur",
    projects: "Projeler",
    competitions: "Yarışmalar",
    opportunities: "Fırsatlar",
    people: "Kişiler",
    organizations: "Kuruluşlar",
    events: "Etkinlikler ve yarışmalar",
    "land-intelligence": "Arazi Zekâsı",
  },
  ar: {
    project: "إنشاء مشروع",
    opportunity: "إنشاء فرصة",
    challenge: "إنشاء تحدٍ",
    idea: "إرسال فكرة",
    land: "تسجيل أرض",
    profile: "إنشاء ملف شخصي",
    projects: "المشاريع",
    competitions: "المسابقات",
    opportunities: "الفرص",
    people: "الأشخاص",
    organizations: "المؤسسات",
    events: "الفعاليات والتحديات",
    "land-intelligence": "ذكاء الأراضي",
  },
};

export function isProductLocale(value: string): value is ProductLocale {
  return LOCALES.includes(value as ProductLocale);
}

export function getProductAxisLabel(
  axisId: string,
  locale: ProductLocale,
): string {
  return AXIS_LABELS[locale][axisId] ?? axisId;
}

export function getProductNavigation(
  locale: ProductLocale,
): Record<"create" | "discover" | "connect", ProductNavigationItem[]> {
  const result: Record<
    "create" | "discover" | "connect",
    ProductNavigationItem[]
  > = {
    create: [],
    discover: [],
    connect: [],
  };

  for (const axis of PRODUCT_AXES) {
    const axisId = axis.id as "create" | "discover" | "connect";
    const definition = getProductAxis(axisId);

    if (!definition) continue;

    for (const page of definition.pages) {
      const route = ROUTE_BY_PAGE_ID[page.id];
      const available = Boolean(route);
      const title =
        PAGE_LABELS[locale][page.id] ??
        page.title;

      result[axisId].push({
        id: `${axisId}.${page.id}`,
        axis: axisId,
        title,
        href: available ? `/${locale}${route}` : "",
        available,
        pageId: page.id,
      });
    }
  }

  return result;
}

export function getAvailableProductNavigation(
  locale: ProductLocale,
): Record<"create" | "discover" | "connect", ProductNavigationItem[]> {
  const navigation = getProductNavigation(locale);

  return {
    create: navigation.create.filter((item) => item.available),
    discover: navigation.discover.filter((item) => item.available),
    connect: navigation.connect.filter((item) => item.available),
  };
}

export function getProductNavigationDirection(
  locale: ProductLocale,
): "rtl" | "ltr" {
  return locale === "fa" || locale === "ar" ? "rtl" : "ltr";
}

export function getProductNavigationAxisIds(): readonly string[] {
  return PRODUCT_AXES.map((axis) => axis.id);
}
