import { useEffect } from "react";
import { Link, Navigate, useParams } from "react-router";
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";
import { LazyMotion, domAnimation, m, useReducedMotion } from "framer-motion";
import { caseStudies } from "../data/caseStudies";
import AnimatedBackground from "../components/Background";

const SITE_URL = "https://my-portfolio1-jade.vercel.app";

const CaseStudy = () => {
  const { slug } = useParams();
  const project = caseStudies[slug];
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!project) return undefined;
    const previousTitle = document.title;
    const description = document.querySelector('meta[name="description"]');
    const ogTitle = document.querySelector('meta[property="og:title"]');
    const ogDescription = document.querySelector('meta[property="og:description"]');
    const ogImage = document.querySelector('meta[property="og:image"]');
    const twitterTitle = document.querySelector('meta[name="twitter:title"]');
    const twitterDescription = document.querySelector('meta[name="twitter:description"]');
    const twitterImage = document.querySelector('meta[name="twitter:image"]');
    const ogUrl = document.querySelector('meta[property="og:url"]');
    const twitterUrl = document.querySelector('meta[name="twitter:url"]');
    const canonical = document.querySelector('link[rel="canonical"]');
    const previousDescription = description?.content;
    const previousOgTitle = ogTitle?.content;
    const previousOgDescription = ogDescription?.content;
    const previousOgImage = ogImage?.content;
    const previousTwitterTitle = twitterTitle?.content;
    const previousTwitterDescription = twitterDescription?.content;
    const previousTwitterImage = twitterImage?.content;
    const previousOgUrl = ogUrl?.content;
    const previousTwitterUrl = twitterUrl?.content;
    const previousCanonical = canonical?.href;
    const projectUrl = `${SITE_URL}/work/${project.slug}`;
    const projectImage = new URL(project.image, SITE_URL).href;

    document.title = `${project.title} — Frontend Case Study | Ahmed Naser`;
    if (description) description.content = project.metaDescription;
    if (ogTitle) ogTitle.content = document.title;
    if (ogDescription) ogDescription.content = project.metaDescription;
    if (ogImage) ogImage.content = projectImage;
    if (twitterTitle) twitterTitle.content = document.title;
    if (twitterDescription) twitterDescription.content = project.metaDescription;
    if (twitterImage) twitterImage.content = projectImage;
    if (ogUrl) ogUrl.content = projectUrl;
    if (twitterUrl) twitterUrl.content = projectUrl;
    if (canonical) canonical.href = projectUrl;
    window.scrollTo(0, 0);

    return () => {
      document.title = previousTitle;
      if (description && previousDescription) description.content = previousDescription;
      if (ogTitle && previousOgTitle) ogTitle.content = previousOgTitle;
      if (ogDescription && previousOgDescription) ogDescription.content = previousOgDescription;
      if (ogImage && previousOgImage) ogImage.content = previousOgImage;
      if (twitterTitle && previousTwitterTitle) twitterTitle.content = previousTwitterTitle;
      if (twitterDescription && previousTwitterDescription) twitterDescription.content = previousTwitterDescription;
      if (twitterImage && previousTwitterImage) twitterImage.content = previousTwitterImage;
      if (ogUrl && previousOgUrl) ogUrl.content = previousOgUrl;
      if (twitterUrl && previousTwitterUrl) twitterUrl.content = previousTwitterUrl;
      if (canonical && previousCanonical) canonical.href = previousCanonical;
    };
  }, [project]);

  if (!project) return <Navigate to="/404" replace />;

  const nextProject = caseStudies[project.next];
  const reveal = shouldReduceMotion
    ? { initial: { opacity: 0 }, whileInView: { opacity: 1 } }
    : { initial: { opacity: 0, y: 24 }, whileInView: { opacity: 1, y: 0 } };

  return (
    <LazyMotion features={domAnimation}>
      <AnimatedBackground />
      <main className="relative z-10 min-h-screen overflow-hidden bg-transparent text-portfolio-text">
        <header className="border-b border-portfolio-border">
          <div className="site-container flex h-20 items-center justify-between gap-5">
            <Link to="/#Portofolio" className="group inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-portfolio-muted transition-colors hover:text-portfolio-text">
              <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" aria-hidden="true" />
              Selected Work
            </Link>
            <Link to="/" aria-label="Ahmed Naser — Home" className="flex h-9 w-9 items-center justify-center border border-portfolio-border bg-portfolio-surface font-mono text-xs font-semibold text-portfolio-primary">AN</Link>
          </div>
        </header>

        <article>
          <section className="site-container pb-14 pt-16 sm:pb-20 sm:pt-24">
            <m.div initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: shouldReduceMotion ? 0.01 : 0.55, ease: [0.22, 1, 0.36, 1] }}>
              <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-portfolio-primary">{project.index} / Case Study</p>
              <div className="mt-8 grid gap-8 lg:grid-cols-[1.35fr_0.65fr] lg:items-end lg:gap-16">
                <div>
                  <h1 className="text-[clamp(3.2rem,9vw,8.5rem)] font-extrabold uppercase leading-[0.86] tracking-[-0.065em]">{project.title}</h1>
                  <p className="mt-8 max-w-3xl text-xl leading-9 text-portfolio-muted sm:text-2xl sm:leading-10">{project.statement}</p>
                </div>
                <dl className="grid gap-5 border-t border-portfolio-border pt-6 sm:grid-cols-3 lg:grid-cols-1">
                  <div><dt className="font-mono text-[0.65rem] uppercase tracking-[0.16em] text-portfolio-muted">Role</dt><dd className="mt-2 text-sm font-semibold">{project.role}</dd></div>
                  <div><dt className="font-mono text-[0.65rem] uppercase tracking-[0.16em] text-portfolio-muted">Stack</dt><dd className="mt-2 text-sm font-semibold leading-6">{project.stack.join(" · ")}</dd></div>
                  <div><dt className="font-mono text-[0.65rem] uppercase tracking-[0.16em] text-portfolio-muted">Type</dt><dd className="mt-2 text-sm font-semibold">{project.category}</dd></div>
                </dl>
              </div>
            </m.div>

            <m.figure
              initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 18, clipPath: "inset(6% 0 0 0)" }}
              whileInView={{ opacity: 1, y: 0, clipPath: "inset(0% 0 0 0)" }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: shouldReduceMotion ? 0.01 : 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="mt-14 border border-portfolio-border bg-portfolio-surface p-2 sm:mt-20 sm:p-3"
            >
              <div className="flex h-8 items-center gap-1.5 border-b border-portfolio-border px-2" aria-hidden="true"><span className="h-1.5 w-1.5 rounded-full bg-portfolio-muted/35" /><span className="h-1.5 w-1.5 rounded-full bg-portfolio-primary/45" /><span className="h-1.5 w-1.5 rounded-full bg-portfolio-secondary/45" /></div>
              <img src={project.image} alt={`${project.title} interface`} width={project.imageWidth} height={project.imageHeight} fetchpriority="high" className="h-auto w-full object-contain" />
            </m.figure>
          </section>

          <section className="site-container section-spacing border-t border-portfolio-border">
            <m.div {...reveal} viewport={{ once: true, amount: 0.2 }} transition={{ duration: shouldReduceMotion ? 0.01 : 0.5 }} className="grid gap-8 md:grid-cols-[0.55fr_1.45fr] md:gap-14 lg:gap-20">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-portfolio-primary">Overview</p>
              <div className="max-w-3xl space-y-5 text-base leading-8 text-portfolio-muted sm:text-lg sm:leading-9">{project.overview.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
            </m.div>
          </section>

          <section className="site-container section-spacing border-t border-portfolio-border">
            <m.div {...reveal} viewport={{ once: true, amount: 0.18 }} transition={{ duration: shouldReduceMotion ? 0.01 : 0.5 }} className="grid gap-8 md:grid-cols-[0.55fr_1.45fr] md:gap-14 lg:gap-20">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-portfolio-primary">My Contribution</p>
              <ul className="max-w-3xl space-y-5">{project.contribution.map((item) => <li key={item} className="flex gap-4 text-sm leading-7 text-portfolio-muted sm:text-base sm:leading-8"><span className="mt-[0.8rem] h-px w-5 shrink-0 bg-portfolio-primary/70" aria-hidden="true" /><span>{item}</span></li>)}</ul>
            </m.div>
          </section>

          <section className="site-container section-spacing border-t border-portfolio-border">
            <div className="grid gap-8 pb-10 md:grid-cols-[0.55fr_1.45fr] md:gap-14 lg:gap-20"><p className="font-mono text-xs uppercase tracking-[0.18em] text-portfolio-primary">Technical Implementation</p><h2 className="text-3xl font-bold tracking-[-0.04em] sm:text-4xl">Engineering the interface.</h2></div>
            <div className="grid border-t border-portfolio-border sm:grid-cols-2">
              {project.implementation.map((item, index) => <m.article key={item.label} {...reveal} viewport={{ once: true, amount: 0.2 }} transition={{ duration: shouldReduceMotion ? 0.01 : 0.42, delay: shouldReduceMotion ? 0 : (index % 2) * 0.06 }} className="border-b border-portfolio-border py-7 sm:px-7 sm:odd:border-r"><p className="font-mono text-[0.65rem] uppercase tracking-[0.15em] text-portfolio-muted">{item.label}</p><h3 className="mt-4 text-xl font-bold">{item.title}</h3><p className="mt-3 text-sm leading-7 text-portfolio-muted">{item.copy}</p></m.article>)}
            </div>
          </section>

          <section className="site-container section-spacing border-t border-portfolio-border">
            <div className="grid gap-8 pb-10 md:grid-cols-[0.55fr_1.45fr] md:gap-14 lg:gap-20"><p className="font-mono text-xs uppercase tracking-[0.18em] text-portfolio-primary">Frontend Challenges</p><h2 className="text-3xl font-bold tracking-[-0.04em] sm:text-4xl">Product complexity, made clear.</h2></div>
            <div>{project.challenges.map((challenge, index) => <m.article key={challenge.title} {...reveal} viewport={{ once: true, amount: 0.22 }} transition={{ duration: shouldReduceMotion ? 0.01 : 0.45 }} className="grid gap-5 border-t border-portfolio-border py-8 md:grid-cols-[0.55fr_1.45fr] md:gap-14 lg:gap-20"><p className="font-mono text-[0.68rem] text-portfolio-primary" aria-hidden="true">Challenge {String(index + 1).padStart(2, "0")}</p><div><h3 className="text-xl font-bold sm:text-2xl">{challenge.title}</h3><dl className="mt-6 grid gap-5 text-sm leading-7 sm:grid-cols-3"><div><dt className="font-mono text-[0.62rem] uppercase tracking-[0.14em] text-portfolio-muted">Problem</dt><dd className="mt-2 text-portfolio-muted">{challenge.problem}</dd></div><div><dt className="font-mono text-[0.62rem] uppercase tracking-[0.14em] text-portfolio-muted">Approach</dt><dd className="mt-2 text-portfolio-muted">{challenge.approach}</dd></div><div><dt className="font-mono text-[0.62rem] uppercase tracking-[0.14em] text-portfolio-muted">Result</dt><dd className="mt-2 text-portfolio-muted">{challenge.result}</dd></div></dl></div></m.article>)}</div>
          </section>

          <section className="site-container section-spacing border-t border-portfolio-border">
            <div className="flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-end">
              <div><p className="font-mono text-xs uppercase tracking-[0.18em] text-portfolio-primary">Live Product</p><h2 className="mt-5 text-3xl font-bold tracking-[-0.04em] sm:text-4xl">Explore the interface.</h2></div>
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" aria-label={`View ${project.title} live project`} className="group inline-flex min-h-12 items-center gap-3 rounded-md bg-portfolio-primary px-6 text-sm font-bold text-[#0d1117] transition hover:-translate-y-0.5 hover:bg-[#a5d5ce]">View Live <ExternalLink className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" /></a>
            </div>
          </section>

          <nav className="border-t border-portfolio-border" aria-label="Case study navigation">
            <div className="site-container grid gap-8 py-12 sm:grid-cols-2 sm:items-end sm:py-16">
              <Link to="/#Contact" className="group"><span className="font-mono text-[0.65rem] uppercase tracking-[0.16em] text-portfolio-muted">Have something to build?</span><span className="mt-3 flex items-center gap-3 text-xl font-bold tracking-[-0.03em] text-portfolio-text">Start a conversation<ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" /></span></Link>
              <Link to={`/work/${nextProject.slug}`} className="group sm:text-right"><span className="font-mono text-[0.65rem] uppercase tracking-[0.16em] text-portfolio-muted">Next project</span><span className="mt-3 flex items-center gap-3 text-2xl font-bold tracking-[-0.035em] sm:justify-end sm:text-3xl">{nextProject.title}<ArrowRight className="h-5 w-5 shrink-0 transition-transform group-hover:translate-x-1" aria-hidden="true" /></span></Link>
            </div>
          </nav>
        </article>
      </main>
    </LazyMotion>
  );
};

export default CaseStudy;
