import { m } from "framer-motion";
import { experience, toolbox } from "../../content/about";
import { profile } from "../../content/site";
import { useReveal } from "../../lib/motion";
import { SectionHeader } from "../ui/SectionHeader";

export const About = () => {
  const reveal = useReveal({ amount: 0.15 });
  const revealLate = useReveal({ amount: 0.15, delay: 0.1 });

  return (
    <section id="about" aria-labelledby="about-title" className="container-x section-y">
      <SectionHeader
        id="about"
        index="05"
        label="About"
        title={<>Engineer first. <span className="accent-serif text-muted">Taste</span> always.</>}
      />

      <div className="grid gap-14 lg:grid-cols-[minmax(0,0.42fr)_minmax(0,1fr)] lg:gap-20">
        <m.figure {...reveal} className="relative self-start">
          <div className="overflow-hidden rounded-2xl border border-line bg-surface">
            <img src="/Photo-hero.webp" width={900} height={900} alt={`Portrait of ${profile.fullName}`} loading="lazy" decoding="async" className="aspect-[4/5] w-full object-cover object-[51%_center] grayscale-[0.25]" />
          </div>
          <figcaption className="eyebrow mt-4 flex justify-between">
            <span>{profile.fullName}</span>
            <span>{profile.location}</span>
          </figcaption>
        </m.figure>

        <m.div {...revealLate}>
          <p className="max-w-2xl text-xl leading-9 sm:text-2xl sm:leading-10">
            I turn complex product requirements into interfaces that stay clear, fast and maintainable — then make the decisions behind them explicit.
          </p>
          <p className="mt-6 max-w-2xl text-base leading-8 text-muted">
            My work spans dashboards, marketplaces, SaaS and commerce in React and Next.js. I treat interfaces as systems: tokens before components, state where it is owned,
            performance as a budget. AI is part of how I work every day — as leverage on well-specified problems, never as a substitute for understanding them.
          </p>

          <div className="mt-14">
            <h3 className="eyebrow">Experience</h3>
            {experience.map((entry) => (
              <article key={entry.role + entry.org} className="mt-5 border-t border-line pt-6">
                <div className="flex flex-wrap items-baseline justify-between gap-3">
                  <p className="text-xl font-bold tracking-[-0.03em]">{entry.role} <span className="font-medium text-muted">· {entry.org}</span></p>
                  <p className="font-mono text-xs text-signal"><time dateTime={entry.period.iso}>{entry.period.from}</time> — {entry.period.to}</p>
                </div>
                <ul className="mt-5 space-y-3">
                  {entry.points.map((point) => (
                    <li key={point} className="flex gap-4 text-sm leading-7 text-muted sm:text-base">
                      <span className="mt-[0.85rem] h-px w-4 shrink-0 bg-signal/70" aria-hidden="true" />
                      {point}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <div className="mt-14">
            <h3 className="eyebrow">Toolbox</h3>
            <dl className="mt-5 divide-y divide-line border-y border-line">
              {toolbox.map(({ group, items }) => (
                <div key={group} className="grid gap-2 py-4 sm:grid-cols-[10rem_1fr]">
                  <dt className="font-mono text-xs text-muted">{group}</dt>
                  <dd className="text-sm text-fg">{items.join(" · ")}</dd>
                </div>
              ))}
            </dl>
          </div>
        </m.div>
      </div>
    </section>
  );
};
