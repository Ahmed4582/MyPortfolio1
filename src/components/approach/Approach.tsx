import { m } from "framer-motion";
import { Plus } from "lucide-react";
import { decisions } from "../../content/approach";
import { useReveal } from "../../lib/motion";
import { SectionHeader } from "../ui/SectionHeader";

/** Decision records rendered as an exclusive native accordion (<details name>), no JS state. */
export const Approach = () => {
  const reveal = useReveal({ amount: 0.1 });
  return (
    <section id="approach" aria-labelledby="approach-title" className="container-x section-y">
      <SectionHeader
        id="approach"
        index="02"
        label="Approach"
        title={<>Decisions <span className="accent-serif text-muted">over</span> decoration.</>}
        lede="Frontend is a stream of trade-offs: what renders where, what state lives where, what the user pays in kilobytes. These are the calls I make by default — each one visible on this site."
      />

      <m.div {...reveal} className="border-b border-line">
        {decisions.map((decision, index) => (
          <details key={decision.id} name="decision" open={index === 0} className="group border-t border-line">
            <summary className="flex cursor-pointer list-none items-center gap-6 py-7 transition-colors hover:text-signal [&::-webkit-details-marker]:hidden">
              <span className="font-mono text-xs text-muted">ADR-{String(index + 1).padStart(3, "0")}</span>
              <span className="flex-1 text-xl font-bold tracking-[-0.03em] sm:text-3xl">{decision.title}</span>
              <Plus className="h-5 w-5 shrink-0 text-muted transition-transform duration-300 group-open:rotate-45 group-open:text-signal" aria-hidden="true" />
            </summary>
            <div className="grid gap-8 pb-10 md:grid-cols-[minmax(0,0.32fr)_minmax(0,1fr)] md:gap-12">
              <p className="eyebrow">Context<span className="mt-3 block font-sans text-sm normal-case leading-7 tracking-normal text-muted">{decision.context}</span></p>
              <dl className="grid gap-8 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <dt className="eyebrow text-signal">Decision</dt>
                  <dd className="mt-3 text-lg leading-8 text-fg sm:text-xl">{decision.decision}</dd>
                </div>
                <div>
                  <dt className="eyebrow">Trade-off</dt>
                  <dd className="mt-3 text-sm leading-7 text-muted">{decision.tradeoff}</dd>
                </div>
                <div>
                  <dt className="eyebrow">On this site</dt>
                  <dd className="mt-3 text-sm leading-7 text-muted">{decision.proof}</dd>
                </div>
              </dl>
            </div>
          </details>
        ))}
      </m.div>
    </section>
  );
};
