import { createContext, useContext, useMemo } from "react";
import { localeMeta, localizePath, type L, type Locale } from "./locale";

export const LocaleContext = createContext<Locale>("en");

/** Locale helpers; the returned functions are stable per locale so they are safe in hook deps. */
export const useLocale = () => {
  const locale = useContext(LocaleContext);
  return useMemo(
    () => ({
      locale,
      dir: localeMeta[locale].dir,
      rtl: localeMeta[locale].dir === "rtl",
      intl: localeMeta[locale].intl,
      t: (value: L) => value[locale],
      to: (path: string) => localizePath(locale, path),
    }),
    [locale],
  );
};
