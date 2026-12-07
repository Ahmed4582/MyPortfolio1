import { useCallback } from "react";
import { useLocation, useNavigate } from "react-router";
import { scrollToId } from "../lib/scroll";
import { useLocale } from "./context";
import { stripLocale } from "./locale";

/** Scroll to a home-page section in place, or navigate to it from any other page — in the current locale. */
export const useSectionNav = () => {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const { to } = useLocale();
  const onHome = stripLocale(pathname) === "/";

  const go = useCallback(
    (id: string) => {
      const home = to("/");
      if (!onHome) {
        navigate(id === "top" ? home : `${home}#${id}`);
        return;
      }
      scrollToId(id);
      history.replaceState(null, "", id === "top" ? home : `${home}#${id}`);
    },
    [navigate, onHome, to],
  );

  return { go, onHome };
};
