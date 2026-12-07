import { m, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { ArrowUpRight, Menu, Search, X } from "lucide-react";
import { useEffect, useState, type MouseEvent } from "react";
import { Link } from "react-router";
import { navSections, profile, sections } from "../../content/site";
import { ui } from "../../content/ui";
import { useLocale } from "../../i18n/context";
import { useSectionNav } from "../../i18n/useSectionNav";
import { useScrollSpy } from "../../hooks/useScrollSpy";
import { cn } from "../../lib/cn";
import { usePalette } from "../../lib/palette";
import { isApplePlatform } from "../../lib/platform";
import { Dialog } from "../ui/Dialog";
import { Kbd } from "../ui/Kbd";
import { LanguageSwitch } from "./LanguageSwitch";

const sectionIds = sections.map((section) => section.id);

export const Navbar = () => {
  const { t, to } = useLocale();
  const { go: goToSection, onHome } = useSectionNav();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const active = useScrollSpy(onHome ? sectionIds : []);
  const palette = usePalette();
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.2 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (event: MouseEvent, id: string) => {
    setMenuOpen(false);
    if (!onHome) return; // let the router navigate to "/#id"
    event.preventDefault();
    goToSection(id);
  };

  return (
    <header className={cn("fixed inset-x-0 top-0 z-40 h-[var(--header)] border-b transition-colors duration-300", scrolled ? "border-line bg-ink/80 backdrop-blur-xl" : "border-transparent")}>
      <m.div className="absolute inset-x-0 bottom-[-1px] h-px origin-left bg-signal rtl:origin-right" style={{ scaleX: reduce ? scrollYProgress : progress }} aria-hidden="true" />
      <nav aria-label={t(ui.primaryNav)} className="container-x flex h-full items-center justify-between gap-6">
        <Link to={to("/")} onClick={(event) => go(event, "top")} className="group flex items-center gap-3" aria-label={`${t(profile.name)} — ${t(ui.home)}`}>
          <span className="grid h-8 w-8 place-items-center rounded-md bg-signal font-mono text-[0.7rem] font-bold text-ink transition-transform group-hover:rotate-[-8deg]">AN</span>
          <span className="hidden text-sm font-bold tracking-[-0.02em] rtl:tracking-normal sm:block">{t(profile.name)}</span>
        </Link>

        <ul className="hidden items-center gap-1 lg:flex">
          {navSections.map((section) => (
            <li key={section.id}>
              <Link
                to={to(`/#${section.id}`)}
                onClick={(event) => go(event, section.id)}
                aria-current={active === section.id ? "location" : undefined}
                className={cn("relative rounded-full px-3.5 py-2 text-[0.8125rem] font-semibold transition-colors xl:px-4", active === section.id ? "text-fg" : "text-muted hover:text-fg")}
              >
                <span className={cn("absolute inset-0 -z-10 rounded-full bg-fg/[0.07] transition-opacity duration-300", active === section.id ? "opacity-100" : "opacity-0")} aria-hidden="true" />
                {t(section.label)}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <button type="button" onClick={palette.open} className="flex h-10 items-center gap-2.5 rounded-full border border-line-strong px-3.5 text-sm text-muted transition-colors hover:border-fg/40 hover:text-fg" aria-label={t(ui.openPalette)}>
            <Search className="h-4 w-4" aria-hidden="true" />
            <span className="hidden xl:inline">{t(ui.search)}</span>
            <Kbd className="hidden sm:inline-flex">{isApplePlatform() ? "⌘K" : "Ctrl K"}</Kbd>
          </button>
          <LanguageSwitch className="px-3" />
          <a href={profile.resumeUrl} target="_blank" rel="noopener noreferrer" className="hidden h-10 items-center gap-1.5 rounded-full bg-fg px-4 text-sm font-semibold text-ink transition-transform hover:-translate-y-0.5 md:flex">
            {t(ui.resume)} <ArrowUpRight className="h-3.5 w-3.5 rtl:-scale-x-100" aria-hidden="true" />
          </a>
          <button type="button" onClick={() => setMenuOpen(true)} className="grid h-10 w-10 place-items-center rounded-full border border-line-strong lg:hidden" aria-label={t(ui.openMenu)} aria-haspopup="dialog">
            <Menu className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </nav>

      <Dialog open={menuOpen} onClose={() => setMenuOpen(false)} labelledBy="mobile-menu-title" layoutClassName="items-start" testId="mobile-menu">
        <div className="min-h-full w-full bg-ink">
          <div className="container-x flex h-[var(--header)] items-center justify-between">
            <p id="mobile-menu-title" className="eyebrow">{t(ui.menu)}</p>
            <button type="button" onClick={() => setMenuOpen(false)} className="grid h-10 w-10 place-items-center rounded-full border border-line-strong" aria-label={t(ui.closeMenu)} data-autofocus>
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
          <ul className="container-x mt-6">
            {navSections.map((section) => (
              <li key={section.id} className="border-b border-line">
                <Link to={to(`/#${section.id}`)} onClick={(event) => go(event, section.id)} className="flex min-h-20 items-center justify-between text-4xl font-bold tracking-[-0.04em] rtl:tracking-normal">
                  {t(section.label)}
                  <span className="font-mono text-xs font-medium text-signal">{section.index}</span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="container-x mt-10 flex flex-col gap-3">
            <LanguageSwitch className="h-12 justify-center" onNavigate={() => setMenuOpen(false)} />
            <a href={profile.resumeUrl} target="_blank" rel="noopener noreferrer" className="btn-signal">{t(ui.resume)} <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" aria-hidden="true" /></a>
            <a href={`mailto:${profile.email}`} className="btn-ghost" dir="ltr">{profile.email}</a>
          </div>
        </div>
      </Dialog>
    </header>
  );
};
