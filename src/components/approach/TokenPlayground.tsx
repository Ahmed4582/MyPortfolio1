import { Check } from "lucide-react";
import { useEffect, useState } from "react";
import { ui } from "../../content/ui";
import { useLocale } from "../../i18n/context";
import { cn } from "../../lib/cn";
import { applySignal, currentSignal, signalSwatches, TOKENS_EVENT, type SignalId } from "../../lib/tokens";

/** ADR-007 made tangible: one CSS variable re-themes Tailwind utilities, plain CSS and the canvas. */
export const TokenPlayground = () => {
  const { t } = useLocale();
  const [active, setActive] = useState<SignalId>("lime");

  useEffect(() => {
    const sync = () => setActive(currentSignal());
    sync();
    window.addEventListener(TOKENS_EVENT, sync);
    return () => window.removeEventListener(TOKENS_EVENT, sync);
  }, []);

  const hex = signalSwatches.find((swatch) => swatch.id === active)?.hex ?? signalSwatches[0].hex;

  return (
    <div className="mt-10 grid gap-6 rounded-2xl border border-line bg-surface/60 p-6 sm:p-8 md:grid-cols-[minmax(0,1fr)_auto] md:items-center">
      <div>
        <p className="eyebrow flex items-center gap-2 text-signal">
          <span className="h-1.5 w-1.5 rounded-full bg-signal" aria-hidden="true" />
          {t(ui.approach.playground)}
        </p>
        <p className="mt-3 max-w-xl text-sm leading-7 text-muted">{t(ui.approach.playgroundHint)}</p>
        <p className="mt-4 font-mono text-xs text-muted" dir="ltr">
          <span className="text-iris">--signal</span>: <span className="text-signal" data-testid="signal-value">{hex}</span>;
        </p>
      </div>
      <div role="radiogroup" aria-label={t(ui.approach.signal)} className="flex flex-wrap gap-3">
        {signalSwatches.map((swatch) => {
          const selected = swatch.id === active;
          return (
            <button
              key={swatch.id}
              type="button"
              role="radio"
              aria-checked={selected}
              aria-label={swatch.name}
              data-swatch={swatch.id}
              onClick={() => applySignal(swatch.id)}
              className={cn(
                "grid h-12 w-12 place-items-center rounded-full border-2 transition-transform duration-300 hover:scale-105",
                selected ? "border-fg" : "border-transparent",
              )}
              style={{ backgroundColor: swatch.hex }}
            >
              {selected && <Check className="h-4 w-4 text-ink" aria-hidden="true" />}
            </button>
          );
        })}
      </div>
    </div>
  );
};
