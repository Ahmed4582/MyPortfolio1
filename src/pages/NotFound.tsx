import { ArrowLeft } from "lucide-react";
import { Link } from "react-router";
import { usePageMeta } from "../hooks/usePageMeta";

const NotFound = () => {
  usePageMeta({ title: "Page not found — Ahmed Naser", description: "This page does not exist.", path: "/404" });
  return (
    <main id="main" className="container-x flex min-h-[80svh] flex-col justify-center pt-[var(--header)]">
      <p className="eyebrow text-signal">Error 404</p>
      <h1 className="display mt-6 text-[clamp(4rem,16vw,12rem)] uppercase">Lost <span className="accent-serif normal-case text-muted">signal.</span></h1>
      <p className="mt-6 max-w-md text-muted">The page may have moved, or the address is mistyped.</p>
      <div className="mt-10 flex flex-wrap gap-3">
        <Link to="/" className="btn-signal"><ArrowLeft className="h-4 w-4" aria-hidden="true" /> Back home</Link>
        <Link to="/#work" className="btn-ghost">Selected work</Link>
      </div>
    </main>
  );
};

export default NotFound;
