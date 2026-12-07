import { m } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router";
import type { Project } from "../../content/projects";
import { ui } from "../../content/ui";
import { useLocale } from "../../i18n/context";
import { useReveal } from "../../lib/motion";

export const FeaturedProject = ({ project, index }: { project: Project; index: number }) => {
  const { t, to } = useLocale();
  const reveal = useReveal({ amount: 0.15 });
  const href = to(`/work/${project.caseStudy}`);
  const flipped = index % 2 === 1;
  const title = t(project.title);

  return (
    <m.article {...reveal} className="group grid gap-8 border-t border-line py-14 sm:py-20 lg:grid-cols-12 lg:gap-12" aria-labelledby={`featured-${project.slug}`}>
      <div className={`flex flex-col lg:col-span-5 ${flipped ? "lg:order-2" : ""}`}>
        <div className="eyebrow flex items-center justify-between gap-4">
          <span className="text-signal">{String(index + 1).padStart(2, "0")}</span>
          <span>{t(project.category)}</span>
        </div>
        <h3 id={`featured-${project.slug}`} className="display mt-8 text-[clamp(2.4rem,4.6vw,4.4rem)]">
          {title}
        </h3>
        <p className="mt-6 max-w-md text-base leading-8 text-muted">{t(project.summary)}</p>
        <ul className="mt-7 flex flex-wrap gap-2" aria-label={t(ui.work.stack)}>
          {project.stack.map((tech) => <li key={tech} className="chip" dir="ltr">{tech}</li>)}
        </ul>
        <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-3 pt-10">
          <Link to={href} className="btn-signal group/cta" aria-label={`${t(ui.work.readCaseStudy)} ${title}`}>
            {t(ui.work.caseStudy)}
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover/cta:-translate-y-0.5 group-hover/cta:translate-x-0.5 rtl:-scale-x-100 rtl:group-hover/cta:-translate-x-0.5" aria-hidden="true" />
          </Link>
          {project.liveUrl && (
            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center gap-1.5 text-sm font-semibold text-muted transition-colors hover:text-fg" aria-label={`${t(ui.work.visitLive)} ${title}`}>
              <span className="link-underline">{t(ui.work.live)}</span>
              <ArrowUpRight className="h-3.5 w-3.5 rtl:-scale-x-100" aria-hidden="true" />
            </a>
          )}
        </div>
      </div>

      <Link to={href} tabIndex={-1} aria-hidden="true" className={`relative block lg:col-span-7 ${flipped ? "lg:order-1" : ""}`}>
        <div className="absolute -inset-6 -z-10 rounded-[2rem] bg-[radial-gradient(closest-side,rgb(var(--signal-rgb)/0.10),transparent)] opacity-0 blur-2xl transition-opacity duration-700 group-hover:opacity-100" />
        <div className="overflow-hidden rounded-xl border border-line bg-surface p-1.5 shadow-[0_40px_120px_-40px_rgba(0,0,0,0.8)]">
          <div className="flex h-7 items-center gap-1.5 px-2.5" dir="ltr">
            <span className="h-2 w-2 rounded-full bg-fg/15" />
            <span className="h-2 w-2 rounded-full bg-fg/15" />
            <span className="h-2 w-2 rounded-full bg-fg/15" />
            <span className="ml-3 truncate font-mono text-[0.625rem] text-muted/70">{project.liveUrl?.replace(/^https?:\/\//, "").replace(/\/$/, "")}</span>
          </div>
          <div className="overflow-hidden rounded-lg">
            <img
              src={project.image.src}
              width={project.image.width}
              height={project.image.height}
              alt=""
              loading={index === 0 ? "eager" : "lazy"}
              decoding="async"
              className="aspect-[16/9] w-full object-cover object-top transition-transform duration-[1.2s] ease-out group-hover:scale-[1.03] motion-reduce:transform-none"
            />
          </div>
        </div>
      </Link>
    </m.article>
  );
};
