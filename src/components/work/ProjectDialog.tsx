import { ArrowLeft, ArrowRight, ArrowUpRight, Github, X } from "lucide-react";
import { Link } from "react-router";
import { projectDetails } from "../../content/projectDetails";
import { domains, type Project } from "../../content/projects";
import { ui } from "../../content/ui";
import { useLocale } from "../../i18n/context";
import { Dialog } from "../ui/Dialog";
import { Kbd } from "../ui/Kbd";

interface ProjectDialogProps {
  project: Project | undefined;
  position: number;
  total: number;
  onClose: () => void;
  onStep: (direction: 1 | -1) => void;
}

export const ProjectDialog = ({ project, position, total, onClose, onStep }: ProjectDialogProps) => {
  const { t, to, rtl } = useLocale();
  const details = (project && projectDetails[project.slug]) ?? { description: { en: "", ar: "" }, features: [] };
  // "Next" follows reading direction: → in English, ← in Arabic.
  const forward = rtl ? "ArrowLeft" : "ArrowRight";
  const backward = rtl ? "ArrowRight" : "ArrowLeft";
  return (
    <Dialog open={Boolean(project)} onClose={onClose} labelledBy="project-dialog-title" layoutClassName="items-end justify-center sm:items-center sm:p-6" testId="project-dialog">
      {project && (
        <div
          className="relative flex max-h-[92svh] w-full max-w-5xl flex-col overflow-hidden rounded-t-2xl border border-line-strong bg-surface sm:rounded-2xl"
          onKeyDown={(event) => {
            if (event.key === forward) onStep(1);
            if (event.key === backward) onStep(-1);
          }}
        >
          <header className="flex items-center justify-between gap-4 border-b border-line px-5 py-3">
            <p className="eyebrow">
              <span className="text-signal">{String(position + 1).padStart(2, "0")}</span> / {String(total).padStart(2, "0")} · {t(domains[project.domain])}
            </p>
            <div className="flex items-center gap-1">
              <span className="me-2 hidden items-center gap-1 sm:flex" aria-hidden="true">
                <Kbd>←</Kbd>
                <Kbd>→</Kbd>
              </span>
              <button
                type="button"
                onClick={() => onStep(-1)}
                className="grid h-10 w-10 place-items-center rounded-full text-muted transition-colors hover:bg-fg/5 hover:text-fg"
                aria-label={t(ui.work.prev)}
              >
                <ArrowLeft className="h-4 w-4 rtl:-scale-x-100" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onStep(1)}
                className="grid h-10 w-10 place-items-center rounded-full text-muted transition-colors hover:bg-fg/5 hover:text-fg"
                aria-label={t(ui.work.next)}
              >
                <ArrowRight className="h-4 w-4 rtl:-scale-x-100" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={onClose}
                className="grid h-10 w-10 place-items-center rounded-full text-muted transition-colors hover:bg-fg/5 hover:text-fg"
                aria-label={t(ui.work.close)}
                data-autofocus
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </header>

          <div key={project.slug} className="grid overflow-y-auto lg:grid-cols-[1.25fr_1fr]">
            <div className="bg-ink p-3 sm:p-4">
              <img
                src={project.image.src}
                width={project.image.width}
                height={project.image.height}
                alt={`${t(project.title)} — ${t(ui.work.interface)}`}
                decoding="async"
                className="w-full rounded-lg border border-line object-cover object-top"
              />
            </div>
            <div className="flex flex-col gap-7 p-6 sm:p-8">
              <div>
                <p className="eyebrow">{t(project.category)}</p>
                <h2 id="project-dialog-title" className="mt-3 text-3xl font-bold tracking-[-0.04em] rtl:tracking-normal sm:text-4xl">
                  {t(project.title)}
                </h2>
                <p className="mt-4 text-sm leading-7 text-muted sm:text-base">{t(details.description)}</p>
              </div>
              <div>
                <h3 className="eyebrow">{t(ui.work.whatItDoes)}</h3>
                <ul className="mt-3 space-y-2">
                  {details.features.map((feature) => (
                    <li key={feature.en} className="flex gap-3 text-sm leading-6 text-fg/90">
                      <span className="mt-2.5 h-px w-3 shrink-0 bg-signal" aria-hidden="true" />
                      {t(feature)}
                    </li>
                  ))}
                </ul>
              </div>
              <ul className="flex flex-wrap gap-2" aria-label={t(ui.work.stack)}>
                {project.stack.map((tech) => (
                  <li key={tech} className="chip" dir="ltr">
                    {tech}
                  </li>
                ))}
              </ul>
              <div className="mt-auto flex flex-wrap gap-3">
                {project.caseStudy && (
                  <Link to={to(`/work/${project.caseStudy}`)} className="btn-signal">
                    {t(ui.work.caseStudy)} <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" aria-hidden="true" />
                  </Link>
                )}
                {project.liveUrl && (
                  <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className={project.caseStudy ? "btn-ghost" : "btn-signal"}>
                    {t(ui.work.live)} <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" aria-hidden="true" />
                  </a>
                )}
                {project.repoUrl && (
                  <a href={project.repoUrl} target="_blank" rel="noopener noreferrer" className="btn-ghost">
                    <Github className="h-4 w-4" aria-hidden="true" /> {t(ui.work.source)}
                  </a>
                )}
                {!project.repoUrl && <p className="self-center font-mono text-[0.6875rem] text-muted">{t(ui.work.privateRepo)}</p>}
              </div>
            </div>
          </div>
        </div>
      )}
    </Dialog>
  );
};
