import { ArrowUp } from "lucide-react";
import { Link } from "react-router";
import { profile, socialLinks } from "../../content/site";
import { scrollToId } from "../../lib/scroll";

export const Footer = () => (
  <footer className="relative border-t border-line">
    <div className="container-x py-14">
      <p aria-hidden="true" className="display select-none text-[clamp(4rem,17vw,15rem)] uppercase leading-[0.8] text-fg/[0.06]">Ahmed Naser</p>
      <div className="mt-12 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <div className="space-y-2">
          <p className="text-sm font-semibold">{profile.name} — {profile.role}</p>
          <p className="font-mono text-xs text-muted">React · TypeScript · Vite · Canvas 2D — measured on every build.</p>
        </div>
        <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
          {socialLinks.map((link) => (
            <li key={link.label}>
              <a href={link.href} target={link.href.startsWith("http") ? "_blank" : undefined} rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined} className="link-underline text-muted transition-colors hover:text-fg">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
      <div className="mt-10 flex items-center justify-between border-t border-line pt-6 font-mono text-xs text-muted">
        <p>© {new Date().getFullYear()} {profile.name}</p>
        <Link to="/" onClick={(event) => { if (window.location.pathname === "/") { event.preventDefault(); scrollToId("top"); } }} className="group inline-flex min-h-11 items-center gap-2 hover:text-fg">
          Back to top <ArrowUp className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5" aria-hidden="true" />
        </Link>
      </div>
    </div>
  </footer>
);
