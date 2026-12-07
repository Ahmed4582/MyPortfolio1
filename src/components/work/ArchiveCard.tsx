import { ArrowUpRight, Languages } from "lucide-react";
import { domains, type Project } from "../../content/projects";
import { ui } from "../../content/ui";
import { useLocale } from "../../i18n/context";

export const ArchiveCard = ({ project, onOpen }: { project: Project; onOpen: (slug: string) => void }) => {
  const { t } = useLocale();
  return (
    <article className="group relative flex flex-col">
      <div className="overflow-hidden rounded-lg border border-line bg-surface">
        <img
          src={project.image.src}
          width={project.image.width}
          height={project.image.height}
          alt=""
          loading="lazy"
          decoding="async"
          className="aspect-[16/10] w-full object-cover object-top opacity-85 transition duration-700 ease-out group-hover:scale-[1.035] group-hover:opacity-100 motion-reduce:transform-none"
        />
      </div>
      <div className="mt-5 flex items-start justify-between gap-4">
        <div>
          <p className="eyebrow flex items-center gap-2">
            {t(domains[project.domain])}
            {project.multilingual && <Languages className="h-3 w-3 text-iris" aria-label={t(ui.work.multilingual)} />}
          </p>
          <h3 className="mt-2 text-xl font-bold tracking-[-0.03em] rtl:tracking-normal">
            <button type="button" onClick={() => onOpen(project.slug)} className="text-start after:absolute after:inset-0 after:content-['']" aria-haspopup="dialog">
              {t(project.title)}
            </button>
          </h3>
        </div>
        <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-signal rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5" aria-hidden="true" />
      </div>
      <p className="mt-2 text-sm leading-6 text-muted">{t(project.summary)}</p>
    </article>
  );
};
