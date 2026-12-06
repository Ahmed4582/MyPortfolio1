const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export const scrollToId = (id: string) => {
  const target = id === "top" ? document.body : document.getElementById(id);
  if (!target) return false;
  if (id === "top") window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? "auto" : "smooth" });
  else target.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth" });
  return true;
};
