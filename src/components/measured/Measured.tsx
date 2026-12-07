import { m } from "framer-motion";
import { sections } from "../../content/site";
import { ui } from "../../content/ui";
import { useBuildStats } from "../../hooks/useBuildStats";
import { useLocale } from "../../i18n/context";
import { useReveal } from "../../lib/motion";
import { AccentTitle, SectionHeader } from "../ui/SectionHeader";

const index = sections.find((section) => section.id === "measured")!.index;

const formatKb = (value: number) => `${value.toFixed(1)}`;

export const Measured = () => {
  const { t, intl } = useLocale();
  const state = useBuildStats();
  const reveal = useReveal({ amount: 0.2 });

  return (
    <section id="measured" aria-labelledby="measured-title" className="container-x section-y">
      <SectionHeader
        id="measured"
        index={index}
        label={t(ui.measured.label)}
        title={<AccentTitle parts={ui.measured.title} />}
        lede={t(ui.measured.lede)}
      />

      <m.div {...reveal} aria-live="polite" aria-busy={state.status === "loading"}>
        {state.status === "unavailable" && (
          <p className="rounded-xl border border-line p-6 font-mono text-sm text-muted">{t(ui.measured.unavailable)} <code className="text-fg">npm run build</code>.</p>
        )}
        {state.status !== "unavailable" && (
          <div className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            <div className="bg-ink p-7 sm:col-span-2 lg:row-span-2 lg:p-9">
              <p className="eyebrow">{t(ui.measured.initial)}</p>
              {state.status === "ready" ? (
                <>
                  <p className="display mt-6 text-[clamp(4rem,9vw,7.5rem)] text-signal" data-testid="initial-js" dir="ltr">
                    {formatKb(state.stats.initialJsKb)}<span className="ms-2 text-2xl font-semibold text-muted">KB</span>
                  </p>
                  <div className="mt-8">
                    <div className="h-1.5 overflow-hidden rounded-full bg-fg/10">
                      <div className="h-full rounded-full bg-signal" style={{ width: `${Math.min(100, (state.stats.initialJsKb / state.stats.budgetKb) * 100)}%` }} />
                    </div>
                    <p className="mt-3 flex justify-between font-mono text-xs text-muted">
                      <span>{t(ui.measured.budget)} {state.stats.budgetKb} KB</span>
                      <span className="text-signal">{Math.round((state.stats.initialJsKb / state.stats.budgetKb) * 100)}% {t(ui.measured.used)}</span>
                    </p>
                  </div>
                </>
              ) : (
                <div className="mt-6 h-28 w-2/3 animate-pulse rounded bg-fg/5" />
              )}
            </div>
            {(
              [
                [t(ui.measured.css), state.status === "ready" ? `${formatKb(state.stats.cssKb)} KB` : null],
                [t(ui.measured.allJs), state.status === "ready" ? `${formatKb(state.stats.totalJsKb)} KB` : null],
                [t(ui.measured.routes), state.status === "ready" ? String(state.stats.prerenderedRoutes) : null],
                [t(ui.measured.tests), state.status === "ready" ? String(state.stats.e2eTests) : null],
              ]
            ).map(([label, value]) => (
              <div key={label} className="bg-ink p-7">
                <p className="eyebrow">{label}</p>
                {value ? <p className="mt-5 text-4xl font-bold tracking-[-0.04em]" dir="ltr">{value}</p> : <div className="mt-5 h-10 w-24 animate-pulse rounded bg-fg/5" />}
              </div>
            ))}
          </div>
        )}
        {state.status === "ready" && (
          <p className="mt-5 font-mono text-xs text-muted">
            {state.stats.runtimeDependencies} {t(ui.measured.deps)} · {state.stats.chunks} {t(ui.measured.chunks)} · {t(ui.measured.built)}{" "}
            <time dateTime={state.stats.generatedAt}>{new Date(state.stats.generatedAt).toLocaleDateString(intl, { day: "numeric", month: "short", year: "numeric" })}</time>
          </p>
        )}
      </m.div>
    </section>
  );
};
