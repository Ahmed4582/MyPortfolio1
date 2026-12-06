export interface WorkflowStep {
  id: string;
  label: string;
  title: string;
  ai: string;
  me: string;
  artifact: string;
  command: string;
}

export const workflow: WorkflowStep[] = [
  {
    id: "spec",
    label: "Spec",
    title: "Define what done means",
    ai: "Drafts user stories, edge cases and open questions from a short brief.",
    me: "Set the scope, the acceptance criteria and what is explicitly out.",
    artifact: "spec.md",
    command: "/speckit.specify \"portfolio that proves engineering judgement\"",
  },
  {
    id: "plan",
    label: "Plan",
    title: "Choose the architecture",
    ai: "Proposes options for rendering, data and component structure.",
    me: "Pick the trade-offs: render strategy, state boundaries, performance budget.",
    artifact: "plan.md",
    command: "/speckit.plan --stack react,typescript,vite",
  },
  {
    id: "tasks",
    label: "Tasks",
    title: "Sequence by risk",
    ai: "Breaks the plan into ordered, dependency-aware tasks.",
    me: "Reorder so the riskiest assumptions are tested first; cut what does not earn its place.",
    artifact: "tasks.md",
    command: "/speckit.tasks",
  },
  {
    id: "build",
    label: "Build",
    title: "Agents implement, I own the system",
    ai: "Coding agents implement scoped tasks against typed contracts.",
    me: "Own the design tokens and component API; review every diff before it lands.",
    artifact: "typed components",
    command: "claude \"implement T012: native dialog for project details\"",
  },
  {
    id: "verify",
    label: "Verify",
    title: "Gates, not vibes",
    ai: "Writes test cases and runs the checks repeatedly while iterating.",
    me: "Decide what must never break: keyboard flows, reduced motion, the JS budget.",
    artifact: "Playwright + CI",
    command: "npm run check && npm run test:e2e",
  },
  {
    id: "ship",
    label: "Ship",
    title: "Measured on every build",
    ai: "Summarises the change set and drafts the release notes.",
    me: "Final review, then ship — with the numbers published, not promised.",
    artifact: "build-stats.json",
    command: "git push → preview → production",
  },
];
