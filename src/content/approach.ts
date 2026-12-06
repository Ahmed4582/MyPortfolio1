export interface Decision {
  id: string;
  title: string;
  context: string;
  decision: string;
  tradeoff: string;
  /** Where the decision is visible on this very site. */
  proof: string;
}

export const decisions: Decision[] = [
  {
    id: "render",
    title: "Rendering follows the content",
    context: "Not every route needs the same strategy. Shareable pages need real HTML; interactive surfaces need the client.",
    decision: "Static by default, prerender what gets shared, hydrate only where interaction pays for itself.",
    tradeoff: "A build step owns metadata instead of the runtime — so content changes require a build.",
    proof: "Every case study ships its own prerendered HTML with correct Open Graph tags.",
  },
  {
    id: "budget",
    title: "Performance is a budget, not a cleanup",
    context: "Bundles grow one reasonable dependency at a time. Nobody notices until users do.",
    decision: "Set a gzip budget for initial JavaScript and fail the build when it is exceeded.",
    tradeoff: "Some libraries are off the table, and heavy features must be split or rebuilt smaller.",
    proof: "The generative hero replaced a ~230 KB WebGL library with a dependency-free canvas.",
  },
  {
    id: "platform",
    title: "Use the platform first",
    context: "Modals, focus management and scroll locking are classic sources of subtle accessibility bugs.",
    decision: "Reach for native primitives — <dialog>, inert, :has() — before custom JavaScript.",
    tradeoff: "Some animation polish is constrained by what the native element allows.",
    proof: "Project details, the command palette and the mobile menu are all native modal dialogs.",
  },
  {
    id: "state",
    title: "State lives where it is owned",
    context: "Copying server data into global stores creates two sources of truth that drift.",
    decision: "Server state in a query cache, UI state local, shareable state in the URL.",
    tradeoff: "URL state needs validation, since anyone can type anything into it.",
    proof: "Archive filters and open projects are URL state — every view here is a link.",
  },
  {
    id: "a11y",
    title: "Accessibility is the baseline",
    context: "Motion, custom widgets and dark UIs are where accessibility quietly breaks.",
    decision: "Keyboard paths, semantic landmarks, reduced-motion fallbacks — verified by tests, not by hope.",
    tradeoff: "Every interactive idea costs more to build properly. It is still the cheaper option.",
    proof: "Reduced motion swaps the hero for a static frame; the tab list here is fully keyboard-driven.",
  },
  {
    id: "tokens",
    title: "Tokens before components",
    context: "Visual consistency does not survive copy-pasted hex values.",
    decision: "Colour, type and spacing live in CSS variables that the utility layer consumes.",
    tradeoff: "An upfront vocabulary has to be designed before the first screen.",
    proof: "The entire identity — canvas included — reads from one set of tokens.",
  },
];
