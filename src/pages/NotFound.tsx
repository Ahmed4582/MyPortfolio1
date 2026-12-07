import { ArrowLeft } from "lucide-react";
import { Link } from "react-router";
import { ui } from "../content/ui";
import { usePageMeta } from "../hooks/usePageMeta";
import { useLocale } from "../i18n/context";

const NotFound = () => {
  const { t, to } = useLocale();
  usePageMeta({ title: t(ui.notFound.title), description: t(ui.notFound.description), path: to("/404") });
  return (
    <main id="main" className="container-x flex min-h-[80svh] flex-col justify-center pt-[var(--header)]">
      <p className="eyebrow text-signal">{t(ui.notFound.label)}</p>
      <h1 className="display mt-6 text-[clamp(4rem,16vw,12rem)] uppercase">
        {t(ui.notFound.h1[0]!)} <span className="accent-serif normal-case text-muted">{t(ui.notFound.h1[1]!)}</span>
      </h1>
      <p className="mt-6 max-w-md text-muted">{t(ui.notFound.body)}</p>
      <div className="mt-10 flex flex-wrap gap-3">
        <Link to={to("/")} className="btn-signal"><ArrowLeft className="h-4 w-4 rtl:-scale-x-100" aria-hidden="true" /> {t(ui.notFound.home)}</Link>
        <Link to={to("/#work")} className="btn-ghost">{t(ui.work.label)}</Link>
      </div>
    </main>
  );
};

export default NotFound;
