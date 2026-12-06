import { m, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { Link, useParams } from "react-router";
import { getCaseStudy } from "../content/caseStudies";
import { getProject } from "../content/projects";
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
  const reduce = useReducedMotion();
  const entry = getCaseStudy(slug)!;
  const { study, project } = entry;
  const next = getProject(study.next);

  usePageMeta({
    title: `${project.title} — Frontend case study | Ahmed Naser`,
    description: study.metaDescription,
    path: `/work/${slug}`,
    image: `/images/og/${slug}.jpg`,
  });

  return (
    <main id="main" className="pt-[var(--header)]">
      <article className="container-x">
        <header className="pb-14 pt-14 sm:pt-20">
          <Link to="/#work" className="group inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-muted transition-colors hover:text-fg">
            <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" aria-hidden="true" /> Selected work
          </Link>
          <m.div
            initial={{ opacity: 0, y: reduce ? 0 : 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduce ? 0.01 : 0.7, ease: EASE_OUT }}
            className="mt-12"
          >
            <p className="eyebrow"><span className="text-signal">{study.index}</span> · Case study · {project.category}</p>
            <h1 className="display mt-6 text-[clamp(3.4rem,10vw,9rem)] uppercase">{project.title}</h1>
            <p className="mt-8 max-w-3xl text-xl leading-9 text-muted sm:text-2xl sm:leading-10">{study.statement}</p>
          </m.div>
          <dl className="mt-14 grid gap-6 border-t border-line pt-8 sm:grid-cols-3">
            <div><dt className="eyebrow">Role</dt><dd className="mt-2 text-sm font-semibold">{study.role}</dd></div>
            <div><dt className="eyebrow">Stack</dt><dd className="mt-2 text-sm font-semibold leading-6">{project.stack.join(" · ")}</dd></div>
            <div>
              <dt className="eyebrow">Live</dt>
              <dd className="mt-2 text-sm font-semibold">
                {project.liveUrl ? (
                  <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="link-underline inline-flex items-center gap-1">
                    {project.liveUrl.replace(/^https?:\/\//, "").replace(/\/$/, "")} <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ) : "Private"}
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
          <img src={project.image.src} width={project.image.width} height={project.image.height} alt={`${project.title} interface`} fetchPriority="high" className="w-full rounded-xl" />
        </m.figure>

        <div className="mt-10">
          <Block label="Overview">
            <div className="max-w-3xl space-y-6 text-lg leading-9 text-muted">{study.overview.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
          </Block>

          <Block label="My contribution">
            <ul className="max-w-3xl space-y-5">
              {study.contribution.map((item) => (
                <li key={item} className="flex gap-4 text-base leading-8 text-fg/90">
                  <span className="mt-[0.95rem] h-px w-5 shrink-0 bg-signal" aria-hidden="true" />{item}
                </li>
              ))}
            </ul>
          </Block>

          <Block label="Implementation">
            <div className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
              {study.implementation.map((item) => (
                <div key={item.label} className="bg-ink p-7">
                  <p className="eyebrow">{item.label}</p>
                  <h3 className="mt-4 text-xl font-bold tracking-[-0.03em]">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-muted">{item.copy}</p>
                </div>
              ))}
            </div>
          </Block>

          <Block label="Challenges">
            <div className="space-y-12">
              {study.challenges.map((challenge, index) => (
                <article key={challenge.title}>
                  <p className="font-mono text-xs text-muted">Challenge {String(index + 1).padStart(2, "0")}</p>
                  <h3 className="mt-3 text-2xl font-bold tracking-[-0.035em] sm:text-3xl">{challenge.title}</h3>
                  <dl className="mt-6 grid gap-6 sm:grid-cols-3">
                    {([["Problem", challenge.problem], ["Approach", challenge.approach], ["Result", challenge.result]] as const).map(([label, copy]) => (
                      <div key={label} className="border-t border-line pt-4">
                        <dt className={label === "Result" ? "eyebrow text-signal" : "eyebrow"}>{label}</dt>
                        <dd className="mt-3 text-sm leading-7 text-muted">{copy}</dd>
                      </div>
                    ))}
                  </dl>
                </article>
              ))}
            </div>
          </Block>
        </div>
      </article>

      <nav aria-label="Case study navigation" className="mt-10 border-t border-line">
        <div className="container-x grid gap-10 py-16 sm:grid-cols-2 sm:items-end">
          <Link to="/#contact" className="group">
            <span className="eyebrow">Have something to build?</span>
            <span className="mt-3 flex items-center gap-3 text-2xl font-bold tracking-[-0.03em]">Start a conversation <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" aria-hidden="true" /></span>
          </Link>
          {next && (
            <Link to={`/work/${next.caseStudy}`} className="group sm:text-right">
              <span className="eyebrow">Next case study</span>
              <span className="mt-3 flex items-center gap-3 text-3xl font-bold tracking-[-0.04em] sm:justify-end sm:text-5xl">
                {next.title} <ArrowRight className="h-6 w-6 shrink-0 text-signal transition-transform group-hover:translate-x-1" aria-hidden="true" />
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
