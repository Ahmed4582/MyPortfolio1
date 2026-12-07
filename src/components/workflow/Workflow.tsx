import { m, useReducedMotion } from "framer-motion";
import { Bot, UserRound } from "lucide-react";
import { useRef, useState, type KeyboardEvent } from "react";
import { sections } from "../../content/site";
import { ui } from "../../content/ui";
import { workflow } from "../../content/workflow";
import { useLocale } from "../../i18n/context";
import { cn } from "../../lib/cn";
import { EASE_OUT, useReveal } from "../../lib/motion";
import { AccentTitle, SectionHeader } from "../ui/SectionHeader";

const index = sections.find((section) => section.id === "workflow")!.index;

/** WAI-ARIA tabs with roving tabindex: arrows, Home and End move between steps. */
export const Workflow = () => {
  const { t, rtl } = useLocale();
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const reduce = useReducedMotion();
  const reveal = useReveal({ amount: 0.15 });
  const step = workflow[active] ?? workflow[0]!;

  const focusTab = (index: number) => {
    const next = (index + workflow.length) % workflow.length;
    setActive(next);
    tabs.current[next]?.focus();
  };

  const onKeyDown = (event: KeyboardEvent) => {
    // Horizontal arrows follow reading direction, so "next" is ← in Arabic.
    const forward = rtl ? "ArrowLeft" : "ArrowRight";
    const backward = rtl ? "ArrowRight" : "ArrowLeft";
    const keys: Record<string, number> = { [forward]: active + 1, ArrowDown: active + 1, [backward]: active - 1, ArrowUp: active - 1, Home: 0, End: workflow.length - 1 };
    const target = keys[event.key];
    if (target === undefined) return;
    event.preventDefault();
    focusTab(target);
  };

  return (
    <section id="workflow" aria-labelledby="workflow-title" className="relative overflow-hidden border-y border-line bg-surface/50">
      <div className="container-x section-y">
        <SectionHeader
          id="workflow"
          index={index}
          label={t(ui.workflow.label)}
          title={<AccentTitle parts={ui.workflow.title} accentClassName="text-signal" />}
          lede={t(ui.workflow.lede)}
        />

        <m.div {...reveal}>
          <div role="tablist" aria-label={t(ui.workflow.tablist)} onKeyDown={onKeyDown} className="relative grid grid-cols-3 gap-y-6 sm:grid-cols-6">
            <div className="absolute inset-x-0 top-[1.15rem] hidden h-px bg-line-strong sm:block" aria-hidden="true">
              <m.div
                className="h-px origin-left bg-signal rtl:origin-right"
                animate={{ scaleX: active / (workflow.length - 1) }}
                transition={{ duration: reduce ? 0 : 0.5, ease: EASE_OUT }}
              />
            </div>
            {workflow.map((item, index) => {
              const selected = index === active;
              return (
                <button
                  key={item.id}
                  ref={(element) => { tabs.current[index] = element; }}
                  role="tab"
                  id={`wf-tab-${item.id}`}
                  aria-selected={selected}
                  aria-controls="wf-panel"
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActive(index)}
                  className="group relative flex flex-col items-start gap-3 text-start"
                >
                  <span className={cn("relative z-10 grid h-9 w-9 place-items-center rounded-full border font-mono text-xs transition-colors", selected ? "border-signal bg-signal text-ink" : index < active ? "border-signal/60 bg-ink text-signal" : "border-line-strong bg-ink text-muted group-hover:border-fg/40 group-hover:text-fg")}>
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className={cn("text-sm font-semibold transition-colors", selected ? "text-fg" : "text-muted group-hover:text-fg")}>{t(item.label)}</span>
                </button>
              );
            })}
          </div>

          <div id="wf-panel" role="tabpanel" aria-labelledby={`wf-tab-${step.id}`} className="mt-12 overflow-hidden rounded-2xl border border-line-strong bg-ink">
            <m.div key={step.id} initial={{ opacity: 0, y: reduce ? 0 : 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduce ? 0.01 : 0.4, ease: EASE_OUT }}>
              <div className="grid gap-px bg-line md:grid-cols-[1.1fr_1fr_1fr]">
                <div className="bg-ink p-7 sm:p-9">
                  <p className="eyebrow">{t(ui.workflow.step)} {String(active + 1).padStart(2, "0")} · {t(step.label)}</p>
                  <h3 className="mt-4 text-2xl font-bold tracking-[-0.035em] rtl:tracking-normal sm:text-3xl">{t(step.title)}</h3>
                  <p className="mt-6 font-mono text-xs text-muted">{t(ui.workflow.artifact)} <span aria-hidden="true">{rtl ? "←" : "→"}</span> <bdi className="text-signal" dir="ltr">{step.artifact}</bdi></p>
                </div>
                <div className="bg-ink p-7 sm:p-9">
                  <p className="eyebrow flex items-center gap-2 text-iris"><Bot className="h-3.5 w-3.5" aria-hidden="true" /> {t(ui.workflow.agent)}</p>
                  <p className="mt-4 text-sm leading-7 text-muted sm:text-base">{t(step.ai)}</p>
                </div>
                <div className="bg-ink p-7 sm:p-9">
                  <p className="eyebrow flex items-center gap-2 text-signal"><UserRound className="h-3.5 w-3.5" aria-hidden="true" /> {t(ui.workflow.me)}</p>
                  <p className="mt-4 text-sm leading-7 text-fg sm:text-base">{t(step.me)}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 border-t border-line px-7 py-4 font-mono text-xs sm:px-9" dir="ltr">
                <span className="text-signal" aria-hidden="true">❯</span>
                <code className="truncate text-muted">{step.command}</code>
                <span className="ml-auto h-3.5 w-1.5 animate-pulse bg-signal/80" aria-hidden="true" />
              </div>
            </m.div>
          </div>
        </m.div>
      </div>
    </section>
  );
};
