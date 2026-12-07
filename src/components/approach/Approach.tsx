import { m } from "framer-motion";
import { Code2, Plus } from "lucide-react";
import { decisions } from "../../content/approach";
import { sections, sourceUrl } from "../../content/site";
import { ui } from "../../content/ui";
import { useLocale } from "../../i18n/context";
import { useReveal } from "../../lib/motion";
import { AccentTitle, SectionHeader } from "../ui/SectionHeader";
import { TokenPlayground } from "./TokenPlayground";

const index = sections.find((section) => section.id === "approach")!.index;

/** Decision records rendered as an exclusive native accordion (<details name>), no JS state. */
export const Approach = () => {
  const { t } = useLocale();
  const reveal = useReveal({ amount: 0.1 });
  return (
    <section id="approach" aria-labelledby="approach-title" className="container-x section-y">
      <SectionHeader id="approach" index={index} label={t(ui.approach.label)} title={<AccentTitle parts={ui.approach.title} />} lede={t(ui.approach.lede)} />

      <m.div {...reveal} className="border-b border-line">
        {decisions.map((decision, position) => (
          <details key={decision.id} name="decision" open={position === 0} className="group border-t border-line">
            <summary className="flex cursor-pointer list-none items-center gap-6 py-7 transition-colors hover:text-signal [&::-webkit-details-marker]:hidden">
              <span className="font-mono text-xs text-muted" dir="ltr">ADR-{String(position + 1).padStart(3, "0")}</span>
              <span className="flex-1 text-xl font-bold tracking-[-0.03em] rtl:tracking-normal sm:text-3xl">{t(decision.title)}</span>
              <Plus className="h-5 w-5 shrink-0 text-muted transition-transform duration-300 group-open:rotate-45 group-open:text-signal" aria-hidden="true" />
            </summary>
            <div className="grid gap-8 pb-10 md:grid-cols-[minmax(0,0.32fr)_minmax(0,1fr)] md:gap-12">
              <div>
                <p className="eyebrow">{t(ui.approach.context)}</p>
                <p className="mt-3 text-sm leading-7 text-muted">{t(decision.context)}</p>
              </div>
              <dl className="grid gap-8 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <dt className="eyebrow text-signal">{t(ui.approach.decision)}</dt>
                  <dd className="mt-3 text-lg leading-8 text-fg sm:text-xl">{t(decision.decision)}</dd>
                </div>
                <div>
                  <dt className="eyebrow">{t(ui.approach.tradeoff)}</dt>
                  <dd className="mt-3 text-sm leading-7 text-muted">{t(decision.tradeoff)}</dd>
                </div>
                <div>
                  <dt className="eyebrow">{t(ui.approach.proof)}</dt>
                  <dd className="mt-3 text-sm leading-7 text-muted">{t(decision.proof)}</dd>
                  <dd className="mt-4">
                    <a href={sourceUrl(decision.source)} target="_blank" rel="noopener noreferrer" className="group/src inline-flex items-center gap-2 font-mono text-xs text-muted transition-colors hover:text-signal">
                      <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span className="link-underline">{t(ui.approach.viewSource)}</span>
                      <span className="text-muted/60" dir="ltr">{decision.source}</span>
                    </a>
                  </dd>
                </div>
              </dl>
            </div>
          </details>
        ))}
      </m.div>

      <TokenPlayground />
    </section>
  );
};
