import { memo } from "react";
import PropTypes from "prop-types";
import { ArrowDown, ArrowRight, Download, Github, Linkedin, Mail } from "lucide-react";
import { LazyMotion, domAnimation, m, useReducedMotion } from "framer-motion";
import HeroVisual from "../components/hero/HeroVisual";

const RESUME_URL = "https://drive.google.com/file/d/10RVNng_lPuV5UnaWvZ-hMb5BPCkWQrd3/view?usp=sharing";

const SOCIAL_LINKS = [
  { icon: Github, href: "https://github.com/Ahmed4582", label: "GitHub" },
  { icon: Linkedin, href: "https://www.linkedin.com/in/ahmed-naser-95562140b", label: "LinkedIn" },
  { icon: Mail, href: "mailto:an2900234@gmail.com", label: "Email" },
];

const TECH_STACK = ["React", "Next.js", "TypeScript"];

const SocialLink = ({ icon: Icon, href, label }) => (
  <a
    href={href}
    target={href.startsWith("http") ? "_blank" : undefined}
    rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
    aria-label={label}
    className="group inline-flex items-center gap-2 py-2 text-sm font-medium text-portfolio-muted transition-colors duration-200 hover:text-portfolio-text"
  >
    <Icon className="h-4 w-4 text-portfolio-primary transition-colors" aria-hidden="true" />
    <span>{label}</span>
  </a>
);

SocialLink.propTypes = {
  icon: PropTypes.elementType.isRequired,
  href: PropTypes.string.isRequired,
  label: PropTypes.string.isRequired,
};

const Home = ({ entranceReady = true }) => {
  const shouldReduceMotion = useReducedMotion();

  const motionProps = (delay = 0) => ({
    initial: shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 18 },
    animate: entranceReady ? { opacity: 1, y: 0 } : { opacity: 0, y: shouldReduceMotion ? 0 : 18 },
    transition: { duration: shouldReduceMotion ? 0.01 : 0.55, delay: shouldReduceMotion ? 0 : delay, ease: [0.22, 1, 0.36, 1] },
  });

  return (
    <LazyMotion features={domAnimation}>
      <section
        id="Home"
        className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-transparent pt-20"
      >
        <div className="site-container grid items-center gap-12 py-16 sm:py-20 lg:grid-cols-[minmax(0,1.18fr)_minmax(300px,0.62fr)] lg:gap-20 lg:py-24">
          <div className="min-w-0">
            <m.div {...motionProps(0.05)} className="mb-7 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[0.68rem] font-medium uppercase tracking-[0.16em] text-portfolio-muted sm:text-xs">
              <span className="inline-flex items-center gap-2 text-portfolio-primary">
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-portfolio-primary opacity-40 motion-reduce:hidden" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-portfolio-primary" />
                </span>
                Available for work
              </span>
              <span className="h-px w-5 bg-portfolio-border" aria-hidden="true" />
              <span>Based in Egypt</span>
            </m.div>

            <m.p {...motionProps(0.1)} className="mb-3 font-mono text-xs font-medium uppercase tracking-[0.22em] text-portfolio-muted sm:text-sm">
              Ahmed Naser
            </m.p>

            <h1 className="max-w-4xl text-[clamp(3.35rem,11vw,8.6rem)] font-extrabold uppercase leading-[0.82] tracking-[-0.07em] text-portfolio-text">
              <m.span {...motionProps(0.16)} className="block">Frontend</m.span>
              <m.span {...motionProps(0.21)} className="block text-portfolio-primary">Developer<span className="text-portfolio-secondary">.</span></m.span>
            </h1>

            <m.p {...motionProps(0.27)} className="mt-8 max-w-2xl text-base leading-8 text-portfolio-muted sm:text-lg sm:leading-9">
              I build modern, responsive, scalable, and high-performance web experiences with careful engineering and a sharp eye for interface detail.
            </m.p>

            <m.ul {...motionProps(0.32)} className="mt-7 flex flex-wrap gap-x-5 gap-y-2" aria-label="Core technologies">
              {TECH_STACK.map((tech, index) => (
                <li key={tech} className="flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-[0.14em] text-portfolio-text sm:text-sm">
                  <span className={index === 1 ? "text-portfolio-secondary" : "text-portfolio-primary"} aria-hidden="true">0{index + 1}</span>
                  {tech}
                </li>
              ))}
            </m.ul>

            <m.div {...motionProps(0.37)} className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a href="#Portofolio" className="group inline-flex min-h-12 items-center justify-center gap-3 rounded-md bg-portfolio-primary px-6 py-3 text-sm font-bold text-[#0d1117] transition duration-200 hover:-translate-y-0.5 hover:bg-[#a5d5ce] active:translate-y-0 sm:w-auto">
                Explore My Work
                <ArrowRight className="interactive-arrow h-4 w-4" aria-hidden="true" />
              </a>
              <a href={RESUME_URL} target="_blank" rel="noopener noreferrer" className="group inline-flex min-h-12 items-center justify-center gap-3 rounded-md border border-portfolio-border bg-white/[0.025] px-6 py-3 text-sm font-semibold text-portfolio-text transition duration-200 hover:-translate-y-0.5 hover:border-[rgba(143,199,190,0.36)] hover:bg-portfolio-primary/10 active:translate-y-0 sm:w-auto">
                Download Resume
                <Download className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5" aria-hidden="true" />
              </a>
            </m.div>

            <m.div {...motionProps(0.41)} className="mt-8 flex flex-wrap gap-x-6 gap-y-1 border-t border-portfolio-border pt-5">
              {SOCIAL_LINKS.map((link) => <SocialLink key={link.label} {...link} />)}
            </m.div>
          </div>

          <m.div {...motionProps(0.46)} className="relative mx-auto w-full max-w-[27rem] lg:mx-0 lg:justify-self-end">
            <HeroVisual enabled={entranceReady} />
            <div className="absolute -inset-5 z-[1] border border-portfolio-border opacity-60" aria-hidden="true" />
            <div className="absolute -right-5 -top-5 z-[2] h-24 w-24 border-r border-t border-portfolio-primary/40" aria-hidden="true" />
            <div className="relative z-10 aspect-[4/5] overflow-hidden bg-portfolio-surface">
              <img
                src="/Photo-hero.webp"
                alt="Ahmed Naser Metwally"
                width="900"
                height="900"
                fetchpriority="high"
                loading="eager"
                className="h-full w-full object-cover object-[51%_center] saturate-[0.94] contrast-[1.025]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0d1117]/60 via-transparent to-transparent" aria-hidden="true" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 sm:p-6">
                <div>
                  <p className="font-mono text-[0.65rem] uppercase tracking-[0.2em] text-portfolio-primary">Specializing in</p>
                  <p className="mt-1 text-sm font-semibold text-portfolio-text">Interfaces that perform.</p>
                </div>
                <span className="font-mono text-xs text-portfolio-muted" aria-hidden="true">01 / 01</span>
              </div>
            </div>
          </m.div>
        </div>

        <a href="#Portofolio" aria-label="Scroll to Selected Work" className="group absolute bottom-6 left-1/2 hidden -translate-x-1/2 items-center gap-2 font-mono text-[0.65rem] uppercase tracking-[0.18em] text-portfolio-muted transition-colors hover:text-portfolio-text xl:flex">
          Scroll
          <ArrowDown className="h-3.5 w-3.5 animate-bounce motion-reduce:animate-none" aria-hidden="true" />
        </a>
      </section>
    </LazyMotion>
  );
};

Home.propTypes = {
  entranceReady: PropTypes.bool,
};

export default memo(Home);
