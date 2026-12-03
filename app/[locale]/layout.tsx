import Header from "@/components/Header";
import Footer from "@/components/Footer";
import {
  defaultLocale,
  isValidLocale,
  locales,
  localeDirections,
} from "@/lib/i18n/config";

export function generateStaticParams() {
  return locales.map((locale) => ({
    locale,
  }));
}

export default async function LocaleLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale: rawLocale } = await params;

  const locale = isValidLocale(rawLocale)
    ? rawLocale
    : defaultLocale;

  const direction = localeDirections[locale];

  return (
    <div lang={locale} dir={direction}>
      <Header />

      {children}

      <Footer />
    </div>
  );
}
