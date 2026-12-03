"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  ArrowUpRight,
  Globe2,
  Menu,
  Plus,
  Search,
  X,
} from "lucide-react";
import type { FormEvent } from "react";
import { useMemo, useState } from "react";
import LanguageSwitcher from "./LanguageSwitcher";
import { locales, type Locale } from "@/lib/i18n/config";
import {
  getProductAxisLabel,
  getProductNavigation,
  type ProductLocale,
} from "@/lib/arch-world/product/navigation";

const labels: Record<
  Locale,
  {
    search: string;
    signIn: string;
    create: string;
    menu: string;
    closeMenu: string;
    primaryNavigation: string;
    brandTagline: string;
    globalPlatform: string;
    comingSoon: string;
  }
> = {
  fa: {
    search: "جستجو در ARCH.WORLD",
    signIn: "ورود",
    create: "ایجاد",
    menu: "منو",
    closeMenu: "بستن منو",
    primaryNavigation: "ناوبری اصلی",
    brandTagline: "معماری · طراحی · شهرسازی",
    globalPlatform: "ARCH.WORLD · پلتفرم جهانی معماری",
    comingSoon: "به‌زودی",
  },
  en: {
    search: "Search ARCH.WORLD",
    signIn: "Sign in",
    create: "Create",
    menu: "Menu",
    closeMenu: "Close menu",
    primaryNavigation: "Primary navigation",
    brandTagline: "Architecture · Design · Urbanism",
    globalPlatform: "ARCH.WORLD · Global Architecture Platform",
    comingSoon: "Coming soon",
  },
  tr: {
    search: "ARCH.WORLD'de ara",
    signIn: "Giriş",
    create: "Oluştur",
    menu: "Menü",
    closeMenu: "Menüyü kapat",
    primaryNavigation: "Ana navigasyon",
    brandTagline: "Mimarlık · Tasarım · Şehircilik",
    globalPlatform: "ARCH.WORLD · Küresel Mimarlık Platformu",
    comingSoon: "Yakında",
  },
  ar: {
    search: "ابحث في ARCH.WORLD",
    signIn: "دخول",
    create: "إنشاء",
    menu: "القائمة",
    closeMenu: "إغلاق القائمة",
    primaryNavigation: "التنقل الرئيسي",
    brandTagline: "العمارة · التصميم · التخطيط الحضري",
    globalPlatform: "ARCH.WORLD · منصة العمارة العالمية",
    comingSoon: "قريباً",
  },
};

const AXES = ["create", "discover", "connect"] as const;

type AxisId = (typeof AXES)[number];

