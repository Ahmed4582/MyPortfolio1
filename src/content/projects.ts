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

const img = (name: string, width = 1600, height = 900) => ({ src: `/images/projects/${name}.webp`, width, height });
const same = (name: string) => l(name, name);

/** Ordered newest first. Projects with a caseStudy are featured. */
export const projects: Project[] = [
  {
    slug: "edfa3ly",
    title: l("Edfa3ly", "ادفعلي"),
    domain: "product",
    category: l("Digital subscriptions platform", "منصة اشتراكات رقمية"),
    summary: l(
      "Customers order digital subscriptions and follow them live; operators run orders, payments, support and Telegram from an Arabic admin.",
      "العميل يطلب اشتراكه الرقمي ويتابعه مباشرة، وفريق التشغيل يدير الطلبات والمدفوعات والدعم وتيليجرام من لوحة إدارة عربية.",
    ),
    stack: ["React", "TypeScript", "Vite", "Turborepo", "Tailwind CSS 4", "React Hook Form", "Zod", "Socket.IO", "Docker"],
    image: img("edfa3ly"),
    liveUrl: "https://edf3ly.co/",
    multilingual: true,
    caseStudy: "edfa3ly",
  },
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
    image: img("seazone"),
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
    image: img("meiskan"),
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
    image: img("pos-dashboard"),
    liveUrl: "https://system-dashboards.vercel.app/statistics",
    multilingual: true,
    caseStudy: "pos-dashboard",
  },
  {
    slug: "seazone-dashboard",
    title: l("SeaZone Dashboard", "لوحة تحكم SeaZone"),
    domain: "dashboard",
    category: l("Logistics operations", "عمليات لوجستية"),
    summary: l(
      "The operations side of SeaZone: shipments, containers, approvals, pricing, tracking and support — with role permissions and tests.",
      "الجانب التشغيلي من SeaZone: الشحنات والحاويات والموافقات والأسعار والتتبع والدعم — بصلاحيات حسب الدور واختبارات.",
    ),
    stack: ["React 19", "TypeScript", "Tailwind CSS 4", "TanStack Query", "React Hook Form", "Zod", "Vitest", "Docker"],
    image: img("seazone-dashboard"),
    multilingual: true,
  },
  {
    slug: "onpoint",
    title: l("OnPoint", "أون بوينت"),
    domain: "brand",
    category: l("Technology company, Kuwait", "شركة تقنية في الكويت"),
    summary: l(
      "A bilingual company site with services, products, subscriptions, ordering and PayPal checkout.",
      "موقع شركة ثنائي اللغة فيه الخدمات والمنتجات والاشتراكات والطلب والدفع عبر PayPal.",
    ),
    stack: ["Next.js", "TypeScript", "next-intl", "Tailwind CSS", "Framer Motion", "PayPal"],
    image: img("onpoint"),
    liveUrl: "https://technology.on-point-kw.com/ar",
    multilingual: true,
  },
  {
    slug: "sheep-market",
    title: l("Sheep Market Dashboard", "لوحة سوق الأغنام"),
    domain: "dashboard",
    category: l("Livestock marketplace, Kuwait", "سوق مواشي في الكويت"),
    summary: l(
      "The admin behind a Kuwaiti livestock marketplace app: sellers, customers, auctions, live streams, products and breeds.",
      "لوحة الإدارة خلف تطبيق سوق مواشي كويتي: البائعون والعملاء والمزادات والبث المباشر والمنتجات والسلالات.",
    ),
    stack: ["React", "Vite", "TanStack Query", "shadcn/ui", "Tailwind CSS 4"],
    image: img("sheep-market"),
    multilingual: true,
  },
  {
    slug: "aura",
    title: l("Aura", "أورا"),
    domain: "commerce",
    category: l("E-commerce platform, Saudi Arabia", "منصة متاجر إلكترونية في السعودية"),
    summary: l(
      "An e-commerce platform for Saudi merchants in the spirit of Salla and Zid, shown here through a perfume storefront.",
      "منصة متاجر إلكترونية للتجار في السعودية على غرار سلة وزد، معروضة هنا من خلال متجر عطور.",
    ),
    stack: ["HTML", "CSS", "JavaScript"],
    image: img("aura"),
    liveUrl: "https://b.web-d.online/",
    multilingual: true,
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
    image: img("event-platform", 1600, 843),
    liveUrl: "https://event.mediastation.sa/",
    multilingual: true,
  },
  {
    slug: "seensoal",
    title: l("SeenSoal", "سين سؤال"),
    domain: "product",
    category: l("Trivia game platform", "منصة ألعاب أسئلة"),
    summary: l(
      "A team trivia game for Kuwait and the Gulf: themed categories, turn-based rounds and live scoring.",
      "لعبة أسئلة جماعية للكويت والخليج: فئات بمواضيع محلية، وجولات بالتناوب، ونقاط تُحتسب مباشرة.",
    ),
    stack: ["Next.js", "React", "REST API"],
    image: img("seensoal"),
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
    image: img("muro"),
    liveUrl: "https://murokw.com/",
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
