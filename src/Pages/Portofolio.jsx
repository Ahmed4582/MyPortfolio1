import { useCallback, useMemo, useState } from "react";
import PropTypes from "prop-types";
import { Link } from "react-router";
import { ArrowUpRight, ExternalLink, Github } from "lucide-react";
import { LazyMotion, domAnimation, m, useReducedMotion } from "framer-motion";
import useJsonData from "../hooks/useJsonData";
import ProjectModal from "../components/portfolio/ProjectModal";
import { Skeleton } from "../components/ui/Skeleton";

const FEATURED_IDS = [17, 15, 11];
const CASE_STUDY_SLUGS = { 17: "seazone", 15: "meiskan", 11: "pos-dashboard" };
const UNAVAILABLE_GITHUB_IDS = new Set([2, 3, 4, 5, 6, 8, 11, 13, 14, 15, 16]);

const FEATURED_PRESENTATION = {
  17: {
    category: "Logistics platform",
    image: "/images/projects/seazone.webp",
    width: 1600,
    height: 810,
    summary: "Digital logistics platform for booking, tracking, and managing international shipments from China to the Arab region.",
  },
  15: {
    category: "Construction marketplace",
    image: "/images/projects/meiskan.webp",
    width: 1600,
    height: 809,
    summary: "Marketplace connecting project owners and contractors through bidding, communication, and project workflow management.",
  },
  11: {
    category: "Commerce operations dashboard",
    image: "/images/projects/pos-dashboard.webp",
    width: 1280,
    height: 667,
    summary: "Multilingual POS dashboard for managing sales, orders, rentals, catalog data, discounts, packages, and statistics.",
  },
};

const projectShape = PropTypes.shape({
  id: PropTypes.number.isRequired,
  title: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
  image: PropTypes.string,
  live_url: PropTypes.string,
  github_url: PropTypes.string,
  technologies: PropTypes.arrayOf(PropTypes.string),
});

const ProjectLinks = ({ project, compact = false, onDetails, detailsHref }) => (
  <div className={`flex flex-wrap ${compact ? "gap-x-5 gap-y-2" : "gap-3"}`}>
    {project.live_url && (
      <a
        href={project.live_url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`View ${project.title} live site`}
        className={`group inline-flex min-h-11 items-center gap-2 font-semibold transition duration-200 hover:text-portfolio-primary ${compact ? "text-xs text-portfolio-text" : "rounded-md bg-portfolio-primary px-5 text-sm text-[#0d1117] hover:-translate-y-0.5 hover:bg-[#a5d5ce]"}`}
      >
        View Live
        <ExternalLink className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
      </a>
    )}
    {project.github_url && (
      <a
        href={project.github_url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`View source code for ${project.title}`}
        className={`group inline-flex min-h-11 items-center gap-2 font-semibold text-portfolio-text transition duration-200 hover:text-portfolio-primary ${compact ? "text-xs" : "rounded-md border border-portfolio-border bg-white/[0.025] px-5 text-sm hover:-translate-y-0.5 hover:border-portfolio-primary/35"}`}
      >
        <Github className="h-3.5 w-3.5" aria-hidden="true" />
        Source Code
        <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
      </a>
    )}
    {detailsHref && (
      <Link
        to={detailsHref}
        aria-label={`Read the ${project.title} case study`}
        className="group inline-flex min-h-11 items-center gap-2 px-1 text-sm font-semibold text-portfolio-muted transition-colors hover:text-portfolio-text"
      >
        View Case Study
        <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
      </Link>
    )}
    {!detailsHref && onDetails && (
      <button
        type="button"
        onClick={onDetails}
        aria-label={`View details for ${project.title}`}
        className={`group inline-flex min-h-11 items-center gap-2 font-semibold text-portfolio-muted transition-colors hover:text-portfolio-text ${compact ? "text-xs" : "px-1 text-sm"}`}
      >
        Project Details
        <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
      </button>
    )}
  </div>
);

ProjectLinks.propTypes = {
  project: projectShape.isRequired,
  compact: PropTypes.bool,
  onDetails: PropTypes.func,
  detailsHref: PropTypes.string,
};

