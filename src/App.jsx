import { lazy, Suspense, useCallback, useEffect, useState } from "react";
import PropTypes from "prop-types";
import { BrowserRouter, Routes, Route, useLocation } from "react-router";
import "./index.css";
import Home from "./Pages/Home";
import About from "./Pages/About";
import AnimatedBackground from "./components/Background";
import Navbar from "./components/Navbar";
import Portofolio from "./Pages/Portofolio";
import ContactPage from "./Pages/Contact";
import NotFoundPage from "./Pages/404";
import Footer from "./components/layout/Footer";
import Experience from "./Pages/Experience";
import Capabilities from "./Pages/Capabilities";
import CodeIntroOverlay from "./components/intro/CodeIntroOverlay";

const ProjectDetails = lazy(() => import("./components/ProjectDetail"));
const CaseStudy = lazy(() => import("./Pages/CaseStudy"));

/* Subtle gradient divider between sections */
const Divider = () => (
  <div className="site-container relative z-10">
    <div className="h-px bg-gradient-to-r from-transparent via-[var(--color-border)] to-transparent" />
  </div>
);

const LandingPage = ({ heroEntranceReady }) => (
  <>
    <Navbar />
    <AnimatedBackground />
    <main className="relative z-10">
      <Home entranceReady={heroEntranceReady} />
      <Divider />
      <Portofolio />
      <Divider />
      <About />
      <Divider />
      <Experience />
      <Divider />
      <Capabilities />
      <Divider />
      <ContactPage />
    </main>
    <Footer />
  </>
);

LandingPage.propTypes = {
  heroEntranceReady: PropTypes.bool.isRequired,
};

const ProjectPageLayout = () => (
  <>
    <ProjectDetails />
    <Footer />
  </>
);

const RouteFallback = () => (
  <div className="flex min-h-screen items-center justify-center bg-portfolio-bg text-sm text-portfolio-muted" role="status">
    Loading page…
  </div>
);

const HashScroll = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) return undefined;
    const frame = requestAnimationFrame(() => {
      document.getElementById(hash.slice(1))?.scrollIntoView({
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
      });
    });
    return () => cancelAnimationFrame(frame);
  }, [hash, pathname]);

  return null;
};

function App() {
  const [showIntro, setShowIntro] = useState(() => (
    window.location.pathname === "/"
    && !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ));
  const [heroEntranceReady, setHeroEntranceReady] = useState(() => !showIntro);
  const revealPortfolio = useCallback(() => setHeroEntranceReady(true), []);
  const finishIntro = useCallback(() => setShowIntro(false), []);

  return (
    <>
      <BrowserRouter>
        <HashScroll />
        <Suspense fallback={<RouteFallback />}>
          <Routes>
            <Route path="/"            element={<LandingPage heroEntranceReady={heroEntranceReady} />} />
            <Route path="/work/:slug"  element={<CaseStudy />} />
            <Route path="/project/:id" element={<ProjectPageLayout />} />
            <Route path="*"            element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </BrowserRouter>
      {showIntro && <CodeIntroOverlay onRevealStart={revealPortfolio} onComplete={finishIntro} />}
    </>
  );
}

export default App;
