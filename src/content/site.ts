export const SITE_URL = "https://my-portfolio1-jade.vercel.app";

export const profile = {
  name: "Ahmed Naser",
  fullName: "Ahmed Naser Metwally",
  role: "Frontend Engineer",
  location: "Sharkia, Egypt",
  timezone: "UTC+2",
  since: { label: "Nov 2023", iso: "2023-11" },
  email: "an2900234@gmail.com",
  resumeUrl: "https://drive.google.com/file/d/10RVNng_lPuV5UnaWvZ-hMb5BPCkWQrd3/view?usp=sharing",
  github: "https://github.com/Ahmed4582",
  linkedin: "https://www.linkedin.com/in/ahmed-naser-95562140b",
  description:
    "Ahmed Naser is a frontend engineer building product interfaces with React, Next.js and TypeScript — with an AI-augmented, spec-driven delivery workflow.",
} as const;

/** Section ids are the single source of truth for anchors, nav, scroll-spy and the command palette. */
export const sections = [
  { id: "work", label: "Work", index: "01" },
  { id: "approach", label: "Approach", index: "02" },
  { id: "workflow", label: "Workflow", index: "03" },
  { id: "measured", label: "Measured", index: "04" },
  { id: "about", label: "About", index: "05" },
  { id: "contact", label: "Contact", index: "06" },
] as const;

export type SectionId = (typeof sections)[number]["id"] | "top";

export const navSections = sections.filter((section) => section.id !== "measured");

/** Anchors used by earlier versions of the site, kept so old shared links still land correctly. */
export const legacyAnchors: Record<string, SectionId> = {
  Home: "top",
  Portofolio: "work",
  Skills: "about",
  Capabilities: "about",
  Experience: "about",
  About: "about",
  Contact: "contact",
};

export const socialLinks = [
  { label: "GitHub", href: profile.github },
  { label: "LinkedIn", href: profile.linkedin },
  { label: "Email", href: `mailto:${profile.email}` },
] as const;