const FeaturedProject = ({ project, position, detailsHref }) => {
  const shouldReduceMotion = useReducedMotion();
  const presentation = FEATURED_PRESENTATION[project.id];
  const imageFirst = position % 2 === 0;
  const desktopColumns = imageFirst
    ? "lg:grid-cols-[minmax(0,1.18fr)_minmax(280px,0.82fr)]"
    : "lg:grid-cols-[minmax(280px,0.82fr)_minmax(0,1.18fr)]";
  const reveal = shouldReduceMotion
    ? { initial: { opacity: 0 }, whileInView: { opacity: 1 } }
    : { initial: { opacity: 0, y: 28 }, whileInView: { opacity: 1, y: 0 } };

  return (
    <m.article
      {...reveal}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: shouldReduceMotion ? 0.01 : 0.58, ease: [0.22, 1, 0.36, 1] }}
      className={`grid gap-8 border-t border-portfolio-border py-12 sm:py-16 lg:items-center lg:gap-10 xl:gap-14 ${desktopColumns}`}
    >
      <div className={`flex min-w-0 flex-col ${imageFirst ? "lg:order-2" : "lg:order-1"}`}>
        <div className="flex items-center justify-between gap-5 font-mono text-[0.68rem] font-medium uppercase tracking-[0.16em]">
          <span className="text-portfolio-primary">0{position + 1}</span>
          <span className="text-right text-portfolio-muted">{presentation.category}</span>
        </div>
        <m.h3
          initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: shouldReduceMotion ? 0.01 : 0.42, delay: shouldReduceMotion ? 0 : 0.05, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 text-[clamp(2rem,3vw,3.35rem)] font-bold leading-[1.04] tracking-[-0.042em] text-portfolio-text"
        >
          {project.title}
        </m.h3>
        <p className="mt-6 max-w-xl text-sm leading-7 text-portfolio-muted sm:text-base sm:leading-8">
          {presentation.summary}
        </p>
        {project.technologies?.length > 0 && (
          <p className="mt-6 font-mono text-xs leading-7 text-portfolio-text/80 sm:text-sm" aria-label={`Technologies: ${project.technologies.join(", ")}`}>
            {project.technologies.join(" · ")}
          </p>
        )}
        <div className="mt-8">
          <ProjectLinks project={project} detailsHref={detailsHref} />
        </div>
      </div>

      <m.div
        initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 18, clipPath: "inset(7% 0 0 0)" }}
        whileInView={{ opacity: 1, y: 0, clipPath: "inset(0% 0 0 0)" }}
        viewport={{ once: true, amount: 0.22 }}
        transition={{ duration: shouldReduceMotion ? 0.01 : 0.55, delay: shouldReduceMotion ? 0 : 0.08, ease: [0.22, 1, 0.36, 1] }}
        className={`group relative ${imageFirst ? "lg:order-1" : "lg:order-2"}`}
      >
        <div className="absolute -inset-4 -z-10 bg-portfolio-primary/[0.045] blur-2xl" aria-hidden="true" />
        <div className="border border-portfolio-border bg-portfolio-surface p-2 sm:p-3">
          <div className="flex h-7 items-center gap-1.5 border-b border-portfolio-border px-2" aria-hidden="true">
            <span className="h-1.5 w-1.5 rounded-full bg-portfolio-muted/35" />
            <span className="h-1.5 w-1.5 rounded-full bg-portfolio-primary/45" />
            <span className="h-1.5 w-1.5 rounded-full bg-portfolio-secondary/45" />
            <span className="ml-auto font-mono text-[0.55rem] uppercase tracking-[0.14em] text-portfolio-muted/55">Live interface</span>
          </div>
          <Link to={detailsHref} className="block w-full overflow-hidden bg-[#090d12] text-left" aria-label={`Read the ${project.title} case study`}>
            <img
              src={presentation.image}
              alt={`${project.title} interface preview`}
              width={presentation.width}
              height={presentation.height}
              loading="lazy"
              decoding="async"
              className="aspect-[1.92/1] h-auto w-full object-contain transition-transform duration-500 ease-out group-hover:scale-[1.022] motion-reduce:transform-none"
            />
          </Link>
        </div>
      </m.div>
    </m.article>
  );
};

FeaturedProject.propTypes = {
  project: projectShape.isRequired,
  position: PropTypes.number.isRequired,
  detailsHref: PropTypes.string.isRequired,
};

const OtherProject = ({ project, index, onDetails }) => {
  const shouldReduceMotion = useReducedMotion();
  return (
    <m.article
      initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: shouldReduceMotion ? 0.01 : 0.4, delay: shouldReduceMotion ? 0 : Math.min(index % 2, 1) * 0.06 }}
      className="group flex min-w-0 flex-col border-t border-portfolio-border py-6 transition-[border-color,background-color] duration-200 hover:border-portfolio-primary/30 hover:bg-white/[0.012] sm:py-7"
    >
      <div className="flex items-start justify-between gap-5">
        <h4 className="text-lg font-bold leading-snug tracking-[-0.025em] text-portfolio-text transition-colors group-hover:text-portfolio-primary sm:text-xl">{project.title}</h4>
        <span className="shrink-0 font-mono text-[0.65rem] text-portfolio-muted" aria-hidden="true">{String(index + 4).padStart(2, "0")}</span>
      </div>
      <p className="mt-3 line-clamp-2 text-sm leading-6 text-portfolio-muted">{project.description}</p>
      {project.technologies?.length > 0 && (
        <p className="mt-4 font-mono text-[0.68rem] leading-6 text-portfolio-text/70">
          {project.technologies.slice(0, 5).join(" · ")}
        </p>
      )}
      <div className="mt-auto pt-4">
        <ProjectLinks project={project} compact onDetails={onDetails} />
      </div>
    </m.article>
  );
};