export default function Header() {
  const pathname = usePathname() || "/fa";
  const router = useRouter();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [query, setQuery] = useState("");

  const locale = useMemo<Locale>(() => {
    const first = pathname.split("/").filter(Boolean)[0];

    return locales.includes(first as Locale)
      ? (first as Locale)
      : "fa";
  }, [pathname]);

  const t = labels[locale];
  const base = `/${locale}`;
  const productLocale = locale as ProductLocale;
  const navigation = getProductNavigation(productLocale);

  function isActive(href: string): boolean {
    return pathname === href || pathname.startsWith(`${href}/`);
  }

  function isAxisActive(axis: AxisId): boolean {
    return navigation[axis].some(
      (item) => item.available && isActive(item.href),
    );
  }

  function handleSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const value = query.trim();
    const destination = value
      ? `${base}/explore?q=${encodeURIComponent(value)}`
      : `${base}/explore`;

    router.push(destination);
    setMobileOpen(false);
  }

  function renderDesktopAxis(axis: AxisId) {
    const items = navigation[axis];
    const active = isAxisActive(axis);

    return (
      <details
        key={axis}
        className="aw-nav-group"
        style={{ position: "relative" }}
      >
        <summary
          className={`aw-nav-link${active ? " is-active" : ""}`}
          aria-label={getProductAxisLabel(axis, productLocale)}
        >
          {getProductAxisLabel(axis, productLocale)}
        </summary>

        <div
          className="aw-nav-dropdown"
          style={{
            position: "absolute",
            top: "calc(100% + 8px)",
            insetInlineStart: 0,
            zIndex: 50,
            minWidth: "230px",
            maxHeight: "65vh",
            overflowY: "auto",
            padding: "8px",
            border: "1px solid var(--aw-border, #d8dce2)",
            borderRadius: "12px",
            background: "var(--aw-surface, #ffffff)",
            boxShadow: "0 12px 32px rgba(0,0,0,0.14)",
          }}
        >
          {items.map((item) => {
            if (!item.available) {
              return (
                <div
                  key={item.id}
                  aria-disabled="true"
                  className="aw-nav-dropdown-item is-unavailable"
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    gap: "12px",
                    padding: "10px 12px",
                    opacity: 0.55,
                    cursor: "not-allowed",
                  }}
                >
                  <span>{item.title}</span>
                  <small>{t.comingSoon}</small>
                </div>
              );
            }

            return (
              <Link
                key={item.id}
                href={item.href}
                className={`aw-nav-dropdown-item${isActive(item.href) ? " is-active" : ""}`}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "12px",
                  padding: "10px 12px",
                  textDecoration: "none",
                }}
              >
                <span>{item.title}</span>
                <ArrowUpRight size={15} strokeWidth={1.7} />
              </Link>
            );
          })}
        </div>
      </details>
    );
  }

  return (
    <header className="aw-header">
      <div className="aw-header-inner">
        <Link
          href={base}
          className="aw-brand"
          onClick={() => setMobileOpen(false)}
        >
          <span className="aw-brand-mark">AW</span>

          <span className="aw-brand-copy">
            <strong>ARCH.WORLD</strong>
            <small>{t.brandTagline}</small>
          </span>
        </Link>

        <nav className="aw-nav" aria-label={t.primaryNavigation}>
          {AXES.map(renderDesktopAxis)}
        </nav>

        <div className="aw-header-actions">
          <form className="aw-search" onSubmit={handleSearch} method="get">
            <input
              name="q"
              type="search"
              placeholder={t.search}
              aria-label={t.search}
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
            <button type="submit" aria-label={t.search}>
              <span aria-hidden="true">⌕</span>
            </button>
          </form>

          <LanguageSwitcher />

          <Link href={`${base}/login`} className="aw-signin">
            {t.signIn}
          </Link>

          <Link href={`${base}/create`} className="aw-create">
            <Plus size={17} strokeWidth={2} />
            <span>{t.create}</span>
          </Link>
        </div>

        <button
          type="button"
          className="aw-menu-button"
          aria-label={mobileOpen ? t.closeMenu : t.menu}
          aria-expanded={mobileOpen}
          aria-controls="aw-mobile-panel"
          onClick={() => setMobileOpen((value) => !value)}
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {mobileOpen && (
        <div className="aw-mobile-panel" id="aw-mobile-panel">
          <div className="aw-mobile-search">
            <form
              className="aw-search aw-search-mobile"
              onSubmit={handleSearch}
            >
              <Search size={18} strokeWidth={1.8} />
              <input
                name="q"
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder={t.search}
                aria-label={t.search}
              />
            </form>
          </div>

          <nav className="aw-mobile-nav" aria-label={t.primaryNavigation}>
            {AXES.map((axis) => (
              <section
                key={axis}
                className="aw-mobile-axis"
                aria-label={getProductAxisLabel(axis, productLocale)}
              >
                <h3 className="aw-mobile-axis-title">
                  {getProductAxisLabel(axis, productLocale)}
                </h3>

                {navigation[axis].map((item) => {
                  if (!item.available) {
                    return (
                      <div
                        key={item.id}
                        className="aw-mobile-link is-unavailable"
                        aria-disabled="true"
                        style={{ opacity: 0.55 }}
                      >
                        <span>{item.title}</span>
                        <small>{t.comingSoon}</small>
                      </div>
                    );
                  }

                  return (
                    <Link
                      key={item.id}
                      href={item.href}
                      className={`aw-mobile-link${isActive(item.href) ? " is-active" : ""}`}
                      onClick={() => setMobileOpen(false)}
                    >
                      <span>{item.title}</span>
                      <ArrowUpRight size={17} strokeWidth={1.7} />
                    </Link>
                  );
                })}
              </section>
            ))}
          </nav>

          <div className="aw-mobile-footer">
            <LanguageSwitcher />

            <Link
              href={`${base}/login`}
              className="aw-mobile-signin"
              onClick={() => setMobileOpen(false)}
            >
              {t.signIn}
            </Link>

            <Link
              href={`${base}/create`}
              className="aw-mobile-create"
              onClick={() => setMobileOpen(false)}
            >
              <Plus size={17} />
              {t.create}
            </Link>
          </div>

          <div className="aw-mobile-brand-note">
            <Globe2 size={16} />
            <span>{t.globalPlatform}</span>
          </div>
        </div>
      )}
    </header>
  );
}