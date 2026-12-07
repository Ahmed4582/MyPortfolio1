import { useLocation } from "react-router";
import { useLocale } from "./context";
import { localizePath, stripLocale, type Locale } from "./locale";

/** Links to the same page, query and hash in the other language. */
export const useAlternateHref = () => {
  const { pathname, search, hash } = useLocation();
  const { locale } = useLocale();
  const other: Locale = locale === "en" ? "ar" : "en";
  return { other, href: `${localizePath(other, stripLocale(pathname))}${search}${hash}` };
};
