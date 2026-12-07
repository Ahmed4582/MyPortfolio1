import { domAnimation, LazyMotion, MotionConfig } from "framer-motion";
import { lazy, Suspense, useEffect, useLayoutEffect, useRef } from "react";
import { BrowserRouter, Navigate, Outlet, Route, Routes, useLocation } from "react-router";
import { PaletteProvider } from "./components/command/PaletteProvider";
import { Footer } from "./components/layout/Footer";
import { Navbar } from "./components/layout/Navbar";
import { legacyAnchors } from "./content/site";
import { ui } from "./content/ui";
import { LocaleContext } from "./i18n/context";
import { localeMeta, localizePath, type Locale } from "./i18n/locale";
import { scrollToId } from "./lib/scroll";
import Home from "./pages/Home";

const CaseStudy = lazy(() => import("./pages/CaseStudy"));
const NotFound = lazy(() => import("./pages/NotFound"));

/**
 * Scrolls to #hash targets (including anchors from older versions of the site)
 * and resets scroll when the page — not just the query string — changes.
 */
const ScrollManager = () => {
  const { pathname, hash } = useLocation();
  const previousPath = useRef(pathname);

  useEffect(() => {
    if (previousPath.current !== pathname && !hash) window.scrollTo(0, 0);
    previousPath.current = pathname;
  }, [pathname, hash]);

  useEffect(() => {
    if (!hash) return undefined;
    const raw = decodeURIComponent(hash.slice(1));
    const id = legacyAnchors[raw] ?? raw;
    // Wait a frame so the target route has rendered.
    const frame = requestAnimationFrame(() => {
      if (scrollToId(id) && id !== raw) history.replaceState(null, "", `${window.location.pathname}${window.location.search}#${id}`);
    });
    return () => cancelAnimationFrame(frame);
  }, [pathname, hash]);

  return null;
};

/** Everything below a locale prefix: document language and direction, chrome, and the page. */
const LocaleLayout = ({ locale }: { locale: Locale }) => {
  useLayoutEffect(() => {
    const root = document.documentElement;
    root.lang = locale;
    root.dir = localeMeta[locale].dir;
  }, [locale]);

  return (
    <LocaleContext.Provider value={locale}>
      <PaletteProvider>
        <a href="#main" className="sr-only z-[100] rounded-md bg-signal px-4 py-2 font-semibold text-ink focus:not-sr-only focus:fixed focus:start-4 focus:top-4">
          {ui.skip[locale]}
        </a>
        <ScrollManager />
        <Navbar />
        <Suspense fallback={<div className="min-h-screen" aria-busy="true" />}>
          <Outlet />
        </Suspense>
        <Footer />
        <div className="grain" aria-hidden="true" />
      </PaletteProvider>
    </LocaleContext.Provider>
  );
};

const localeRoutes = (locale: Locale) => (
  <>
    <Route index element={<Home />} />
    <Route path="work/:slug" element={<CaseStudy />} />
    <Route path="project/:id" element={<Navigate to={localizePath(locale, "/#work")} replace />} />
    <Route path="*" element={<NotFound />} />
  </>
);

const App = () => (
  <BrowserRouter>
    {/* strict: any component that imports the full `motion` bundle fails loudly in development. */}
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <Routes>
          <Route path="/" element={<LocaleLayout locale="en" />}>{localeRoutes("en")}</Route>
          <Route path="/ar" element={<LocaleLayout locale="ar" />}>{localeRoutes("ar")}</Route>
        </Routes>
      </MotionConfig>
    </LazyMotion>
  </BrowserRouter>
);

export default App;
