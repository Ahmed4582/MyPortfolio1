import { l, type L } from "../i18n/locale";

export type Domain = "product" | "commerce" | "dashboard" | "brand";

export interface Project {
  slug: string;
  title: L;
  domain: Domain;
  category: L;
  summary: L;
  stack: string[];
  image: { src: string; width: number; height: number };
  liveUrl?: string;
  /** Only set for repositories that are public. Client work stays private. */
  repoUrl?: string;
  multilingual?: boolean;
  /** Slug of a long-form case study under /work/:slug. */
  caseStudy?: string;
}

export const domains: Record<Domain, L> = {
  product: l("Product & SaaS", "منتجات وSaaS"),
  commerce: l("Commerce", "تجارة إلكترونية"),
  dashboard: l("Dashboards", "لوحات تحكم"),
  brand: l("Brand & Corporate", "هوية وشركات"),
};

const img = (id: number, width: number, height: number) => ({ src: `/images/projects/p${id}.webp`, width, height });
const same = (name: string) => l(name, name);

/** Ordered newest first. Projects with a caseStudy are featured. */
export const projects: Project[] = [
  {
    slug: "seazone",
    title: same("SeaZone"),
    domain: "product",
    category: l("Logistics platform", "منصة لوجستية"),
    summary: l(
      "Booking, customs classification and tracking for international shipping from China to the Arab region.",
      "حجز وتصنيف جمركي وتتبّع للشحن الدولي من الصين إلى المنطقة العربية.",
    ),
    stack: ["React", "Tailwind CSS", "REST API"],
    image: img(17, 1600, 810),
    liveUrl: "https://www.seazone.org/",
    multilingual: true,
    caseStudy: "seazone",
  },
  {
    slug: "meiskan",
    title: l("Meiskan", "ميسكان"),
    domain: "product",
    category: l("Construction marketplace", "سوق مقاولات"),
    summary: l(
      "A two-sided marketplace where project owners and contractors post, bid, match and track work.",
      "سوق ثنائي الطرف يربط ملاك المشاريع بالمقاولين: نشر، ومزايدة، ومطابقة، ومتابعة للتنفيذ.",
    ),
    stack: ["Next.js", "React", "REST API"],
    image: img(15, 1600, 809),
    liveUrl: "https://meiskan.com/",
    caseStudy: "meiskan",
  },
  {
    slug: "pos-dashboard",
    title: l("POS Dashboard", "لوحة نقاط البيع"),
    domain: "dashboard",
    category: l("Commerce operations", "عمليات تجارية"),
    summary: l(
      "Dense operational tooling — orders, rentals, catalog, statistics — across Arabic, English and Turkish.",
      "أدوات تشغيل كثيفة — طلبات وإيجارات وكتالوج وإحصاءات — بالعربية والإنجليزية والتركية.",
    ),
    stack: ["Next.js 15", "React 19", "TypeScript", "TanStack Query", "Radix UI", "Recharts", "Tailwind CSS 4"],
    image: img(11, 1280, 667),
    liveUrl: "https://system-dashboards.vercel.app/statistics",
    multilingual: true,
    caseStudy: "pos-dashboard",
  },
  {
    slug: "event-platform",
    title: l("Event Management Platform", "منصة إدارة الفعاليات"),
    domain: "product",
    category: l("Events + CMS", "فعاليات + نظام محتوى"),
    summary: l(
      "A fully dynamic event platform driven by an admin CMS — content changes ship without a redeploy.",
      "منصة فعاليات ديناميكية بالكامل تُدار من نظام محتوى — التعديلات تُنشر دون إعادة نشر الموقع.",
    ),
    stack: ["Next.js", "React", "REST API"],
    image: img(16, 1600, 843),
    liveUrl: "https://event.mediastation.sa/",
    multilingual: true,
  },
  {
    slug: "seensoal",
    title: l("SeenSoal", "سين سؤال"),
    domain: "product",
    category: l("Marketing automation SaaS", "SaaS لأتمتة التسويق"),
    summary: l(
      "Campaigns, bulk messaging and multi-channel customer conversations in one SaaS product.",
      "حملات ورسائل جماعية ومحادثات عملاء متعددة القنوات في منتج SaaS واحد.",
    ),
    stack: ["Next.js", "React", "REST API"],
    image: img(14, 1600, 830),
    liveUrl: "https://seensoal.com/",
    multilingual: true,
  },
  {
    slug: "muro",
    title: l("Muro Perfume", "مورو للعطور"),
    domain: "commerce",
    category: l("Luxury e-commerce", "تجارة إلكترونية فاخرة"),
    summary: l(
      "A visually rich storefront for a luxury perfume brand, tuned for fast browsing.",
      "متجر غني بصريًا لعلامة عطور فاخرة، مضبوط لتصفح سريع.",
    ),
    stack: ["Next.js", "React", "Tailwind CSS"],
    image: img(13, 1600, 831),
    liveUrl: "https://murokw.com/",
  },
  {
    slug: "prime-saas",
    title: l("Prime SaaS", "برايم ساس"),
    domain: "product",
    category: l("Business SaaS", "SaaS للأعمال"),
    summary: l(
      "A clean multi-service SaaS dashboard for managing and automating digital services.",
      "لوحة SaaS نظيفة متعددة الخدمات لإدارة الخدمات الرقمية وأتمتتها.",
    ),
    stack: ["Next.js", "React", "Tailwind CSS"],
    image: img(12, 1600, 846),
    liveUrl: "https://prime-saas.com/ar",
    multilingual: true,
  },
  {
    slug: "lewa-al-hawashem",
    title: l("Lewa Al-Hawashem", "لواء الهواشم"),
    domain: "brand",
    category: l("Community website", "موقع مجتمعي"),
    summary: l("An Arabic RTL site with news, filtered galleries and an interactive map.", "موقع عربي من اليمين لليسار بأخبار ومعارض مصنّفة وخريطة تفاعلية."),
    stack: ["React", "React Router", "Vite", "Tailwind CSS", "React Leaflet"],
    image: img(10, 1280, 591),
    liveUrl: "https://al-hashemi.vercel.app/",
    repoUrl: "https://github.com/Ahmed4582/Al-Hashemi",
    multilingual: true,
  },
  {
    slug: "travel-bank",
    title: l("Travel Bank", "ترافل بنك"),
    domain: "brand",
    category: l("Travel agency", "وكالة سفر"),
    summary: l("A motion-led, SEO-minded site for a travel and tourism agency.", "موقع لوكالة سفر وسياحة يقوده الحركة ويراعي محركات البحث."),
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    image: img(8, 1280, 518),
    liveUrl: "https://travel-bank.vercel.app/",
    multilingual: true,
  },
  {
    slug: "caarbon",
    title: l("Caarbon", "كاربون"),
    domain: "commerce",
    category: l("Car rental app", "تطبيق تأجير سيارات"),
    summary: l("Auth with OTP, cart, wishlist and checkout — bilingual, on a mock API.", "تسجيل دخول بـ OTP وسلة ومفضلة ودفع — ثنائي اللغة على API تجريبي."),
    stack: ["React", "TypeScript", "Redux Toolkit", "Formik", "Yup", "i18next", "Framer Motion"],
    image: img(7, 1280, 672),
    liveUrl: "https://caarbon.vercel.app/",
    repoUrl: "https://github.com/Ahmed4582/caarbon",
    multilingual: true,
  },
  {
    slug: "rawasi-kristal",
    title: l("Rawasi Kristal", "رواسي كريستال"),
    domain: "brand",
    category: l("Interior design studio", "استوديو تصميم داخلي"),
    summary: l("A bilingual showcase and blog for an interior design studio, built for search.", "معرض ومدونة ثنائيا اللغة لاستوديو تصميم داخلي، مبنيان لمحركات البحث."),
    stack: ["React", "TypeScript", "Bootstrap"],
    image: img(6, 1280, 674),
    liveUrl: "https://rawaci-6t4s.vercel.app/",
    multilingual: true,
  },
  {
    slug: "cleano",
    title: l("Cleano Dashboard", "لوحة كلينو"),
    domain: "dashboard",
    category: l("Laundry operations", "تشغيل مغاسل"),
    summary: l("Orders, tracking and analytics for a laundry business on Supabase.", "طلبات وتتبع وتحليلات لنشاط مغاسل على Supabase."),
    stack: ["React", "Vite", "Tailwind CSS", "Supabase"],
    image: img(5, 1280, 667),
  },
  {
    slug: "icd",
    title: l("ICD International", "ICD الدولية"),
    domain: "brand",
    category: l("Heavy equipment catalog", "كتالوج معدات ثقيلة"),
    summary: l("A bilingual equipment and spare-parts catalog with filtering, galleries and maps.", "كتالوج معدات وقطع غيار ثنائي اللغة بتصفية ومعارض وخرائط."),
    stack: ["React", "Vite", "Tailwind CSS", "React Router", "i18next", "Framer Motion"],
    image: img(4, 1280, 667),
    liveUrl: "https://icd-lyart.vercel.app/",
    multilingual: true,
  },
  {
    slug: "fahad-al-nasser",
    title: l("Fahad Al-Nasser Law Firm", "مكتب فهد الناصر للمحاماة"),
    domain: "brand",
    category: l("Legal services", "خدمات قانونية"),
    summary: l("A composed landing site for a Saudi law firm, its services and team.", "موقع تعريفي رصين لمكتب محاماة سعودي وخدماته وفريقه."),
    stack: ["React", "Tailwind CSS", "Framer Motion", "Vite"],
    image: img(3, 1280, 678),
    liveUrl: "https://elfahdapp.vercel.app/",
  },
  {
    slug: "moraco-shop",
    title: l("Moraco Shop", "متجر موراكو"),
    domain: "commerce",
    category: l("E-commerce", "تجارة إلكترونية"),
    summary: l("Auth, filters, cart, wishlist and an admin dashboard on Next.js and Supabase.", "مصادقة وتصفية وسلة ومفضلة ولوحة إدارة على Next.js وSupabase."),
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase", "shadcn/ui"],
    image: img(2, 1280, 670),
    liveUrl: "https://mrocoo-sryia.vercel.app/",
    multilingual: true,
  },
  {
    slug: "onedoor-it",
    title: l("OneDoor IT", "ون دور آي تي"),
    domain: "brand",
    category: l("IT company", "شركة تقنية"),
    summary: l("A company site whose structure carries the brand: services, portfolio and contact.", "موقع شركة يحمل هيكله الهوية: الخدمات والأعمال والتواصل."),
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "shadcn/ui", "Framer Motion"],
    image: img(1, 1280, 664),
    liveUrl: "https://www.onedoorit.com/",
  },
];

export const featuredProjects = projects.filter((project) => project.caseStudy);
export const archiveProjects = projects.filter((project) => !project.caseStudy);

export const getProject = (slug: string | null | undefined) =>
  slug ? projects.find((project) => project.slug === slug) : undefined;

export type ArchiveFilter = Domain | "multilingual" | "all";

export const archiveFilters: { id: ArchiveFilter; label: L }[] = [
  { id: "all", label: l("All", "الكل") },
  { id: "product", label: domains.product },
  { id: "commerce", label: domains.commerce },
  { id: "dashboard", label: domains.dashboard },
  { id: "brand", label: domains.brand },
  { id: "multilingual", label: l("Multilingual / RTL", "متعدد اللغات / RTL") },
];

export const isArchiveFilter = (value: string | null): value is ArchiveFilter =>
  archiveFilters.some((filter) => filter.id === value);

export const matchesFilter = (project: Project, filter: ArchiveFilter) =>
  filter === "all" ? true : filter === "multilingual" ? Boolean(project.multilingual) : project.domain === filter;
