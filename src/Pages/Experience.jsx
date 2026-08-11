import { LazyMotion, domAnimation, m, useReducedMotion } from "framer-motion";

const scope = [
  "Built responsive product interfaces across dashboards, marketplaces, e-commerce, booking, and SaaS projects.",
  "Connected frontend applications to REST APIs and data services used by authentication, content, and operational workflows.",
  "Implemented reusable React and Next.js interfaces, including multilingual RTL and LTR experiences.",
];

const Experience = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <LazyMotion features={domAnimation}>
      <section id="Experience" className="site-container section-spacing bg-transparent text-portfolio-text">
        <div className="grid gap-8 pb-12 md:grid-cols-[0.72fr_1.28fr] md:items-end md:gap-14 lg:gap-20">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-portfolio-primary">04 / Experience</p>
          <div>
            <h2 className="text-[clamp(2.6rem,5.4vw,5rem)] font-bold leading-[0.98] tracking-[-0.052em]">Practical work.<br />Production thinking.</h2>
            <p className="mt-6 max-w-2xl text-sm leading-7 text-portfolio-muted sm:text-base sm:leading-8">Independent and collaborative frontend project experience documented through the products in this portfolio.</p>
          </div>
        </div>

        <m.article
          initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: shouldReduceMotion ? 0.01 : 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="relative grid gap-6 border-y border-portfolio-border py-9 md:grid-cols-[0.72fr_1.28fr] md:gap-14 md:py-12 lg:gap-20"
        >
          <m.span
            initial={{ scaleX: shouldReduceMotion ? 1 : 0, opacity: shouldReduceMotion ? 0 : 1 }}
            whileInView={{ scaleX: 1, opacity: 1 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: shouldReduceMotion ? 0.01 : 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="absolute left-0 top-[-1px] h-px w-1/3 origin-left bg-portfolio-primary"
            aria-hidden="true"
          />
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-portfolio-primary">
              Since <time dateTime="2023-11">Nov 2023</time>
            </p>
            <p className="mt-3 text-sm text-portfolio-muted">Independent &amp; collaborative project work</p>
            <p className="mt-1 text-sm text-portfolio-muted">Based in Sharkia, Egypt</p>
          </div>
          <div>
            <h3 className="text-2xl font-bold tracking-[-0.035em] sm:text-3xl">Frontend Project Experience</h3>
            <ul className="mt-6 space-y-4">
              {scope.map((item) => (
                <li key={item} className="flex gap-4 text-sm leading-7 text-portfolio-muted sm:text-base sm:leading-8">
                  <span className="mt-[0.8rem] h-px w-5 shrink-0 bg-portfolio-primary/70" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="mt-7 font-mono text-xs leading-7 text-portfolio-text/75">React · Next.js · TypeScript · Tailwind CSS · REST APIs</p>
          </div>
        </m.article>
      </section>
    </LazyMotion>
  );
};

export default Experience;
