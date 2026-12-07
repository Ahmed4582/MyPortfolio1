import { l } from "../i18n/locale";

export const experience = [
  {
    role: l("Frontend Engineer", "مهندس واجهات أمامية"),
    org: l("Freelance & contract", "عمل حر وتعاقدي"),
    period: { from: l("Nov 2023", "نوفمبر 2023"), to: l("Present", "حتى الآن"), iso: "2023-11" },
    points: [
      l(
        "Shipped client products across logistics (SeaZone), construction marketplaces (Meiskan), marketing SaaS (SeenSoal), events and luxury e-commerce.",
        "أطلقت منتجات لعملاء في اللوجستيات (SeaZone)، وأسواق المقاولات (ميسكان)، وSaaS التسويق (سين سؤال)، والفعاليات، والتجارة الإلكترونية الفاخرة.",
      ),
      l(
        "Built multilingual interfaces in Arabic, English and Turkish with direction-aware RTL/LTR layouts.",
        "بنيت واجهات متعددة اللغات بالعربية والإنجليزية والتركية بتخطيطات واعية بالاتجاه RTL/LTR.",
      ),
      l(
        "Integrated REST APIs, authentication flows and server state (TanStack Query) into React and Next.js applications.",
        "دمجت واجهات REST API ومسارات المصادقة وحالة الخادم (TanStack Query) في تطبيقات React وNext.js.",
      ),
      l(
        "Work alongside backend engineers and designers, owning the frontend from component architecture to release.",
        "أعمل مع مهندسي الخلفية والمصممين، وأملك الواجهة الأمامية من معمارية المكونات حتى الإطلاق.",
      ),
    ],
  },
];

export const toolbox = [
  { group: l("Core", "الأساس"), items: ["TypeScript", "React", "Next.js", "JavaScript"] },
  { group: l("Interface", "الواجهة"), items: ["Tailwind CSS", "Radix UI", "shadcn/ui", "Framer Motion", "Canvas 2D"] },
  { group: l("i18n", "التوطين"), items: ["RTL / LTR", "i18next", "Logical CSS", "Arabic typography"] },
  { group: l("Data & state", "البيانات والحالة"), items: ["TanStack Query", "Redux Toolkit", "REST APIs", "Supabase", "Firebase"] },
  { group: l("Quality", "الجودة"), items: ["Playwright", "ESLint", "GitHub Actions", "Vite"] },
  { group: l("AI workflow", "سير عمل AI"), items: ["Claude Code", "Spec Kit", "Agentic coding", "AI code review"] },
];
