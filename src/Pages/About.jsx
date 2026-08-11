import { LazyMotion, domAnimation, m, useReducedMotion } from "framer-motion";

const facts = [
  ["Based in", "Sharkia, Egypt"],
  ["Focus", "Frontend engineering"],
  ["Work", "Independent & collaborative"],
];

const AboutPage = () => {
  const shouldReduceMotion = useReducedMotion();
  const reveal = shouldReduceMotion
    ? { initial: { opacity: 0 }, whileInView: { opacity: 1 } }
    : { initial: { opacity: 0, y: 24 }, whileInView: { opacity: 1, y: 0 } };

  return (
    <LazyMotion features={domAnimation}>
      <section id="About" className="site-container section-spacing overflow-hidden bg-transparent text-portfolio-text">
        <div className="grid gap-10 md:grid-cols-[0.72fr_1.28fr] md:gap-14 lg:gap-20">
          <m.div
            {...reveal}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: shouldReduceMotion ? 0.01 : 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-portfolio-primary">03 / About</p>
            <h2 className="mt-7 max-w-xl text-[clamp(2.6rem,5.5vw,5.2rem)] font-bold leading-[0.98] tracking-[-0.055em]">
              Engineering interfaces that feel simple.
            </h2>
          </m.div>

          <m.div
            {...reveal}
            viewport={{ once: true, amount: 0.28 }}
            transition={{ duration: shouldReduceMotion ? 0.01 : 0.5, delay: shouldReduceMotion ? 0 : 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="md:pt-10"
          >
            <p className="max-w-2xl text-lg leading-9 text-portfolio-text sm:text-xl sm:leading-10">
              I’m a frontend developer focused on turning complex product requirements into clear, responsive, and maintainable web interfaces.
            </p>
            <div className="mt-8 max-w-2xl space-y-5 text-sm leading-7 text-portfolio-muted sm:text-base sm:leading-8">
              <p>
                My work spans dashboards, marketplaces, e-commerce experiences, booking flows, and SaaS products built with React and Next.js.
              </p>
              <p>
                I approach interfaces as engineering systems: reusable components, thoughtful state, API-driven flows, and responsive behavior that remains dependable across devices.
              </p>
            </div>

            <dl className="mt-10 grid gap-x-8 border-t border-portfolio-border sm:grid-cols-3">
              {facts.map(([label, value]) => (
                <div key={label} className="border-b border-portfolio-border py-5 sm:border-b-0">
                  <dt className="font-mono text-[0.65rem] uppercase tracking-[0.16em] text-portfolio-muted">{label}</dt>
                  <dd className="mt-2 text-sm font-semibold text-portfolio-text">{value}</dd>
                </div>
              ))}
            </dl>
          </m.div>
        </div>
      </section>
    </LazyMotion>
  );
};

export default AboutPage;
