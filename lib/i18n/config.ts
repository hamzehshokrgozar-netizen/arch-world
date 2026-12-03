export const locales = ["fa", "en", "tr", "ar"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "fa";

export const localeNames: Record<Locale, string> = {
  fa: "فارسی",
  en: "English",
  tr: "Türkçe",
  ar: "العربية",
};

export const localeDirections: Record<Locale, "rtl" | "ltr"> = {
  fa: "rtl",
  en: "ltr",
  tr: "ltr",
  ar: "rtl",
};

export function isValidLocale(value: string): value is Locale {
  return locales.includes(value as Locale);
}