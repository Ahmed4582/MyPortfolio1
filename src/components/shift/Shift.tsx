import { AnimatePresence, m, useMotionValueEvent, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { useRef, useState } from "react";
import { chapters, shiftIntro, type Chapter } from "../../content/shift";
import { sections } from "../../content/site";
import { useMediaQuery } from "../../hooks/useMediaQuery";
import { useLocale } from "../../i18n/context";
import { cn } from "../../lib/cn";
import { EASE_OUT, useReveal } from "../../lib/motion";
import { AccentTitle, SectionHeader } from "../ui/SectionHeader";

const index = sections.find((section) => section.id === "shift")!.index;
const CELLS = 28;
/** The largest weighting in the essay maps to a full row. */
const MAX_EFFORT = Math.max(...chapters.flatMap((chapter) => chapter.effort));
const pad = (value: number) => String(value).padStart(2, "0");
const ROW_TONES = ["bg-muted", "bg-iris", "bg-fg", "bg-signal"] as const;

/** Four rows of cells — a readout, not a chart: the weighting is illustrative, so no numbers are shown. */
const EffortReadout = ({ chapter, compact = false }: { chapter: Chapter; compact?: boolean }) => {
  const { t } = useLocale();
  const reduce = useReducedMotion();
  return (
    <div className={cn("rounded-2xl border border-line bg-ink/70 backdrop-blur-sm", compact ? "p-5" : "p-6 sm:p-8")}>
      <div className="flex items-center justify-between gap-4">
        <p className="eyebrow">{t(shiftIntro.effortLabel)}</p>
        <p className="font-mono text-[0.625rem] uppercase tracking-[0.16em] text-muted/70 rtl:tracking-normal">{t(shiftIntro.illustrative)}</p>
      </div>
      <dl className={cn("space-y-5", compact ? "mt-5" : "mt-8")}>
        {shiftIntro.effortKeys.map((key, row) => {
          const filled = Math.round(((chapter.effort[row] ?? 0) / MAX_EFFORT) * CELLS);
          return (
            <div key={key.en}>
              <dt className="flex items-center justify-between text-xs font-semibold text-muted">
                <span>{t(key)}</span>
                {row === chapter.effort.indexOf(Math.max(...chapter.effort)) && (
                  <span className="font-mono text-[0.625rem] text-signal" aria-hidden="true">●</span>
                )}
              </dt>
              <dd className="mt-2 flex gap-[3px]" aria-hidden="true">
                {Array.from({ length: CELLS }, (_, cell) => {
                  const on = cell < filled;
                  return (
                    <m.span
                      key={cell}
                      className={cn("h-2.5 flex-1 rounded-[1px]", ROW_TONES[row])}
                      initial={false}
                      animate={{ opacity: on ? 1 : 0.08, scaleY: on ? 1 : 0.55 }}
                      transition={{ duration: reduce ? 0 : 0.45, delay: reduce ? 0 : (on ? cell : CELLS - cell) * 0.008, ease: EASE_OUT }}
                    />
                  );
                })}
              </dd>
            </div>
          );
        })}
      </dl>
    </div>
  );
};

/** Pinned, scroll-driven essay: the section scrolls, the stage stays, chapters advance with progress. */
const PinnedEssay = () => {
  const { t, rtl } = useLocale();
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: track, offset: ["start start", "end end"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.3 });

  useMotionValueEvent(scrollYProgress, "change", (value) => {
    setActive(Math.min(chapters.length - 1, Math.max(0, Math.floor(value * chapters.length))));
  });

  const jump = (chapter: number) => {
    const element = track.current;
    if (!element) return;
    const top = element.getBoundingClientRect().top + window.scrollY;
    const distance = element.offsetHeight - window.innerHeight;
    window.scrollTo({ top: top + ((chapter + 0.5) / chapters.length) * distance, behavior: "smooth" });
  };

  const chapter = chapters[active] ?? chapters[0]!;

  return (
    <div ref={track} className="relative" style={{ height: `${chapters.length * 85 + 100}svh` }} data-testid="shift-track" data-active={active}>
      <div className="sticky top-0 flex h-[100svh] items-center overflow-hidden">
        {/* Oversized chapter numeral — structure, not decoration: it tells you where you are. */}
        <div className="pointer-events-none absolute inset-y-0 end-[-2vw] flex items-center" aria-hidden="true">
          <AnimatePresence initial={false}>
            <m.span
              key={active}
              className="display absolute end-0 font-mono text-[34vw] leading-none text-transparent [-webkit-text-stroke:1px_rgb(var(--fg-rgb)/0.05)] lg:text-[22vw]"
              initial={{ opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -60 }}
              transition={{ duration: 0.8, ease: EASE_OUT }}
            >
              {pad(active + 1)}
            </m.span>
          </AnimatePresence>
        </div>

        <div className="container-x relative grid w-full gap-10 pt-[var(--header)] lg:grid-cols-[auto_minmax(0,1fr)_minmax(0,0.85fr)] lg:items-center lg:gap-16">
          {/* Progress rail: one tick per chapter, clickable. */}
          <ol className="flex gap-2 lg:flex-col lg:gap-3" aria-hidden="true">
            {chapters.map((item, position) => (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => jump(position)}
                  aria-current={position === active ? "step" : undefined}
                  aria-label={`${pad(position + 1)} — ${t(item.title)}`}
                  tabIndex={-1}
                  className="group flex items-center gap-3 py-1"
                >
                  <span className={cn("block h-px transition-all duration-500 lg:h-px", position === active ? "w-10 bg-signal" : position < active ? "w-5 bg-fg/50" : "w-5 bg-fg/15 group-hover:bg-fg/40")} />
                  <span className={cn("hidden font-mono text-[0.625rem] transition-colors lg:inline", position === active ? "text-signal" : "text-muted/60")}>{pad(position + 1)}</span>
                </button>
              </li>
            ))}
          </ol>

          <div className="relative min-h-[22rem] sm:min-h-[20rem]" aria-hidden="true">
            <p className="eyebrow flex items-center gap-3">
              <span className="text-signal" dir="ltr">{pad(active + 1)} / {pad(chapters.length)}</span>
              <span className="h-px w-8 bg-line-strong" aria-hidden="true" />
              <AnimatePresence mode="wait" initial={false}>
                <m.span key={chapter.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
                  {t(chapter.kicker)}
                </m.span>
              </AnimatePresence>
            </p>
            {/* Enter and exit share one grid cell so the outgoing line slides away as the next one rises. */}
            <div className="mt-6 grid overflow-hidden [&>*]:[grid-area:1/1]">
              <AnimatePresence initial={false}>
                <m.h3
                  key={chapter.id}
                  className="display pb-[0.14em] text-[clamp(2.3rem,4.8vw,4.6rem)]"
                  initial={{ y: "105%", opacity: 0 }}
                  animate={{ y: "0%", opacity: 1 }}
                  exit={{ y: "-60%", opacity: 0 }}
                  transition={{ duration: 0.75, ease: EASE_OUT }}
                >
                  {t(chapter.title)}
                </m.h3>
              </AnimatePresence>
            </div>
            <div className="mt-7 grid max-w-xl [&>*]:[grid-area:1/1]">
              <AnimatePresence initial={false}>
                <m.p
                  key={chapter.id}
                  className="text-base leading-8 text-muted sm:text-lg"
                  initial={{ opacity: 0, x: rtl ? -16 : 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.6, delay: 0.1, ease: EASE_OUT }}
                >
                  {t(chapter.body)}
                </m.p>
              </AnimatePresence>
            </div>
          </div>

          <div aria-hidden="true">
            <EffortReadout chapter={chapter} />
          </div>
        </div>

        <div className="absolute inset-x-0 bottom-0 h-px bg-line" aria-hidden="true">
          <m.div className="h-px origin-left bg-signal/70 rtl:origin-right" style={{ scaleX: progress }} />
        </div>
      </div>
    </div>
  );
};