OtherProject.propTypes = {
  project: projectShape.isRequired,
  index: PropTypes.number.isRequired,
  onDetails: PropTypes.func.isRequired,
};

const ProjectsSkeleton = () => (
  <div className="space-y-16 py-12">
    {[0, 1, 2].map((item) => (
      <div key={item} className="grid gap-8 border-t border-portfolio-border pt-12 lg:grid-cols-[1.18fr_0.82fr]">
        <Skeleton className="aspect-[1.92/1] w-full rounded-none" />
        <div className="space-y-5 py-3">
          <Skeleton className="h-3 w-24" />
          <Skeleton className="h-14 w-full" />
          <Skeleton className="h-24 w-full" />
          <Skeleton className="h-11 w-48" />
        </div>
      </div>
    ))}
  </div>
);

const Portofolio = () => {
  const [modalIndex, setModalIndex] = useState(null);
  const shouldReduceMotion = useReducedMotion();
  const { data: projects, loading: projectsLoading, error: projectsError } = useJsonData("/data/projects.json");

  const sortedProjects = useMemo(
    () => [...projects]
      .sort((a, b) => b.id - a.id)
      .map((project) => UNAVAILABLE_GITHUB_IDS.has(project.id) ? { ...project, github_url: null } : project),
    [projects],
  );
  const featuredProjects = useMemo(
    () => FEATURED_IDS.map((id) => sortedProjects.find((project) => project.id === id)).filter(Boolean),
    [sortedProjects],
  );
  const otherProjects = useMemo(
    () => sortedProjects.filter((project) => !FEATURED_IDS.includes(project.id)),
    [sortedProjects],
  );

  const openProject = useCallback((id) => {
    const index = sortedProjects.findIndex((project) => project.id === id);
    if (index >= 0) setModalIndex(index);
  }, [sortedProjects]);

  const handlePrev = useCallback(() => {
    setModalIndex((current) => current === null ? current : (current - 1 + sortedProjects.length) % sortedProjects.length);
  }, [sortedProjects.length]);

  const handleNext = useCallback(() => {
    setModalIndex((current) => current === null ? current : (current + 1) % sortedProjects.length);
  }, [sortedProjects.length]);

  const renderProjects = () => {
    if (projectsLoading) return <ProjectsSkeleton />;
    if (projectsError) return <p role="alert" className="border-t border-portfolio-border py-16 text-sm text-red-300">Unable to load projects: {projectsError}</p>;

    return (
      <>
        <div>
          {featuredProjects.map((project, index) => (
            <FeaturedProject key={project.id} project={project} position={index} detailsHref={`/work/${CASE_STUDY_SLUGS[project.id]}`} />
          ))}
        </div>

        {otherProjects.length > 0 && (
          <div className="pb-8 pt-16 sm:pt-24">
            <div className="grid gap-5 pb-8 md:grid-cols-[0.7fr_1.3fr] md:items-end">
              <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-portfolio-primary">More / Archive</p>
              <div>
                <h3 className="text-3xl font-bold tracking-[-0.04em] text-portfolio-text sm:text-4xl">Other projects</h3>
                <p className="mt-3 max-w-2xl text-sm leading-7 text-portfolio-muted">Additional interfaces and web applications across commerce, company platforms, dashboards, and multilingual experiences.</p>
              </div>
            </div>
            <div className="grid gap-x-10 md:grid-cols-2 xl:gap-x-16">
              {otherProjects.map((project, index) => (
                <OtherProject key={project.id} project={project} index={index} onDetails={() => openProject(project.id)} />
              ))}
            </div>
          </div>
        )}
      </>
    );
  };

  return (
    <LazyMotion features={domAnimation}>
      <section className="site-container w-full overflow-hidden bg-transparent pb-8 pt-20 sm:pt-24" id="Portofolio">
        <m.header
          initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: shouldReduceMotion ? 0.01 : 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="grid gap-7 pb-12 md:grid-cols-[0.7fr_1.3fr] md:items-end md:pb-16"
        >
          <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-portfolio-primary">02 / Selected Work</p>
          <div>
            <h2 className="max-w-4xl text-[clamp(2.35rem,5.3vw,5rem)] font-bold leading-[0.98] tracking-[-0.052em] text-portfolio-text">
              <span className="block">Selected work.</span>
              <span className="block">Built for <span className="block sm:inline">real use.</span></span>
            </h2>
            <p className="mt-6 max-w-2xl text-sm leading-7 text-portfolio-muted sm:text-base sm:leading-8">A selection of products and web experiences focused on usable interfaces, responsive systems, and maintainable frontend architecture.</p>
          </div>
        </m.header>

        {renderProjects()}

        {modalIndex !== null && (
          <ProjectModal projects={sortedProjects} modalIndex={modalIndex} onClose={() => setModalIndex(null)} onPrev={handlePrev} onNext={handleNext} />
        )}
      </section>
    </LazyMotion>
  );
};

export default Portofolio;
