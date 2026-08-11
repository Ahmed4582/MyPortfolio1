import { ArrowUp, ArrowUpRight } from "lucide-react";

const navLinks = [
  { href: "#Portofolio", label: "Work" },
  { href: "#About", label: "About" },
  { href: "#Experience", label: "Experience" },
  { href: "#Contact", label: "Contact" },
];

const socialLinks = [
  { href: "https://github.com/Ahmed4582", label: "GitHub", external: true },
  { href: "https://www.linkedin.com/in/ahmed-naser-95562140b", label: "LinkedIn", external: true },
  { href: "mailto:an2900234@gmail.com", label: "Email", external: false },
];

const handleSectionLink = (event, href) => {
  if (window.location.pathname !== "/") return;
  event.preventDefault();
  document.querySelector(href)?.scrollIntoView({
    behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
  });
};

const Footer = () => (
  <footer className="relative z-10 border-t border-portfolio-border bg-portfolio-surface/55 text-portfolio-text">
    <div className="site-container py-10 sm:py-12">
      <div className="flex flex-col gap-9 md:flex-row md:items-start md:justify-between">
        <div>
          <a href="/#Home" onClick={(event) => handleSectionLink(event, "#Home")} className="inline-flex items-center gap-3" aria-label="Ahmed Naser — Home">
            <span className="flex h-9 w-9 items-center justify-center border border-portfolio-border bg-portfolio-bg font-mono text-xs font-semibold text-portfolio-primary">AN</span>
            <span><span className="block text-sm font-bold">Ahmed Naser</span><span className="mt-0.5 block text-xs text-portfolio-muted">Frontend Developer</span></span>
          </a>
        </div>

        <div className="flex flex-col gap-7 sm:flex-row sm:gap-12 lg:gap-16">
          <nav aria-label="Footer navigation">
            <p className="font-mono text-[0.62rem] uppercase tracking-[0.16em] text-portfolio-muted">Navigate</p>
            <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
              {navLinks.map(({ href, label }) => <li key={href}><a href={`/${href}`} onClick={(event) => handleSectionLink(event, href)} className="text-sm text-portfolio-muted transition-colors hover:text-portfolio-primary">{label}</a></li>)}
            </ul>
          </nav>
          <div>
            <p className="font-mono text-[0.62rem] uppercase tracking-[0.16em] text-portfolio-muted">Connect</p>
            <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
              {socialLinks.map(({ href, label, external }) => <li key={label}><a href={href} target={external ? "_blank" : undefined} rel={external ? "noopener noreferrer" : undefined} className="group inline-flex items-center gap-1.5 text-sm text-portfolio-muted transition-colors hover:text-portfolio-primary">{label}{external && <ArrowUpRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />}</a></li>)}
            </ul>
          </div>
        </div>
      </div>

      <div className="mt-10 flex flex-col gap-4 border-t border-portfolio-border pt-5 text-xs text-portfolio-muted sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} Ahmed Naser</p>
        <a href="/#Home" onClick={(event) => handleSectionLink(event, "#Home")} className="group inline-flex min-h-11 items-center gap-2 self-start font-semibold transition-colors hover:text-portfolio-primary sm:self-auto">Back to top <ArrowUp className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-1" aria-hidden="true" /></a>
      </div>
    </div>
  </footer>
);

export default Footer;
