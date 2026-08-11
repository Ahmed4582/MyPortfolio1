import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, FileText, Menu, X } from "lucide-react";
import { LazyMotion, domAnimation, m, useReducedMotion, useScroll, useSpring } from "framer-motion";
import useFocusTrap from "../hooks/useFocusTrap";
import useScrollSpy from "../hooks/useScrollSpy";

const RESUME_URL = "https://drive.google.com/file/d/10RVNng_lPuV5UnaWvZ-hMb5BPCkWQrd3/view?usp=sharing";

const navItems = [
  { href: "#Home", label: "Home" },
  { href: "#Portofolio", label: "Work" },
  { href: "#About", label: "About" },
  { href: "#Experience", label: "Experience" },
  { href: "#Contact", label: "Contact" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();
  const activeSection = useScrollSpy();
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 130, damping: 30, mass: 0.18 });
  useFocusTrap(menuRef, isOpen);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!isOpen) return undefined;
    const previousOverflow = document.body.style.overflow;
    const onKeyDown = (event) => event.key === "Escape" && setIsOpen(false);
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen]);

  useEffect(() => {
    const media = window.matchMedia("(min-width: 768px)");
    const closeOnDesktop = (event) => event.matches && setIsOpen(false);
    media.addEventListener("change", closeOnDesktop);
    return () => media.removeEventListener("change", closeOnDesktop);
  }, []);

  const scrollToSection = (event, href) => {
    event.preventDefault();
    document.querySelector(href)?.scrollIntoView({ behavior: shouldReduceMotion ? "auto" : "smooth" });
    setIsOpen(false);
  };

  return (
    <LazyMotion features={domAnimation}>
      <m.header
        initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: shouldReduceMotion ? 0.01 : 0.45, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${scrolled || isOpen ? "border-portfolio-border bg-[#0d1117]/88 backdrop-blur-md" : "border-transparent bg-transparent"}`}
      >
        <m.div
          className="absolute inset-x-0 top-0 h-px origin-left bg-portfolio-primary/75"
          style={{ scaleX: shouldReduceMotion ? scrollYProgress : smoothProgress }}
          aria-hidden="true"
        />
        <nav className="site-container" aria-label="Primary navigation">
          <div className="flex h-20 items-center justify-between gap-6">
            <a href="#Home" onClick={(event) => scrollToSection(event, "#Home")} className="group inline-flex items-center gap-3 rounded-sm" aria-label="Ahmed Naser — Home">
              <span className="flex h-9 w-9 items-center justify-center border border-portfolio-border bg-portfolio-surface font-mono text-xs font-semibold text-portfolio-primary transition-colors group-hover:border-portfolio-primary/40">AN</span>
              <span className="hidden text-sm font-bold tracking-[-0.02em] text-portfolio-text sm:block">Ahmed Naser</span>
            </a>

            <div className="hidden items-center gap-1 md:flex">
              {navItems.map((item) => {
                const active = activeSection === item.href.slice(1);
                return (
                  <a key={item.href} href={item.href} onClick={(event) => scrollToSection(event, item.href)} aria-current={active ? "location" : undefined} className={`group relative px-3 py-2 text-xs font-semibold uppercase tracking-[0.09em] transition-colors lg:px-4 ${active ? "text-portfolio-text" : "text-portfolio-muted hover:text-portfolio-text"}`}>
                    {item.label}
                    <span className={`absolute inset-x-3 -bottom-[1.58rem] h-px origin-left bg-portfolio-primary transition-transform duration-200 lg:inset-x-4 ${active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"}`} aria-hidden="true" />
                  </a>
                );
              })}
              <a href={RESUME_URL} target="_blank" rel="noopener noreferrer" className="group ml-3 inline-flex h-10 items-center gap-2 rounded-md border border-portfolio-primary/35 bg-portfolio-primary/10 px-4 text-xs font-bold uppercase tracking-[0.08em] text-portfolio-primary transition duration-200 hover:-translate-y-0.5 hover:border-portfolio-primary/60 hover:bg-portfolio-primary/15">
                Resume <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
              </a>
            </div>

            <button type="button" onClick={() => setIsOpen((open) => !open)} aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"} aria-expanded={isOpen} aria-controls="mobile-navigation" className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-portfolio-border bg-portfolio-surface text-portfolio-text transition-colors hover:border-portfolio-primary/35 md:hidden">
              {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>

          <div id="mobile-navigation" ref={menuRef} className={`grid transition-[grid-template-rows,opacity] duration-300 md:hidden ${isOpen ? "grid-rows-[1fr] opacity-100" : "pointer-events-none grid-rows-[0fr] opacity-0"}`} aria-hidden={!isOpen}>
            <div className="overflow-hidden">
              <div className="border-t border-portfolio-border pb-6 pt-3">
                {navItems.map((item, index) => {
                  const active = activeSection === item.href.slice(1);
                  return (
                    <a key={item.href} href={item.href} tabIndex={isOpen ? 0 : -1} onClick={(event) => scrollToSection(event, item.href)} aria-current={active ? "location" : undefined} className={`group flex min-h-12 items-center justify-between border-b border-portfolio-border px-1 text-sm font-semibold transition-colors ${active ? "text-portfolio-primary" : "text-portfolio-muted hover:text-portfolio-text"}`} style={{ transitionDelay: isOpen && !shouldReduceMotion ? `${index * 35}ms` : "0ms" }}>
                      <span><span className="mr-3 font-mono text-[0.65rem] text-portfolio-primary/70">0{index + 1}</span>{item.label}</span>
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                    </a>
                  );
                })}
                <a href={RESUME_URL} target="_blank" rel="noopener noreferrer" tabIndex={isOpen ? 0 : -1} className="mt-5 flex min-h-12 items-center justify-center gap-2 rounded-md bg-portfolio-primary px-5 text-sm font-bold text-[#0d1117]">
                  <FileText className="h-4 w-4" aria-hidden="true" /> Download Resume
                </a>
              </div>
            </div>
          </div>
        </nav>
      </m.header>
    </LazyMotion>
  );
};

export default Navbar;
