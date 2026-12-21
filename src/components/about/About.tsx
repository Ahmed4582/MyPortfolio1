import { m } from "framer-motion";
import { experience, toolbox } from "../../content/about";
import { profile, sections } from "../../content/site";
import { ui } from "../../content/ui";
import { useLocale } from "../../i18n/context";
import { useReveal } from "../../lib/motion";
import { AccentTitle, SectionHeader } from "../ui/SectionHeader";

const index = sections.find((section) => section.id === "about")!.index;

export const About = () => {
  const { t } = useLocale();
  const reveal = useReveal({ amount: 0.15 });
  const revealLate = useReveal({ amount: 0.15, delay: 0.1 });

  return (
    <section id="about" aria-labelledby="about-title" className="container-x section-y">
      <SectionHeader
        id="about"
        index={index}
        label={t(ui.about.label)}
        title={<AccentTitle parts={ui.about.title} />}
      />

      <div className="grid gap-14 lg:grid-cols-[minmax(0,0.42fr)_minmax(0,1fr)] lg:gap-20">
        <m.figure {...reveal} className="relative self-start">
          <div className="overflow-hidden rounded-2xl border border-line bg-surface">
            <img src="/Photo-hero.webp" width={900} height={900} alt={`${t(ui.about.portrait)} ${t(profile.fullName)}`} loading="lazy" decoding="async" className="aspect-[4/5] w-full object-cover object-[51%_center] grayscale-[0.25]" />
          </div>
          <figcaption className="eyebrow mt-4 flex justify-between">
            <span>{t(profile.fullName)}</span>
            <span>{t(profile.location)}</span>
          </figcaption>
        </m.figure>

        <m.div {...revealLate}>
          <p className="max-w-2xl text-xl leading-9 sm:text-2xl sm:leading-10">{t(ui.about.lead)}</p>
          <p className="mt-6 max-w-2xl text-base leading-8 text-muted">{t(ui.about.body)}</p>

          <div className="mt-14">
            <h3 className="eyebrow">{t(ui.about.experience)}</h3>
            {experience.map((entry) => (
              <article key={`${entry.org.en}-${entry.period.iso}`} className="mt-5 border-t border-line pt-6">
                <div className="flex flex-wrap items-baseline justify-between gap-3">
                  <p className="text-xl font-bold tracking-[-0.03em] rtl:tracking-normal">{t(entry.role)} <span className="font-medium text-muted">· {t(entry.org)}</span></p>
                  <p className="font-mono text-xs text-signal"><time dateTime={entry.period.iso}>{t(entry.period.from)}</time> — {t(entry.period.to)}</p>
                </div>
                <ul className="mt-5 space-y-3">
                  {entry.points.map((point) => (
                    <li key={point.en} className="flex gap-4 text-sm leading-7 text-muted sm:text-base">
                      <span className="mt-[0.85rem] h-px w-4 shrink-0 bg-signal/70" aria-hidden="true" />
                      {t(point)}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <div className="mt-14">
            <h3 className="eyebrow">{t(ui.about.toolbox)}</h3>
            <dl className="mt-5 divide-y divide-line border-y border-line">
              {toolbox.map(({ group, items }) => (
                <div key={group.en} className="grid gap-2 py-4 sm:grid-cols-[10rem_1fr]">
                  <dt className="font-mono text-xs text-muted">{t(group)}</dt>
                  <dd className="text-sm text-fg" dir="ltr" style={{ textAlign: "start" }}>{items.join(" · ")}</dd>
                </div>
              ))}
            </dl>
          </div>
        </m.div>
      </div>
    </section>
  );
};
