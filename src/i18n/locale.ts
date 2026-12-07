export const locales = ["en", "ar"] as const;
export type Locale = (typeof locales)[number];

/** A string in every supported language. Content is typed so a missing translation is a compile error. */
export type L = Record<Locale, string>;
export const l = (en: string, ar: string): L => ({ en, ar });

export const localeMeta: Record<Locale, { dir: "ltr" | "rtl"; label: string; short: string; intl: string }> = {
  en: { dir: "ltr", label: "English", short: "EN", intl: "en-GB" },
  ar: { dir: "rtl", label: "العربية", short: "ع", intl: "ar-EG-u-nu-latn" },
};

export const isLocale = (value: string | undefined): value is Locale => locales.includes(value as Locale);

/** "/work/x" + "ar" → "/ar/work/x". English lives at the root. */
export const localizePath = (locale: Locale, path: string) => {
  if (locale === "en") return path;
  if (path === "/" || path === "") return "/ar";
  if (path.startsWith("/#") || path.startsWith("/?")) return `/ar${path.slice(1)}`;
  return `/ar${path}`;
};

/** "/ar/work/x" → "/work/x" */
export const stripLocale = (pathname: string) => {
  if (pathname === "/ar" || pathname === "/ar/") return "/";
  return pathname.startsWith("/ar/") ? pathname.slice(3) : pathname;
};

export const localeFromPath = (pathname: string): Locale => (pathname === "/ar" || pathname.startsWith("/ar/") ? "ar" : "en");
