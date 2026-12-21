import { m, useReducedMotion } from "framer-motion";
import { lazy, Suspense, type ReactNode } from "react";
import { ArrowDownRight, ArrowUpRight, Command } from "lucide-react";
import { profile } from "../../content/site";
import { projects } from "../../content/projects";
import { ui } from "../../content/ui";
import { useLocale } from "../../i18n/context";
import { EASE_OUT } from "../../lib/motion";
import { usePalette } from "../../lib/palette";
import { isApplePlatform } from "../../lib/platform";
import { scrollToId } from "../../lib/scroll";
import { useMediaQuery } from "../../hooks/useMediaQuery";

// Decorative and absolutely positioned, so it can arrive after first paint without moving any layout.
const SignalField = lazy(() => import("./SignalField").then((module) => ({ default: module.SignalField })));

const Line = ({ children, delay, className }: { children: ReactNode; delay: number; className?: string }) => {
  const reduce = useReducedMotion();
  return (
    <span className="block overflow-hidden pb-[0.08em]">
      <m.span
        className={`block ${className ?? ""}`}
        initial={reduce ? { opacity: 0 } : { y: "105%" }}
        animate={reduce ? { opacity: 1 } : { y: "0%" }}
        transition={{ duration: reduce ? 0.01 : 0.9, delay: reduce ? 0 : delay, ease: EASE_OUT }}
      >
        {children}
      </m.span>
    </span>
  );
};

export const Hero = () => {
  const { t, rtl } = useLocale();
  const reduce = useReducedMotion();
  const palette = usePalette();
  const desktop = useMediaQuery("(min-width: 1024px)");
  const fade = (delay: number) => ({
    initial: { opacity: 0, y: reduce ? 0 : 12 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: reduce ? 0.01 : 0.6, delay: reduce ? 0 : delay, ease: EASE_OUT },
  });

  return (
    <section id="top" aria-labelledby="hero-title" className="relative isolate flex min-h-[100svh] flex-col overflow-hidden pt-[var(--header)]">
      {desktop && (
        <div className="absolute inset-y-0 end-0 -z-10 w-[60%] [mask-image:linear-gradient(to_right,transparent,black_22%)] rtl:[mask-image:linear-gradient(to_left,transparent,black_22%)]">
          <Suspense fallback={null}><SignalField className="h-full w-full" rtl={rtl} /></Suspense>
        </div>
      )}

      <div className="container-x flex flex-1 flex-col justify-center py-16">
        <m.p {...fade(0.05)} className="eyebrow flex flex-wrap items-center gap-x-4 gap-y-2">
          <span className="inline-flex items-center gap-2 text-signal">
            <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-signal opacity-60" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-signal" />
            </span>
            {t(profile.availability)}
          </span>
          <span>{t(profile.location)}</span>
          <span dir="ltr">{profile.timezone}</span>
        </m.p>

        <h1 id="hero-title" className="display mt-8 max-w-[14ch] text-[clamp(3.4rem,10.5vw,10rem)] uppercase leading-[0.86] rtl:max-w-[12ch] rtl:text-[clamp(3.2rem,9.5vw,8.6rem)] rtl:leading-[1.15]">
          <span className="sr-only">{t(profile.name)}, {t(profile.role)}. </span>
          <Line delay={0.1}>{t(ui.hero.line1)}</Line>{" "}
          <Line delay={0.2}>{t(ui.hero.line2)}</Line>{" "}
          <Line delay={0.3} className="accent-serif normal-case text-signal">{t(ui.hero.accent)}</Line>
        </h1>

        <m.p {...fade(0.55)} className="mt-9 max-w-xl text-base leading-8 text-muted sm:text-lg">
          {t(ui.hero.intro)} <strong className="font-semibold text-fg">{t(profile.name)}</strong> — {t(ui.hero.lede)}
        </m.p>

        <m.div {...fade(0.65)} className="mt-10 flex flex-wrap items-center gap-3">
          <a href="#work" onClick={(event) => { event.preventDefault(); scrollToId("work"); }} className="btn-signal group">
            {t(ui.hero.cta)}
            <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5 rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5" aria-hidden="true" />
          </a>
          <button type="button" onClick={palette.open} className="btn-ghost">
            <Command className="h-4 w-4" aria-hidden="true" />
            {t(ui.hero.explore)}
            <span className="font-mono text-xs text-muted [@media(pointer:coarse)]:hidden">{isApplePlatform() ? "⌘K" : "Ctrl K"}</span>
          </button>
          <a href={profile.resumeUrl} target="_blank" rel="noopener noreferrer" className="group ms-1 inline-flex min-h-12 items-center gap-1.5 px-2 text-sm font-semibold text-muted transition-colors hover:text-fg">
            <span className="link-underline">{t(ui.resume)}</span>
            <ArrowUpRight className="h-3.5 w-3.5 rtl:-scale-x-100" aria-hidden="true" />
          </a>
        </m.div>

        {!desktop && (
          <m.figure {...fade(0.75)} className="relative -mx-[var(--gutter)] mt-12 h-72 border-y border-line">
            <Suspense fallback={null}><SignalField className="h-full w-full" rtl={rtl} /></Suspense>
            <figcaption className="eyebrow absolute bottom-3 start-[var(--gutter)]">{t(ui.hero.figureMobile)}</figcaption>
          </m.figure>
        )}
      </div>

      <m.div {...fade(0.8)} className="container-x flex flex-col gap-3 pb-6 sm:flex-row sm:items-end sm:justify-between">
        <dl className="flex gap-8 font-mono text-xs">
          <div><dt className="eyebrow">{t(ui.hero.shipped)}</dt><dd className="mt-1 text-fg">{projects.length} {t(ui.hero.interfaces)}</dd></div>
          <div><dt className="eyebrow">{t(ui.hero.languages)}</dt><dd className="mt-1 text-fg" dir="ltr">AR · EN · TR</dd></div>
          <div><dt className="eyebrow">{t(ui.hero.since)}</dt><dd className="mt-1 text-fg"><time dateTime={profile.since.iso}>{t(profile.since.label)}</time></dd></div>
        </dl>
        <p className="eyebrow hidden max-w-xs text-end lg:block">
          {t(ui.hero.figure)} · <span className="text-fg">{t(ui.hero.figureHint)}</span>
        </p>
      </m.div>

      <div className="relative border-y border-line py-4" aria-hidden="true" dir="ltr">
        <div className="marquee flex w-max gap-10 whitespace-nowrap font-mono text-xs uppercase tracking-[0.18em] text-muted rtl:tracking-normal">
          {[...ui.hero.ticker, ...ui.hero.ticker].map((item, index) => (
            <span key={`${item.en}-${index}`} className="flex items-center gap-10">
              {t(item)}
              <span className="h-1 w-1 rounded-full bg-signal/70" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};
