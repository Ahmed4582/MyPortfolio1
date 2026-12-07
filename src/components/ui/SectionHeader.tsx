import { m } from "framer-motion";
import type { ReactNode } from "react";
import type { L } from "../../i18n/locale";
import { useLocale } from "../../i18n/context";
import { useReveal } from "../../lib/motion";

interface SectionHeaderProps {
  index: string;
  label: string;
  title: ReactNode;
  lede?: ReactNode;
  id: string;
}

/** Renders `[before, accent, after]` copy with the serif accent in the middle — in either language. */
export const AccentTitle = ({ parts, accentClassName = "text-muted" }: { parts: L[]; accentClassName?: string }) => {
  const { t } = useLocale();
  const [before, accent, after] = parts;
  return (
    <>
      {before && t(before)} {accent && <span className={`accent-serif ${accentClassName}`}>{t(accent)}</span>}
      {after && <> {t(after)}</>}
    </>
  );
};

export const SectionHeader = ({ index, label, title, lede, id }: SectionHeaderProps) => {
  const reveal = useReveal();
  return (
    <m.header {...reveal} className="grid gap-6 pb-14 md:grid-cols-[minmax(0,0.32fr)_minmax(0,1fr)] md:gap-12 md:pb-20">
      <p className="eyebrow flex items-center gap-3 pt-3">
        <span className="text-signal">{index}</span>
        <span className="h-px w-8 bg-line-strong" aria-hidden="true" />
        {label}
      </p>
      <div>
        <h2 id={`${id}-title`} className="display max-w-4xl text-[clamp(2.6rem,6vw,5.6rem)]">
          {title}
        </h2>
        {lede && <p className="mt-7 max-w-2xl text-base leading-8 text-muted sm:text-lg">{lede}</p>}
      </div>
    </m.header>
  );
};
