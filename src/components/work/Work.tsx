import { lazy, Suspense, useCallback, useMemo, useState } from "react";
import { useSearchParams } from "react-router";
import {
  archiveFilters,
  archiveProjects,
  featuredProjects,
  getProject,
  isArchiveFilter,
  matchesFilter,
  projects,
} from "../../content/projects";
import { ui } from "../../content/ui";
import { useLocale } from "../../i18n/context";
import { cn } from "../../lib/cn";
import { AccentTitle, SectionHeader } from "../ui/SectionHeader";
import { ArchiveCard } from "./ArchiveCard";
import { FeaturedProject } from "./FeaturedProject";

// Interaction-only: the dialog's code loads the first time a project is opened (or deep-linked).
const ProjectDialog = lazy(() => import("./ProjectDialog").then((module) => ({ default: module.ProjectDialog })));

/** Filter and open project are URL state: every view of the archive is shareable. */
export const Work = () => {
  const { t } = useLocale();
  const [params, setParams] = useSearchParams();
  const rawFilter = params.get("filter");
  const filter = isArchiveFilter(rawFilter) ? rawFilter : "all";
  const openProject = getProject(params.get("project"));
  // Once loaded the dialog stays mounted, so the native close() can restore focus to the opener.
  const [dialogNeeded, setDialogNeeded] = useState(false);
  if (openProject && !dialogNeeded) setDialogNeeded(true);

  const visible = useMemo(() => archiveProjects.filter((project) => matchesFilter(project, filter)), [filter]);
  // Prev/next walks the visible archive, or the whole catalogue when a featured project is open.
  const sequence = openProject && visible.includes(openProject) ? visible : projects;
  const position = openProject ? sequence.indexOf(openProject) : -1;

  const update = useCallback(
    (changes: Record<string, string | null>) => {
      setParams(
        (current) => {
          const next = new URLSearchParams(current);
          for (const [key, value] of Object.entries(changes)) {
            if (value === null) next.delete(key);
            else next.set(key, value);
          }
          return next;
        },
        { replace: true, preventScrollReset: true },
      );
    },
    [setParams],
  );

  const step = (direction: 1 | -1) => {
    const next = sequence[(position + direction + sequence.length) % sequence.length];
    if (next) update({ project: next.slug });
  };

  return (
    <section id="work" aria-labelledby="work-title" className="container-x section-y overflow-x-clip">
      <SectionHeader
        id="work"
        index="01"
        label={t(ui.work.label)}
        title={<AccentTitle parts={ui.work.title} />}
        lede={t(ui.work.lede)}
      />

      <div>
        {featuredProjects.map((project, index) => (
          <FeaturedProject key={project.slug} project={project} index={index} />
        ))}
      </div>

      <div className="mt-16 border-t border-line pt-16 sm:mt-24">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="eyebrow">{t(ui.work.archive)}</p>
            <h3 className="mt-3 text-3xl font-bold tracking-[-0.04em] rtl:tracking-normal sm:text-4xl">
              {t(ui.work.more)} <span className="font-mono text-base font-medium text-muted">({visible.length})</span>
            </h3>
          </div>
          <div role="group" aria-label={t(ui.work.filter)} className="flex flex-wrap gap-2">
            {archiveFilters.map((option) => {
              const active = option.id === filter;
              return (
                <button
                  key={option.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => update({ filter: option.id === "all" ? null : option.id })}
                  className={cn(
                    "rounded-full border px-4 py-2 text-xs font-semibold transition-colors",
                    active ? "border-signal bg-signal text-ink" : "border-line-strong text-muted hover:border-fg/40 hover:text-fg",
                  )}
                >
                  {t(option.label)}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-12 grid gap-x-8 gap-y-14 sm:grid-cols-2 xl:grid-cols-3" aria-live="polite">
          {visible.map((project) => (
            <ArchiveCard key={project.slug} project={project} onOpen={(slug) => update({ project: slug })} />
          ))}
        </div>
      </div>

      {dialogNeeded && (
        <Suspense fallback={null}>
          <ProjectDialog
            project={openProject}
            position={Math.max(0, position)}
            total={sequence.length}
            onClose={() => update({ project: null })}
            onStep={step}
          />
        </Suspense>
      )}
    </section>
  );
};