/** Reduced motion and small screens: the same essay as a calm, readable sequence. */
const StaticEssay = () => {
  const { t } = useLocale();
  const reveal = useReveal({ amount: 0.2 });
  return (
    <ol className="container-x space-y-px" data-testid="shift-static">
      {chapters.map((chapter, position) => (
        <m.li key={chapter.id} {...reveal} className="grid gap-8 border-t border-line py-12 md:grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)] md:gap-12">
          <div>
            <p className="eyebrow">
              <span className="text-signal">{pad(position + 1)}</span> · {t(chapter.kicker)}
            </p>
            <h3 className="display mt-5 text-[clamp(2rem,7vw,3.4rem)]">{t(chapter.title)}</h3>
            <p className="mt-5 max-w-xl text-base leading-8 text-muted">{t(chapter.body)}</p>
          </div>
          <EffortReadout chapter={chapter} compact />
        </m.li>
      ))}
    </ol>
  );
};

export const Shift = () => {
  const { t } = useLocale();
  const reduce = useReducedMotion();
  const pinned = useMediaQuery("(min-width: 1024px) and (min-height: 640px)") && !reduce;

  return (
    <section id="shift" aria-labelledby="shift-title" className="relative border-y border-line bg-[radial-gradient(ellipse_at_top,rgb(var(--iris-rgb)/0.06),transparent_60%)]">
      <div className="container-x pt-[var(--section)]">
        <SectionHeader id="shift" index={index} label={t(shiftIntro.label)} title={<AccentTitle parts={shiftIntro.title} accentClassName="text-signal" />} lede={t(shiftIntro.lede)} />
      </div>
      {pinned ? (
        <>
          {/* Screen readers get the whole essay in order, independent of scroll position. */}
          <ol className="sr-only">
            {chapters.map((chapter) => (
              <li key={chapter.id}>
                <h3>{t(chapter.title)}</h3>
                <p>{t(chapter.body)}</p>
              </li>
            ))}
          </ol>
          <PinnedEssay />
        </>
      ) : (
        <div className="pb-[var(--section)]">
          <StaticEssay />
        </div>
      )}
    </section>
  );
};
