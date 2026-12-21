import { l } from "../i18n/locale";

export const SITE_URL = "https://my-portfolio1-jade.vercel.app";
export const REPO_URL = "https://github.com/Ahmed4582/MyPortfolio1";
export const sourceUrl = (file: string) => `${REPO_URL}/blob/main/${file}`;

export const profile = {
  name: l("Ahmed Naser", "أحمد ناصر"),
  fullName: l("Ahmed Naser Metwally", "أحمد ناصر متولي"),
  role: l("Full-Stack Engineer · Frontend-focused", "مهندس Full-Stack · بتركيز على الواجهات الأمامية"),
  location: l("Sharkia, Egypt", "الشرقية، مصر"),
  availability: l("Open to roles · Europe & MENA", "متاح لفرص عمل · أوروبا والشرق الأوسط"),
  timezone: "UTC+2",
  since: { label: l("Nov 2023", "نوفمبر 2023"), iso: "2023-11" },
  email: "an2900234@gmail.com",
  resumeUrl: "https://drive.google.com/file/d/10RVNng_lPuV5UnaWvZ-hMb5BPCkWQrd3/view?usp=sharing",
  github: "https://github.com/Ahmed4582",
  linkedin: "https://www.linkedin.com/in/ahmed-naser-95562140b",
};

export const meta = {
  title: l("Ahmed Naser — Full-Stack Engineer · Frontend-focused", "أحمد ناصر — مهندس Full-Stack · بتركيز على الواجهات الأمامية"),
  description: l(
    "Ahmed Naser is a frontend-focused full-stack engineer building products with React, Next.js and TypeScript — at home across APIs, data and auth, bilingual (EN/AR), RTL-native, with an AI-augmented, spec-driven delivery workflow.",
    "أحمد ناصر مهندس Full-Stack بتركيز على الواجهات الأمامية، يبني منتجات بـ React وNext.js وTypeScript — ويتعامل بثقة مع الـ APIs والبيانات والمصادقة، ثنائية اللغة وتدعم RTL أصلًا، بأسلوب تطوير مدعوم بالذكاء الاصطناعي ويبدأ من المواصفات.",
  ),
};

/** Section ids are the single source of truth for anchors, nav, scroll-spy and the command palette. */
export const sections = [
  { id: "work", label: l("Work", "الأعمال"), index: "01" },
  { id: "shift", label: l("The shift", "التحوّل"), index: "02" },
  { id: "approach", label: l("Approach", "المنهج"), index: "03" },
  { id: "workflow", label: l("Workflow", "سير العمل"), index: "04" },
  { id: "measured", label: l("Measured", "بالأرقام"), index: "05" },
  { id: "about", label: l("About", "نبذة"), index: "06" },
  { id: "contact", label: l("Contact", "تواصل"), index: "07" },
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
  { label: l("GitHub", "GitHub"), href: profile.github },
  { label: l("LinkedIn", "LinkedIn"), href: profile.linkedin },
  { label: l("Email", "البريد"), href: `mailto:${profile.email}` },
] as const;
