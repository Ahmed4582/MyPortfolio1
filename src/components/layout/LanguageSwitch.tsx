import { Languages } from "lucide-react";
import { Link } from "react-router";
import { ui } from "../../content/ui";
import { useLocale } from "../../i18n/context";
import { localeMeta } from "../../i18n/locale";
import { useAlternateHref } from "../../i18n/useAlternateHref";
import { cn } from "../../lib/cn";

export const LanguageSwitch = ({ className, onNavigate }: { className?: string; onNavigate?: () => void }) => {
  const { t } = useLocale();
  const { other, href } = useAlternateHref();
  return (
    <Link
      to={href}
      onClick={onNavigate}
      hrefLang={other}
      lang={other}
      aria-label={t(ui.switchLanguage)}
      data-testid="lang-switch"
      className={cn("flex h-10 items-center gap-2 rounded-full border border-line-strong px-3.5 text-sm font-semibold text-muted transition-colors hover:border-fg/40 hover:text-fg", className)}
    >
      <Languages className="h-4 w-4" aria-hidden="true" />
      <span className="hidden sm:inline">{localeMeta[other].label}</span>
      <span className="sm:hidden">{localeMeta[other].short}</span>
    </Link>
  );
};
