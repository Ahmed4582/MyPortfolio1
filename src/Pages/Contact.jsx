import { ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";
import { LazyMotion, domAnimation, m, useReducedMotion } from "framer-motion";
import ContactForm from "../components/portfolio/ContactForm";

const contactMethods = [
  { label: "Email", value: "an2900234@gmail.com", href: "mailto:an2900234@gmail.com", icon: Mail, external: false },
  { label: "LinkedIn", value: "View profile", href: "https://www.linkedin.com/in/ahmed-naser-95562140b", icon: Linkedin, external: true },
  { label: "GitHub", value: "View profile", href: "https://github.com/Ahmed4582", icon: Github, external: true },
];

const ContactPage = () => {
  const shouldReduceMotion = useReducedMotion();
  const reveal = shouldReduceMotion
    ? { initial: { opacity: 0 }, whileInView: { opacity: 1 } }
    : { initial: { opacity: 0, y: 24 }, whileInView: { opacity: 1, y: 0 } };

  return (
    <LazyMotion features={domAnimation}>
      <section id="Contact" className="site-container pb-[var(--section-space)] pt-[var(--section-space)] text-portfolio-text">
        <div className="grid gap-12 lg:grid-cols-[0.78fr_1.22fr] lg:gap-16 xl:gap-24">
          <m.div {...reveal} viewport={{ once: true, amount: 0.22 }} transition={{ duration: shouldReduceMotion ? 0.01 : 0.55, ease: [0.22, 1, 0.36, 1] }}>
            <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-portfolio-primary">07 / Contact</p>
            <h2 className="mt-7 text-[clamp(3rem,6.2vw,6rem)] font-bold uppercase leading-[0.88] tracking-[-0.06em]">
              Let’s build<br />something useful.
            </h2>
            <p className="mt-7 max-w-lg text-base leading-8 text-portfolio-muted">Have a product, frontend role, or collaboration in mind? Send a message and let’s talk.</p>

            <address className="mt-10 border-t border-portfolio-border not-italic">
              {contactMethods.map(({ label, value, href, icon: Icon, external }) => (
                <a key={label} href={href} target={external ? "_blank" : undefined} rel={external ? "noopener noreferrer" : undefined} className="group flex min-h-16 items-center gap-4 border-b border-portfolio-border py-4 transition-colors hover:border-portfolio-primary/35">
                  <Icon className="h-4 w-4 shrink-0 text-portfolio-primary" aria-hidden="true" />
                  <span className="min-w-0 flex-1"><span className="block font-mono text-[0.62rem] uppercase tracking-[0.15em] text-portfolio-muted">{label}</span><span className="mt-1 block break-all text-sm font-semibold text-portfolio-text sm:break-normal">{value}</span></span>
                  {external && <ArrowUpRight className="h-4 w-4 shrink-0 text-portfolio-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />}
                </a>
              ))}
            </address>
            <p className="mt-5 font-mono text-[0.68rem] uppercase tracking-[0.14em] text-portfolio-muted">Based in Sharkia, Egypt</p>
          </m.div>

          <m.div {...reveal} viewport={{ once: true, amount: 0.15 }} transition={{ duration: shouldReduceMotion ? 0.01 : 0.55, delay: shouldReduceMotion ? 0 : 0.08 }} className="border-t border-portfolio-border pt-8 lg:mt-8 lg:pt-10">
            <div className="mb-8"><h3 className="text-2xl font-bold tracking-[-0.035em] sm:text-3xl">Send a message</h3><p className="mt-3 text-sm leading-7 text-portfolio-muted">All fields are required. Direct email remains available if the form cannot send.</p></div>
            <ContactForm />
          </m.div>
        </div>
      </section>
    </LazyMotion>
  );
};

export default ContactPage;
