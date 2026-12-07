import { ArrowUp, Github } from "lucide-react";
import { Link } from "react-router";
import { profile, REPO_URL, socialLinks } from "../../content/site";
import { ui } from "../../content/ui";
import { useLocale } from "../../i18n/context";
import { useSectionNav } from "../../i18n/useSectionNav";

export const Footer = () => {
  const { t, to } = useLocale();
  const { go, onHome } = useSectionNav();
  return (
    <footer className="relative border-t border-line">
      <div className="container-x py-14">
        <p aria-hidden="true" className="display select-none text-[clamp(4rem,17vw,15rem)] uppercase leading-[0.8] text-fg/[0.06] rtl:leading-[1.1]">{t(profile.name)}</p>
        <div className="mt-12 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div className="space-y-2">
            <p className="text-sm font-semibold">{t(profile.name)} — {t(profile.role)}</p>
            <p className="font-mono text-xs text-muted">{t(ui.footer.built)}</p>
          </div>
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
            {socialLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} target={link.href.startsWith("http") ? "_blank" : undefined} rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined} className="link-underline text-muted transition-colors hover:text-fg">
                  {t(link.label)}
                </a>
              </li>
            ))}
            <li>
              <a href={REPO_URL} target="_blank" rel="noopener noreferrer" className="link-underline inline-flex items-center gap-1.5 text-muted transition-colors hover:text-fg">
                <Github className="h-3.5 w-3.5" aria-hidden="true" /> {t(ui.footer.source)}
              </a>
            </li>
          </ul>
        </div>
        <div className="mt-10 flex items-center justify-between border-t border-line pt-6 font-mono text-xs text-muted">
          <p>© {new Date().getFullYear()} {t(profile.name)}</p>
          <Link to={to("/")} onClick={(event) => { if (onHome) { event.preventDefault(); go("top"); } }} className="group inline-flex min-h-11 items-center gap-2 hover:text-fg">
            {t(ui.footer.top)} <ArrowUp className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </footer>
  );
};
