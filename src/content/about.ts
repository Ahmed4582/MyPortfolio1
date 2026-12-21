import { l } from "../i18n/locale";

export const experience = [
  {
    role: l("Frontend Developer", "مطوّر واجهات أمامية"),
    org: l("Niram · Saudi Arabia (remote)", "نيرام · السعودية (عن بُعد)"),
    period: { from: l("Aug 2026", "أغسطس 2026"), to: l("Dec 2026", "ديسمبر 2026"), iso: "2026-08" },
    points: [
      l(
        "Built the company’s internal CRM and its admin dashboard.",
        "بنيت نظام CRM الداخلي للشركة ولوحة الإدارة الخاصة به.",
      ),
      l(
        "Worked on Aura, an e-commerce platform for Saudi merchants in the spirit of Salla and Zid.",
        "عملت على أورا، منصة متاجر إلكترونية للتجار في السعودية على غرار سلة وزد.",
      ),
    ],
  },
  {
    role: l("Frontend Developer", "مطوّر واجهات أمامية"),
    org: l("OnPoint · Kuwait (remote)", "أون بوينت · الكويت (عن بُعد)"),
    period: { from: l("Dec 2025", "ديسمبر 2025"), to: l("Jul 2026", "يوليو 2026"), iso: "2025-12" },
    points: [
      l(
        "Developed and maintained enterprise web applications — CRM, ERP and e-commerce — with React and Next.js.",
        "أطوّر وأصون تطبيقات ويب للمؤسسات — أنظمة CRM وERP وتجارة إلكترونية — بـ React وNext.js.",
      ),
      l(
        "Built a contractor–engineer collaboration platform and an employee tracking dashboard with complex workflows and real-time data.",
        "بنيت منصة تعاون بين المقاولين والمهندسين ولوحة متابعة للموظفين بمسارات عمل معقدة وبيانات لحظية.",
      ),
      l(
        "Delivered production e-commerce stores and internal management systems, responsive across devices.",
        "سلّمت متاجر إلكترونية وأنظمة إدارة داخلية جاهزة للإنتاج ومتجاوبة على كل الأجهزة.",
      ),
    ],
  },
  {
    role: l("Frontend Developer", "مطوّر واجهات أمامية"),
    org: l("One Door · Türkiye & Syria (remote)", "ون دور · تركيا وسوريا (عن بُعد)"),
    period: { from: l("Dec 2024", "ديسمبر 2024"), to: l("Nov 2025", "نوفمبر 2025"), iso: "2024-12" },
    points: [
      l(
        "Built a transportation booking app with React and Next.js: search, booking flow and real-time updates.",
        "بنيت تطبيق حجز مواصلات بـ React وNext.js: البحث ومسار الحجز والتحديثات اللحظية.",
      ),
      l(
        "Developed responsive UI components across device sizes, shipping on time inside agile sprints.",
        "طوّرت مكونات واجهة متجاوبة لكل أحجام الشاشات، وسلّمت في مواعيدها ضمن دورات عمل Agile.",
      ),
    ],
  },
  {
    role: l("Frontend Developer Intern", "متدرّب تطوير واجهات أمامية"),
    org: l("All Safe · Egypt (onsite)", "أول سيف · مصر (حضوري)"),
    period: { from: l("May 2024", "مايو 2024"), to: l("Oct 2024", "أكتوبر 2024"), iso: "2024-05" },
    points: [
      l(
        "Contributed to a platform for restaurant and pharmacy chains: payments, reservations, order tracking and reviews.",
        "شاركت في منصة لسلاسل المطاعم والصيدليات: الدفع والحجوزات وتتبع الطلبات والتقييمات.",
      ),
      l(
        "Independently built two production websites — a Saudi real-estate platform and a local business site — from design to deployment.",
        "بنيت وحدي موقعين في الإنتاج — منصة عقارات سعودية وموقع لنشاط محلي — من التصميم حتى النشر.",
      ),
    ],
  },
  {
    role: l("Frontend Engineer", "مهندس واجهات أمامية"),
    org: l("Freelance & contract", "عمل حر وتعاقدي"),
    period: { from: l("Nov 2023", "نوفمبر 2023"), to: l("Present", "حتى الآن"), iso: "2023-11" },
    points: [
      l(
        "Shipped client products across digital subscriptions (Edfa3ly), logistics (SeaZone), construction marketplaces (Meiskan), events, games and luxury e-commerce.",
        "أطلقت منتجات لعملاء في الاشتراكات الرقمية (ادفعلي)، واللوجستيات (SeaZone)، وأسواق المقاولات (ميسكان)، والفعاليات، والألعاب، والتجارة الإلكترونية الفاخرة.",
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
