import { m, useReducedMotion } from "framer-motion";
import { Bot, UserRound } from "lucide-react";
import { useRef, useState, type KeyboardEvent } from "react";
import { workflow } from "../../content/workflow";
import { cn } from "../../lib/cn";
import { EASE_OUT, useReveal } from "../../lib/motion";
import { SectionHeader } from "../ui/SectionHeader";

/** WAI-ARIA tabs with roving tabindex: arrows, Home and End move between steps. */
export const Workflow = () => {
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
    const keys: Record<string, number> = { ArrowRight: active + 1, ArrowDown: active + 1, ArrowLeft: active - 1, ArrowUp: active - 1, Home: 0, End: workflow.length - 1 };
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
          index="03"
          label="AI-augmented workflow"
          title={<>AI in the loop. <span className="accent-serif text-signal">Judgement</span> in charge.</>}
          lede="I use AI agents the way a senior engineer uses a team: to move faster on well-specified work. The spec, the architecture, the design system and the final review stay mine. This portfolio was built exactly this way."
        />

        <m.div {...reveal}>
          <div role="tablist" aria-label="Delivery workflow" onKeyDown={onKeyDown} className="relative grid grid-cols-3 gap-y-6 sm:grid-cols-6">
            <div className="absolute left-0 right-0 top-[1.15rem] hidden h-px bg-line-strong sm:block" aria-hidden="true">
              <m.div
                className="h-px origin-left bg-signal"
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
                  className="group relative flex flex-col items-start gap-3 text-left"
                >
                  <span className={cn("relative z-10 grid h-9 w-9 place-items-center rounded-full border font-mono text-xs transition-colors", selected ? "border-signal bg-signal text-ink" : index < active ? "border-signal/60 bg-ink text-signal" : "border-line-strong bg-ink text-muted group-hover:border-fg/40 group-hover:text-fg")}>
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className={cn("text-sm font-semibold transition-colors", selected ? "text-fg" : "text-muted group-hover:text-fg")}>{item.label}</span>
                </button>
              );
            })}
          </div>

          <div id="wf-panel" role="tabpanel" aria-labelledby={`wf-tab-${step.id}`} className="mt-12 overflow-hidden rounded-2xl border border-line-strong bg-ink">
            <m.div key={step.id} initial={{ opacity: 0, y: reduce ? 0 : 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduce ? 0.01 : 0.4, ease: EASE_OUT }}>
              <div className="grid gap-px bg-line md:grid-cols-[1.1fr_1fr_1fr]">
                <div className="bg-ink p-7 sm:p-9">
                  <p className="eyebrow">Step {String(active + 1).padStart(2, "0")} · {step.label}</p>
                  <h3 className="mt-4 text-2xl font-bold tracking-[-0.035em] sm:text-3xl">{step.title}</h3>
                  <p className="mt-6 font-mono text-xs text-muted">artifact → <span className="text-signal">{step.artifact}</span></p>
                </div>
                <div className="bg-ink p-7 sm:p-9">
                  <p className="eyebrow flex items-center gap-2 text-iris"><Bot className="h-3.5 w-3.5" aria-hidden="true" /> The agent</p>
                  <p className="mt-4 text-sm leading-7 text-muted sm:text-base">{step.ai}</p>
                </div>
                <div className="bg-ink p-7 sm:p-9">
                  <p className="eyebrow flex items-center gap-2 text-signal"><UserRound className="h-3.5 w-3.5" aria-hidden="true" /> I own</p>
                  <p className="mt-4 text-sm leading-7 text-fg sm:text-base">{step.me}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 border-t border-line px-7 py-4 font-mono text-xs sm:px-9">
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
