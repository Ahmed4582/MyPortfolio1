export type Domain = "product" | "commerce" | "dashboard" | "brand";

export interface Project {
  slug: string;
  title: string;
  domain: Domain;
  category: string;
  summary: string;
  description: string;
  features: string[];
  stack: string[];
  image: { src: string; width: number; height: number };
  liveUrl?: string;
  /** Only set for repositories that are public. Client work stays private. */
  repoUrl?: string;
  multilingual?: boolean;
  /** Slug of a long-form case study under /work/:slug. */
  caseStudy?: string;
}

export const domains: Record<Domain, string> = {
  product: "Product & SaaS",
  commerce: "Commerce",
  dashboard: "Dashboards",
  brand: "Brand & Corporate",
};

const img = (id: number, width: number, height: number) => ({ src: `/images/projects/p${id}.webp`, width, height });

/** Ordered newest first. The first three are the featured case studies. */
export const projects: Project[] = [
  {
    slug: "seazone",
    title: "SeaZone",
    domain: "product",
    category: "Logistics platform",
    summary: "Booking, customs classification and tracking for international shipping from China to the Arab region.",
    description:
      "A logistics platform covering the full shipment journey — service discovery, air and sea freight, customs HS code checking, booking, live tracking — plus a dashboard for shipments, customer requests and operational workflow.",
    features: [
      "Customs HS code classification flow",
      "Shipment booking and live tracking",
      "Operations dashboard for shipments and requests",
      "API-driven status updates",
    ],
    stack: ["React", "Tailwind CSS", "REST API"],
    image: img(17, 1600, 810),
    liveUrl: "https://www.seazone.org/",
    caseStudy: "seazone",
  },
  {
    slug: "meiskan",
    title: "Meiskan",
    domain: "product",
    category: "Construction marketplace",
    summary: "A two-sided marketplace where project owners and contractors post, bid, match and track work.",
    description:
      "A construction marketplace connecting project owners with contractors through transparent bidding, real-time communication and project workflow management.",
    features: [
      "Project posting and bidding",
      "Contractor ↔ owner matching",
      "Real-time communication",
      "Project tracking after the deal",
    ],
    stack: ["Next.js", "React", "REST API"],
    image: img(15, 1600, 809),
    liveUrl: "https://meiskan.com/",
    caseStudy: "meiskan",
  },
  {
    slug: "pos-dashboard",
    title: "POS Dashboard",
    domain: "dashboard",
    category: "Commerce operations",
    summary: "Dense operational tooling — orders, rentals, catalog, statistics — across Arabic, English and Turkish.",
    description:
      "A point-of-sale dashboard for sales, orders, refunds, rentals, categories, discounts, packages and statistics, with RTL/LTR switching and light/dark themes.",
    features: [
      "Orders with refunds and rental lifecycles",
      "CRUD for categories, discounts and packages",
      "Interactive statistics with charts",
      "Arabic, English and Turkish with RTL/LTR",
    ],
    stack: ["Next.js 15", "React 19", "TypeScript", "TanStack Query", "Radix UI", "Recharts", "Tailwind CSS 4"],
    image: img(11, 1280, 667),
    liveUrl: "https://system-dashboards.vercel.app/statistics",
    multilingual: true,
    caseStudy: "pos-dashboard",
  },
  {
    slug: "event-platform",
    title: "Event Management Platform",
    domain: "product",
    category: "Events + CMS",
    summary: "A fully dynamic event platform driven by an admin CMS — content changes ship without a redeploy.",
    description:
      "An event management system with an admin dashboard that controls content, event creation, registrations and platform updates in real time, without redeployment.",
    features: [
      "Admin CMS for all site content",
      "Dynamic event creation and updates",
      "Registration and booking",
      "Content updates without redeploys",
    ],
    stack: ["Next.js", "React", "REST API"],
    image: img(16, 1600, 843),
    liveUrl: "https://event.mediastation.sa/",
  },
  {
    slug: "seensoal",
    title: "SeenSoal",
    domain: "product",
    category: "Marketing automation SaaS",
    summary: "Campaigns, bulk messaging and multi-channel customer conversations in one SaaS product.",
    description:
      "A SaaS platform for marketing automation and customer communication: campaigns, bulk messages, chatbots, live support and multi-channel interaction management.",
    features: ["Campaign and bulk messaging", "Multi-channel inbox", "Chatbot and live support", "Custom API integrations"],
    stack: ["Next.js", "React", "REST API"],
    image: img(14, 1600, 830),
    liveUrl: "https://seensoal.com/",
  },
  {
    slug: "muro",
    title: "Muro Perfume",
    domain: "commerce",
    category: "Luxury e-commerce",
    summary: "A visually rich storefront for a luxury perfume brand, tuned for fast browsing.",
    description:
      "A high-end e-commerce experience for a luxury perfume brand, with a visually rich interface, smooth navigation and performance-focused product browsing.",
    features: ["Editorial product presentation", "Product listing and browsing", "Responsive across devices", "Performance-focused loading"],
    stack: ["Next.js", "React", "Tailwind CSS"],
    image: img(13, 1600, 831),
    liveUrl: "https://murokw.com/",
  },
  {
    slug: "prime-saas",
    title: "Prime SaaS",
    domain: "product",
    category: "Business SaaS",
    summary: "A clean multi-service SaaS dashboard for managing and automating digital services.",
    description:
      "A SaaS platform that helps businesses manage digital services and automate workflows through a clean, bilingual interface.",
    features: ["Multi-service management", "Dashboard UI", "Arabic-first, bilingual interface", "Responsive layouts"],
    stack: ["Next.js", "React", "Tailwind CSS"],
    image: img(12, 1600, 846),
    liveUrl: "https://prime-saas.com/ar",
    multilingual: true,
  },
  {
    slug: "lewa-al-hawashem",
    title: "Lewa Al-Hawashem",
    domain: "brand",
    category: "Community website",
    summary: "An Arabic RTL site with news, filtered galleries and an interactive map.",
    description:
      "The official website for the Lewa Al-Hawashem clan in Irbid, Jordan — history, news, galleries, contact and geography, built around an Arabic RTL identity.",
    features: ["RTL-first layout", "News search and filtering", "Category-filtered gallery", "Interactive Leaflet map"],
    stack: ["React", "React Router", "Vite", "Tailwind CSS", "React Leaflet"],
    image: img(10, 1280, 591),
    liveUrl: "https://al-hashemi.vercel.app/",
    repoUrl: "https://github.com/Ahmed4582/Al-Hashemi",
    multilingual: true,
  },
  {
    slug: "travel-bank",
    title: "Travel Bank",
    domain: "brand",
    category: "Travel agency",
    summary: "A motion-led, SEO-minded site for a travel and tourism agency.",
    description:
      "A responsive company website for a travel agency showcasing packages, destinations and services with motion-driven sections and SEO-friendly routing.",
    features: ["Package and destination showcase", "Framer Motion sections", "SEO-friendly routing", "Responsive layouts"],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    image: img(8, 1280, 518),
    liveUrl: "https://travel-bank.vercel.app/",
  },
  {
    slug: "caarbon",
    title: "Caarbon",
    domain: "commerce",
    category: "Car rental app",
    summary: "Auth with OTP, cart, wishlist and checkout — bilingual, on a mock API.",
    description:
      "A car rental application with product management, OTP authentication and protected routes, persistent cart, wishlist, checkout and Arabic/English support.",
    features: ["OTP auth with protected routes", "Search, filter and categorize", "Persistent cart and wishlist", "Arabic / English with i18next"],
    stack: ["React", "TypeScript", "Redux Toolkit", "Formik", "Yup", "i18next", "Framer Motion"],
    image: img(7, 1280, 672),
    liveUrl: "https://caarbon.vercel.app/",
    repoUrl: "https://github.com/Ahmed4582/caarbon",
    multilingual: true,
  },
  {
    slug: "rawasi-kristal",
    title: "Rawasi Kristal",
    domain: "brand",
    category: "Interior design studio",
    summary: "A bilingual showcase and blog for an interior design studio, built for search.",
    description:
      "A website for an interior design studio presenting projects, blogs and design ideas in Arabic and English with SEO features.",
    features: ["Project and blog showcase", "Arabic / English i18n", "SEO features", "Responsive layouts"],
    stack: ["React", "TypeScript", "Bootstrap"],
    image: img(6, 1280, 674),
    liveUrl: "https://rawaci-6t4s.vercel.app/",
    multilingual: true,
  },
  {
    slug: "cleano",
    title: "Cleano Dashboard",
    domain: "dashboard",
    category: "Laundry operations",
    summary: "Orders, tracking and analytics for a laundry business on Supabase.",
    description:
      "A dashboard for a laundry service business with authentication, order management and tracking, and business analytics.",
    features: ["Auth and user management", "Order management and tracking", "Business analytics", "Supabase backend"],
    stack: ["React", "Vite", "Tailwind CSS", "Supabase"],
    image: img(5, 1280, 667),
  },
  {
    slug: "icd",
    title: "ICD International",
    domain: "brand",
    category: "Heavy equipment catalog",
    summary: "A bilingual equipment and spare-parts catalog with filtering, galleries and maps.",
    description:
      "An introductory website for a heavy equipment and spare parts company: catalogs with filtering and sorting, detail pages, media galleries, contact with map, and Arabic/English support.",
    features: ["Catalog filtering, sorting and pagination", "Product detail pages", "Image and video gallery", "Arabic / English with i18next"],
    stack: ["React", "Vite", "Tailwind CSS", "React Router", "i18next", "Framer Motion"],
    image: img(4, 1280, 667),
    liveUrl: "https://icd-lyart.vercel.app/",
    multilingual: true,
  },
  {
    slug: "fahad-al-nasser",
    title: "Fahad Al-Nasser Law Firm",
    domain: "brand",
    category: "Legal services",
    summary: "A composed landing site for a Saudi law firm, its services and team.",
    description:
      "A responsive landing website for a Saudi law firm highlighting legal services and team expertise with restrained motion.",
    features: ["Legal services presentation", "Team and firm sections", "Contact flow", "Responsive layouts"],
    stack: ["React", "Tailwind CSS", "Framer Motion", "Vite"],
    image: img(3, 1280, 678),
    liveUrl: "https://elfahdapp.vercel.app/",
  },
  {
    slug: "moraco-shop",
    title: "Moraco Shop",
    domain: "commerce",
    category: "E-commerce",
    summary: "Auth, filters, cart, wishlist and an admin dashboard on Next.js and Supabase.",
    description:
      "An e-commerce platform with authentication, category pages and filtering, cart and wishlist, search, an admin dashboard and multilingual support.",
    features: ["Auth and user management", "Category pages and filtering", "Cart, wishlist and search", "Admin dashboard"],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase", "shadcn/ui"],
    image: img(2, 1280, 670),
    liveUrl: "https://mrocoo-sryia.vercel.app/",
    multilingual: true,
  },
  {
    slug: "onedoor-it",
    title: "OneDoor IT",
    domain: "brand",
    category: "IT company",
    summary: "A company site whose structure carries the brand: services, portfolio and contact.",
    description:
      "A responsive company website for OneDoor IT presenting services, portfolio and contact solutions with shadcn components and motion.",
    features: ["Services and portfolio sections", "shadcn/ui components", "Framer Motion", "SEO-friendly Next.js"],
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

export const archiveFilters: { id: ArchiveFilter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "product", label: domains.product },
  { id: "commerce", label: domains.commerce },
  { id: "dashboard", label: domains.dashboard },
  { id: "brand", label: domains.brand },
  { id: "multilingual", label: "Multilingual / RTL" },
];

export const isArchiveFilter = (value: string | null): value is ArchiveFilter =>
  archiveFilters.some((filter) => filter.id === value);

export const matchesFilter = (project: Project, filter: ArchiveFilter) =>
  filter === "all" ? true : filter === "multilingual" ? Boolean(project.multilingual) : project.domain === filter;
