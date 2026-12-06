import { m, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
import { ArrowDownRight, ArrowUpRight, Command } from "lucide-react";
import { profile } from "../../content/site";
import { projects } from "../../content/projects";
import { EASE_OUT } from "../../lib/motion";
import { usePalette } from "../../lib/palette";
import { isApplePlatform } from "../../lib/platform";
import { scrollToId } from "../../lib/scroll";
import { useMediaQuery } from "../../hooks/useMediaQuery";
import { SignalField } from "./SignalField";

const TICKER = [
  "React",
  "Next.js",
  "TypeScript",
  "Design systems",
  "RTL / LTR",
  "Server state",
  "Accessibility",
  "Performance budgets",
  "AI-augmented delivery",
  "Playwright",
];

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
        <div className="absolute inset-y-0 right-0 -z-10 w-[60%] [mask-image:linear-gradient(to_right,transparent,black_22%)]">
          <SignalField className="h-full w-full" />
        </div>
      )}

      <div className="container-x flex flex-1 flex-col justify-center py-16">
        <m.p {...fade(0.05)} className="eyebrow flex flex-wrap items-center gap-x-4 gap-y-2">
          <span className="inline-flex items-center gap-2 text-signal">
            <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-signal opacity-60" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-signal" />
            </span>
            Open to frontend roles
          </span>
          <span>{profile.location}</span>
          <span>{profile.timezone}</span>
        </m.p>

        <h1 id="hero-title" className="display mt-8 max-w-[14ch] text-[clamp(3.4rem,10.5vw,10rem)] uppercase leading-[0.86]">
          <span className="sr-only">{profile.name}, {profile.role}. </span>
          <Line delay={0.1}>Frontend,</Line>{" "}
          <Line delay={0.2}>engineered</Line>{" "}
          <Line delay={0.3} className="accent-serif normal-case text-signal">with intent.</Line>
        </h1>

        <m.p {...fade(0.55)} className="mt-9 max-w-xl text-base leading-8 text-muted sm:text-lg">
          I’m <strong className="font-semibold text-fg">{profile.name}</strong> — I build product interfaces with React, Next.js and TypeScript, and
          ship them through an AI-augmented workflow where agents accelerate the work and engineering judgement decides what ships.
        </m.p>

        <m.div {...fade(0.65)} className="mt-10 flex flex-wrap items-center gap-3">
          <a href="#work" onClick={(event) => { event.preventDefault(); scrollToId("work"); }} className="btn-signal group">
            Selected work
            <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" aria-hidden="true" />
          </a>
          <button type="button" onClick={palette.open} className="btn-ghost">
            <Command className="h-4 w-4" aria-hidden="true" />
            Explore everything
            <span className="font-mono text-xs text-muted [@media(pointer:coarse)]:hidden">{isApplePlatform() ? "⌘K" : "Ctrl K"}</span>
          </button>
          <a href={profile.resumeUrl} target="_blank" rel="noopener noreferrer" className="group ml-1 inline-flex min-h-12 items-center gap-1.5 px-2 text-sm font-semibold text-muted transition-colors hover:text-fg">
            <span className="link-underline">Resume</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </m.div>

        {!desktop && (
          <m.figure {...fade(0.75)} className="relative -mx-[var(--gutter)] mt-12 h-64 border-y border-line">
            <SignalField className="h-full w-full" />
            <figcaption className="eyebrow absolute bottom-3 left-[var(--gutter)]">fig.01 — generative identity · tap to disturb</figcaption>
          </m.figure>
        )}
      </div>

      <m.div {...fade(0.8)} className="container-x flex flex-col gap-3 pb-6 sm:flex-row sm:items-end sm:justify-between">
        <dl className="flex gap-8 font-mono text-xs">
          <div><dt className="eyebrow">Shipped</dt><dd className="mt-1 text-fg">{projects.length} interfaces</dd></div>
          <div><dt className="eyebrow">Languages</dt><dd className="mt-1 text-fg">AR · EN · TR</dd></div>
          <div><dt className="eyebrow">Since</dt><dd className="mt-1 text-fg"><time dateTime={profile.since.iso}>{profile.since.label}</time></dd></div>
        </dl>
        <p className="eyebrow hidden max-w-xs text-right lg:block">
          fig.01 — generative identity · canvas 2D · zero deps · <span className="text-fg">move or click</span>
        </p>
      </m.div>

      <div className="relative border-y border-line py-4" aria-hidden="true">
        <div className="marquee flex w-max gap-10 whitespace-nowrap font-mono text-xs uppercase tracking-[0.18em] text-muted">
          {[...TICKER, ...TICKER].map((item, index) => (
            <span key={`${item}-${index}`} className="flex items-center gap-10">
              {item}
              <span className="h-1 w-1 rounded-full bg-signal/70" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};
