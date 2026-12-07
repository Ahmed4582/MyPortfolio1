import { ArrowRight, AtSign, BookOpen, Code2, Copy, FileText, Github, Hash, Languages, Layers, Linkedin, Search } from "lucide-react";
import { useMemo, useState, type ComponentType, type KeyboardEvent } from "react";
import { useNavigate } from "react-router";
import { archiveProjects, featuredProjects } from "../../content/projects";
import { profile, REPO_URL, sections } from "../../content/site";
import { ui } from "../../content/ui";
import { useLocale } from "../../i18n/context";
import { useSectionNav } from "../../i18n/useSectionNav";
import { cn } from "../../lib/cn";
import { useAlternateHref } from "../../i18n/useAlternateHref";
import { Dialog } from "../ui/Dialog";
import { Kbd } from "../ui/Kbd";

interface Command {
  id: string;
  group: "Navigate" | "Case studies" | "Projects" | "Actions";
  label: string;
  hint?: string;
  keywords: string;
  icon: ComponentType<{ className?: string }>;
  run: () => void;
}

/**
 * Label: prefix > substring > compact in-order characters ("pos dsh" → "POS Dashboard").
 * Keywords: whole-word prefix only, so short queries don't match everything.
 */
const scoreLabel = (query: string, label: string) => {
  const text = label.toLowerCase();
  if (text.startsWith(query)) return 6;
  if (text.includes(query)) return 4;
  let first = -1;
  let position = 0;
  for (const char of query.replace(/\s+/g, "")) {
    position = text.indexOf(char, position);
    if (position === -1) return 0;
    if (first === -1) first = position;
    position += 1;
  }
  return position - first <= query.length * 2 ? 2 : 0;
};

const scoreKeywords = (query: string, keywords: string) =>
  keywords.toLowerCase().split(/[\s/·,]+/).some((word) => word.startsWith(query)) ? 3 : 0;

