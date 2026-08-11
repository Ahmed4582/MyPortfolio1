import { LazyMotion, domAnimation, m, useReducedMotion } from "framer-motion";
import useJsonData from "../hooks/useJsonData";
import { Skeleton } from "../components/ui/Skeleton";

const groups = [
  {
    number: "01",
    title: "Frontend Engineering",
    technologies: ["React", "Next.js", "TypeScript", "JavaScript", "Redux", "Vite"],
    capabilities: ["Reusable component architecture", "Responsive interfaces", "API-driven applications", "State-driven UI"],
  },
  {
    number: "02",
    title: "UI & Experience",
    technologies: ["HTML & CSS", "Tailwind CSS", "Framer Motion"],
    capabilities: ["Semantic interface implementation", "Responsive design systems", "Accessible interaction patterns", "Multilingual RTL and LTR layouts"],
  },
  {
    number: "03",
    title: "Data & Integration",
    technologies: ["Node.js", "Firebase", "Supabase"],
    capabilities: ["REST API integration", "Authentication flows", "Data-driven products", "Content and operational workflows"],
  },
];

const Capabilities = () => {
  const shouldReduceMotion = useReducedMotion();
  const { data: skills, loading, error } = useJsonData("/data/skills.json");
  const skillNames = new Set(skills.map((skill) => skill.name));

  return (
    <LazyMotion features={domAnimation}>
      <section id="Capabilities" className="site-container section-spacing bg-transparent text-portfolio-text">
        <span id="Skills" className="block scroll-mt-20" aria-hidden="true" />
        <div className="grid gap-8 pb-12 md:grid-cols-[0.72fr_1.28fr] md:items-end md:gap-14 lg:gap-20">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-portfolio-primary">05 / Capabilities</p>
          <div>
            <h2 className="text-[clamp(2.6rem,5.4vw,5rem)] font-bold leading-[0.98] tracking-[-0.052em]">What I can build<br />and own.</h2>
            <p className="mt-6 max-w-2xl text-sm leading-7 text-portfolio-muted sm:text-base sm:leading-8">Technology is supporting evidence. The focus is dependable interface systems and complete product flows.</p>
          </div>
        </div>

        {loading ? (
          <div className="grid gap-8 md:grid-cols-3">
            {[0, 1, 2].map((item) => <Skeleton key={item} className="h-72 rounded-none" />)}
          </div>
        ) : error ? (
          <p role="alert" className="border-t border-portfolio-border py-12 text-sm text-red-300">Unable to load capabilities: {error}</p>
        ) : (
          <div className="grid border-t border-portfolio-border md:grid-cols-3">
            {groups.map((group, index) => {
              const technologies = group.technologies.filter((technology) => skillNames.has(technology));
              return (
                <m.article
                  key={group.title}
                  initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.22 }}
                  transition={{ duration: shouldReduceMotion ? 0.01 : 0.45, delay: shouldReduceMotion ? 0 : index * 0.07 }}
                  className="border-b border-portfolio-border py-8 md:border-r md:px-7 md:last:border-r-0 lg:px-9"
                >
                  <p className="font-mono text-[0.68rem] text-portfolio-primary" aria-hidden="true">{group.number}</p>
                  <h3 className="mt-5 text-xl font-bold tracking-[-0.03em] sm:text-2xl">{group.title}</h3>
                  <p className="mt-5 font-mono text-xs leading-7 text-portfolio-text/75">{technologies.join(" · ")}</p>
                  <ul className="mt-7 space-y-3 text-sm leading-6 text-portfolio-muted">
                    {group.capabilities.map((capability) => <li key={capability}>{capability}</li>)}
                  </ul>
                </m.article>
              );
            })}
          </div>
        )}
      </section>
    </LazyMotion>
  );
};

export default Capabilities;
