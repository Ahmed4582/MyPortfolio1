import { m, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { Link, useParams } from "react-router";
import { getCaseStudy } from "../content/caseStudies";
import { getProject } from "../content/projects";
import { ui } from "../content/ui";
import { useLocale } from "../i18n/context";
import { usePageMeta } from "../hooks/usePageMeta";
import { EASE_OUT, useReveal } from "../lib/motion";
import NotFound from "./NotFound";

const Block = ({ label, children }: { label: string; children: ReactNode }) => {
  const reveal = useReveal({ amount: 0.15 });
  return (
    <m.section {...reveal} className="grid gap-8 border-t border-line py-16 md:grid-cols-[minmax(0,0.32fr)_minmax(0,1fr)] md:gap-12 md:py-24">
      <h2 className="eyebrow pt-2 text-signal">{label}</h2>
      <div>{children}</div>
    </m.section>
  );
};

const CaseStudyView = ({ slug }: { slug: string }) => {
  const { t, to } = useLocale();
  const reduce = useReducedMotion();
  const entry = getCaseStudy(slug)!;
  const { study, project } = entry;
  const next = getProject(study.next);

  usePageMeta({
    title: `${t(project.title)} — ${t(ui.caseStudy.titleSuffix)}`,
    description: t(study.metaDescription),
    path: to(`/work/${slug}`),
    image: `/images/og/${slug}.jpg`,
  });

  return (
    <main id="main" className="pt-[var(--header)]">
      <article className="container-x">
        <header className="pb-14 pt-14 sm:pt-20">
          <Link to={to("/#work")} className="group inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-muted transition-colors hover:text-fg">
            <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1 rtl:-scale-x-100 rtl:group-hover:translate-x-1" aria-hidden="true" /> {t(ui.caseStudy.back)}
          </Link>
          <m.div
            initial={{ opacity: 0, y: reduce ? 0 : 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduce ? 0.01 : 0.7, ease: EASE_OUT }}
            className="mt-12"
          >
            <p className="eyebrow"><span className="text-signal">{study.index}</span> · {t(ui.caseStudy.label)} · {t(project.category)}</p>
            <h1 className="display mt-6 text-[clamp(3.4rem,10vw,9rem)] uppercase">{t(project.title)}</h1>
            <p className="mt-8 max-w-3xl text-xl leading-9 text-muted sm:text-2xl sm:leading-10">{t(study.statement)}</p>
          </m.div>
          <dl className="mt-14 grid gap-6 border-t border-line pt-8 sm:grid-cols-3">
            <div><dt className="eyebrow">{t(ui.caseStudy.role)}</dt><dd className="mt-2 text-sm font-semibold">{t(study.role)}</dd></div>
            <div><dt className="eyebrow">{t(ui.caseStudy.stack)}</dt><dd className="mt-2 text-sm font-semibold leading-6" dir="ltr" style={{ textAlign: "start" }}>{project.stack.join(" · ")}</dd></div>
            <div>
              <dt className="eyebrow">{t(ui.caseStudy.live)}</dt>
              <dd className="mt-2 text-sm font-semibold">
                {project.liveUrl ? (
                  <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="link-underline inline-flex items-center gap-1" dir="ltr">
                    {project.liveUrl.replace(/^https?:\/\//, "").replace(/\/$/, "")} <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ) : t(ui.caseStudy.private)}
              </dd>
            </div>
          </dl>
        </header>

        <m.figure
          initial={{ opacity: 0, y: reduce ? 0 : 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduce ? 0.01 : 0.9, delay: reduce ? 0 : 0.15, ease: EASE_OUT }}
          className="overflow-hidden rounded-2xl border border-line bg-surface p-1.5"
        >
          <img src={project.image.src} width={project.image.width} height={project.image.height} alt={`${t(project.title)} — ${t(ui.work.interface)}`} fetchPriority="high" className="w-full rounded-xl" />
        </m.figure>

        <div className="mt-10">
          <Block label={t(ui.caseStudy.overview)}>
            <div className="max-w-3xl space-y-6 text-lg leading-9 text-muted">{study.overview.map((paragraph) => <p key={paragraph.en}>{t(paragraph)}</p>)}</div>
          </Block>

          <Block label={t(ui.caseStudy.contribution)}>
            <ul className="max-w-3xl space-y-5">
              {study.contribution.map((item) => (
                <li key={item.en} className="flex gap-4 text-base leading-8 text-fg/90">
                  <span className="mt-[0.95rem] h-px w-5 shrink-0 bg-signal" aria-hidden="true" />{t(item)}
                </li>
              ))}
            </ul>
          </Block>

          <Block label={t(ui.caseStudy.implementation)}>
            <div className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
              {study.implementation.map((item) => (
                <div key={item.title} className="bg-ink p-7">
                  <p className="eyebrow">{t(item.label)}</p>
                  <h3 className="mt-4 text-xl font-bold tracking-[-0.03em]" dir="ltr" style={{ textAlign: "start" }}>{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-muted">{t(item.copy)}</p>
                </div>
              ))}
            </div>
          </Block>

          <Block label={t(ui.caseStudy.challenges)}>
            <div className="space-y-12">
              {study.challenges.map((challenge, index) => (
                <article key={challenge.title.en}>
                  <p className="font-mono text-xs text-muted">{t(ui.caseStudy.challenge)} {String(index + 1).padStart(2, "0")}</p>
                  <h3 className="mt-3 text-2xl font-bold tracking-[-0.035em] rtl:tracking-normal sm:text-3xl">{t(challenge.title)}</h3>
                  <dl className="mt-6 grid gap-6 sm:grid-cols-3">
                    {([["problem", challenge.problem], ["approach", challenge.approach], ["result", challenge.result]] as const).map(([key, copy]) => (
                      <div key={key} className="border-t border-line pt-4">
                        <dt className={key === "result" ? "eyebrow text-signal" : "eyebrow"}>{t(ui.caseStudy[key])}</dt>
                        <dd className="mt-3 text-sm leading-7 text-muted">{t(copy)}</dd>
                      </div>
                    ))}
                  </dl>
                </article>
              ))}
            </div>
          </Block>
        </div>
      </article>

      <nav aria-label={t(ui.caseStudy.nav)} className="mt-10 border-t border-line">
        <div className="container-x grid gap-10 py-16 sm:grid-cols-2 sm:items-end">
          <Link to={to("/#contact")} className="group">
            <span className="eyebrow">{t(ui.caseStudy.build)}</span>
            <span className="mt-3 flex items-center gap-3 text-2xl font-bold tracking-[-0.03em] rtl:tracking-normal">{t(ui.caseStudy.conversation)} <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1" aria-hidden="true" /></span>
          </Link>
          {next && (
            <Link to={to(`/work/${next.caseStudy}`)} className="group sm:text-end">
              <span className="eyebrow">{t(ui.caseStudy.next)}</span>
              <span className="mt-3 flex items-center gap-3 text-3xl font-bold tracking-[-0.04em] sm:justify-end sm:text-5xl">
                {t(next.title)} <ArrowRight className="h-6 w-6 shrink-0 text-signal transition-transform group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1" aria-hidden="true" />
              </span>
            </Link>
          )}
        </div>
      </nav>
    </main>
  );
};

const CaseStudy = () => {
  const { slug } = useParams();
  if (!slug || !getCaseStudy(slug)) return <NotFound />;
  // Keyed so every case study mounts fresh: entrance animation and scroll position reset per page.
  return <CaseStudyView key={slug} slug={slug} />;
};

export default CaseStudy;