export const CommandPalette = ({ open, onClose }: { open: boolean; onClose: () => void }) => {
  const navigate = useNavigate();
  const { t, to } = useLocale();
  const { go: goToSection } = useSectionNav();
  const alternate = useAlternateHref();
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);

  const commands = useMemo<Command[]>(() => {
    const external = (href: string) => window.open(href, "_blank", "noopener,noreferrer");
    return [
      ...sections.map((section) => ({
        id: `section-${section.id}`,
        group: "Navigate" as const,
        label: t(section.label),
        hint: section.index,
        keywords: `go section ${section.id} ${section.label.en}`,
        icon: Hash,
        run: () => goToSection(section.id),
      })),
      ...featuredProjects.map((project) => ({
        id: `case-${project.slug}`,
        group: "Case studies" as const,
        label: t(project.title),
        hint: t(project.category),
        keywords: `case study ${project.stack.join(" ")} ${project.category.en} ${project.title.en}`,
        icon: BookOpen,
        run: () => navigate(to(`/work/${project.caseStudy}`)),
      })),
      ...archiveProjects.map((project) => ({
        id: `project-${project.slug}`,
        group: "Projects" as const,
        label: t(project.title),
        hint: t(project.category),
        keywords: `${project.stack.join(" ")} ${project.category.en} ${project.title.en} ${project.domain} ${project.multilingual ? "rtl arabic multilingual" : ""}`,
        icon: Layers,
        run: () => navigate(to(`/?project=${project.slug}`)),
      })),
      { id: "lang", group: "Actions", label: t(ui.palette.switchLang), keywords: "language arabic english عربي rtl", icon: Languages, run: () => navigate(alternate.href) },
      { id: "copy-email", group: "Actions", label: t(ui.palette.copyEmail), hint: profile.email, keywords: "contact mail", icon: Copy, run: () => void navigator.clipboard?.writeText(profile.email) },
      { id: "email", group: "Actions", label: t(ui.palette.writeEmail), keywords: "contact mail hire", icon: AtSign, run: () => { window.location.href = `mailto:${profile.email}`; } },
      { id: "resume", group: "Actions", label: t(ui.palette.openResume), keywords: "cv pdf resume", icon: FileText, run: () => external(profile.resumeUrl) },
      { id: "source", group: "Actions", label: t(ui.palette.source), keywords: "code source repo github", icon: Code2, run: () => external(REPO_URL) },
      { id: "github", group: "Actions", label: t(ui.palette.github), keywords: "code profile", icon: Github, run: () => external(profile.github) },
      { id: "linkedin", group: "Actions", label: t(ui.palette.linkedin), keywords: "social", icon: Linkedin, run: () => external(profile.linkedin) },
    ];
  }, [navigate, t, to, goToSection, alternate.href]);

  const normalized = query.trim().toLowerCase();
  const results = useMemo(
    () =>
      commands
        .map((command) => ({ command, rank: normalized ? Math.max(scoreLabel(normalized, command.label), scoreKeywords(normalized, `${command.keywords} ${command.hint ?? ""}`)) : 1 }))
        .filter(({ rank }) => rank > 0)
        .sort((a, b) => b.rank - a.rank)
        .map(({ command }) => command),
    [commands, normalized],
  );

  const current = Math.min(activeIndex, Math.max(0, results.length - 1));

  const execute = (command: Command | undefined) => {
    if (!command) return;
    onClose();
    // Run after the dialog has closed so focus and scrolling land on the page, not the dialog.
    requestAnimationFrame(() => command.run());
  };

  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      const delta = event.key === "ArrowDown" ? 1 : -1;
      const next = (current + delta + results.length) % Math.max(results.length, 1);
      setActiveIndex(next);
      document.getElementById(`cmd-${results[next]?.id}`)?.scrollIntoView({ block: "nearest" });
    }
    if (event.key === "Enter") {
      event.preventDefault();
      execute(results[current]);
    }
  };

  let lastGroup: string | null = null;

  return (
    <Dialog open={open} onClose={onClose} labelledBy="command-title" layoutClassName="items-start justify-center px-4 pt-[12vh]" testId="command-palette">
      <div className="w-full max-w-xl overflow-hidden rounded-2xl border border-line-strong bg-surface shadow-[0_40px_120px_-20px_rgba(0,0,0,0.9)]">
        <h2 id="command-title" className="sr-only">{t(ui.palette.title)}</h2>
        <div className="flex items-center gap-3 border-b border-line px-5">
          <Search className="h-4 w-4 shrink-0 text-muted" aria-hidden="true" />
          <input
            data-autofocus
            role="combobox"
            aria-expanded="true"
            aria-controls="command-results"
            aria-activedescendant={results[current] ? `cmd-${results[current].id}` : undefined}
            aria-autocomplete="list"
            aria-label={t(ui.palette.input)}
            placeholder={t(ui.palette.placeholder)}
            value={query}
            onChange={(event) => { setQuery(event.target.value); setActiveIndex(0); }}
            onKeyDown={onKeyDown}
            className="h-14 w-full bg-transparent text-base text-fg placeholder:text-muted/60 focus:outline-none"
          />
          <Kbd>Esc</Kbd>
        </div>
        <ul id="command-results" role="listbox" aria-label={t(ui.palette.results)} className="max-h-[52vh] overflow-y-auto p-2">
          {results.length === 0 && <li className="px-3 py-10 text-center text-sm text-muted">{t(ui.palette.none)} “{query}”.</li>}
          {results.map((command, index) => {
            const header = command.group !== lastGroup && !normalized ? command.group : null;
            lastGroup = command.group;
            const Icon = command.icon;
            return (
              <li key={command.id} role="presentation">
                {header && <p className="eyebrow px-3 pb-2 pt-4" aria-hidden="true">{t(ui.palette.groups[header])}</p>}
                <div
                  id={`cmd-${command.id}`}
                  role="option"
                  aria-selected={index === current}
                  onMouseMove={() => setActiveIndex(index)}
                  onClick={() => execute(command)}
                  className={cn("flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-sm", index === current ? "bg-fg/[0.07] text-fg" : "text-muted")}
                >
                  <Icon className={cn("h-4 w-4 shrink-0", index === current ? "text-signal" : "")} />
                  <span className="flex-1 truncate font-medium">{command.label}</span>
                  {command.hint && <span className="hidden truncate font-mono text-[0.6875rem] text-muted sm:block">{command.hint}</span>}
                  {index === current && <ArrowRight className="h-3.5 w-3.5 text-signal rtl:-scale-x-100" aria-hidden="true" />}
                </div>
              </li>
            );
          })}
        </ul>
        <div className="flex items-center gap-4 border-t border-line px-5 py-3 font-mono text-[0.6875rem] text-muted">
          <span className="flex items-center gap-1.5"><Kbd>↑</Kbd><Kbd>↓</Kbd> {t(ui.palette.move)}</span>
          <span className="flex items-center gap-1.5"><Kbd>↵</Kbd> {t(ui.palette.open)}</span>
          <span className="ms-auto">{results.length} {t(ui.palette.count)}</span>
        </div>
      </div>
    </Dialog>
  );
};

export default CommandPalette;
