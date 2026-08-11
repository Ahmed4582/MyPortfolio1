import { useEffect } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Link } from "react-router";
import AnimatedBackground from "../components/Background";

const NotFoundPage = () => {
  useEffect(() => {
    const robots = document.querySelector('meta[name="robots"]');
    const previousContent = robots?.content;
    if (robots) robots.content = "noindex, follow";

    return () => {
      if (robots && previousContent) robots.content = previousContent;
    };
  }, []);

  return <>
    <AnimatedBackground />
    <main className="relative z-10 flex min-h-screen items-center text-portfolio-text">
      <div className="site-container py-20">
        <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-portfolio-primary">Error / 404</p>
        <h1 className="mt-7 text-[clamp(4.5rem,18vw,12rem)] font-extrabold uppercase leading-[0.78] tracking-[-0.07em]">404</h1>
        <h2 className="mt-8 text-2xl font-bold uppercase tracking-[-0.035em] sm:text-4xl">Page not found.</h2>
        <p className="mt-5 max-w-lg text-sm leading-7 text-portfolio-muted sm:text-base">The page may have moved, or the address may be incorrect.</p>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <Link to="/" className="group inline-flex min-h-12 items-center justify-center gap-3 rounded-md bg-portfolio-primary px-6 text-sm font-bold text-[#0d1117] transition hover:-translate-y-0.5 hover:bg-[#a5d5ce]"><ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" aria-hidden="true" />Back to Home</Link>
          <Link to="/#Portofolio" className="group inline-flex min-h-12 items-center justify-center gap-3 rounded-md border border-portfolio-border px-6 text-sm font-semibold text-portfolio-text transition hover:border-portfolio-primary/35">View Selected Work<ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" /></Link>
        </div>
      </div>
    </main>
  </>;
};

export default NotFoundPage;
