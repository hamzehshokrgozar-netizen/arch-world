"use client";

import { usePathname, useRouter } from "next/navigation";
import { Check, ChevronDown, Languages } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import {
  localeDirections,
  localeNames,
  locales,
  type Locale,
} from "@/lib/i18n/config";

export default function LanguageSwitcher() {
  const pathname = usePathname() || "/fa";
  const router = useRouter();

  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const currentSegment = pathname.split("/").filter(Boolean)[0];

  const currentLocale: Locale = locales.includes(currentSegment as Locale)
    ? (currentSegment as Locale)
    : "fa";

  useEffect(() => {
    function handleClick(event: MouseEvent) {
      if (!ref.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClick);

    return () => {
      document.removeEventListener("mousedown", handleClick);
    };
  }, []);

  function changeLocale(nextLocale: Locale) {
    const parts = pathname.split("/");

    if (parts.length > 1 && locales.includes(parts[1] as Locale)) {
      parts[1] = nextLocale;
    } else {
      parts.splice(1, 0, nextLocale);
    }

    const nextPath = parts.join("/") || `/${nextLocale}`;

    setOpen(false);
    router.push(nextPath);
  }

  return (
    <div className="aw-language" ref={ref}>
      <button
        type="button"
        className="aw-language-trigger"
        aria-expanded={open}
        aria-haspopup="menu"
        onClick={() => setOpen((value) => !value)}
      >
        <Languages size={17} strokeWidth={1.8} />
        <span className="aw-language-current">
          {currentLocale.toUpperCase()}
        </span>
        <ChevronDown
          size={14}
          className={open ? "aw-language-chevron is-open" : "aw-language-chevron"}
        />
      </button>

      {open && (
        <div className="aw-language-menu" role="menu">
          {locales.map((locale) => {
            const active = locale === currentLocale;

            return (
              <button
                key={locale}
                type="button"
                role="menuitem"
                className={`aw-language-option${
                  active ? " is-active" : ""
                }`}
                dir={localeDirections[locale]}
                onClick={() => changeLocale(locale)}
              >
                <span className="aw-language-name">
                  {localeNames[locale]}
                </span>

                <span className="aw-language-code">
                  {locale.toUpperCase()}
                </span>

                {active && <Check size={15} strokeWidth={2} />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}