import { getProject, type Project } from "./projects";

export interface CaseStudy {
  slug: string;
  index: string;
  statement: string;
  role: string;
  metaDescription: string;
  overview: string[];
  contribution: string[];
  implementation: { label: string; title: string; copy: string }[];
  challenges: { title: string; problem: string; approach: string; result: string }[];
  next: string;
}

export const caseStudies: Record<string, CaseStudy> = {
  seazone: {
    slug: "seazone",
    index: "01",
    statement: "One shipment journey — from customs code to delivered — instead of five disconnected tools.",
    role: "Frontend engineer",
    metaDescription:
      "Frontend case study: SeaZone, a logistics platform for shipping services, customs classification, booking, tracking and shipment management.",
    overview: [
      "SeaZone is a logistics platform for international shipping from China to the Arab region. Its scope runs from service discovery, air and sea freight and customs HS code checking, through booking, to tracking and status updates.",
      "A dedicated dashboard extends that journey into shipment management, customer requests and operational visibility.",
    ],
    contribution: [
      "Customer-facing flows for service discovery, customs classification, booking and tracking.",
      "Dashboard views for shipments, status updates, customer requests and workflow control.",
      "Responsive React interfaces connected to API-driven product flows.",
    ],
    implementation: [
      { label: "Interface system", title: "React", copy: "One component system shared between the customer platform and the operations dashboard." },
      { label: "Data flows", title: "API integration", copy: "Shipment information, requests, booking and tracking are modelled as explicit interface states." },
      { label: "Responsive UI", title: "Tailwind CSS", copy: "A token-driven presentation layer that holds up from phone to operations desk." },
    ],
    challenges: [
      {
        title: "A broad shipment journey",
        problem: "The product spans discovery, customs classification, booking and tracking — not one isolated task.",
        approach: "Present those functions as connected stages of a single shipment rather than separate tools.",
        result: "Customers move from understanding a service to managing an active shipment inside one product.",
      },
      {
        title: "Operational visibility",
        problem: "Shipments, changing statuses and customer requests need one clear operational view.",
        approach: "A dedicated dashboard brings shipment management and workflow status together.",
        result: "Operators get a single place to follow logistics workflows and updates.",
      },
    ],
    next: "meiskan",
  },
  meiskan: {
    slug: "meiskan",
    index: "02",
    statement: "Two sides of a marketplace, one coherent workflow — before and after the deal.",
    role: "Frontend engineer",
    metaDescription:
      "Frontend case study: Meiskan, a construction marketplace connecting project owners and contractors through bidding and project workflows.",
    overview: [
      "Meiskan connects construction project owners with contractors. The product supports project posting, bidding, matching, communication and project tracking.",
      "The interface has to serve marketplace discovery and the workflow that continues after an owner and contractor connect.",
    ],
    contribution: [
      "Product flows for project posting, bidding, matching, communication and tracking.",
      "Next.js and React interfaces connected to REST API workflows.",
      "Interface structure for two distinct participants and multiple project states.",
    ],
    implementation: [
      { label: "Application UI", title: "Next.js + React", copy: "The foundation for marketplace discovery and project workflow interfaces." },
      { label: "Product data", title: "REST API integration", copy: "Projects, bids, matches, conversations and tracking flow through typed API boundaries." },
      { label: "Workflow model", title: "Marketplace architecture", copy: "UI state is modelled around owners, contractors, bids and project progression." },
    ],
    challenges: [
      {
        title: "Two participant journeys",
        problem: "Owners and contractors use the same marketplace from opposite positions.",
        approach: "Separate posting and discovery from bidding and matching interactions.",
        result: "Both sides take part in the same bidding workflow without seeing each other's tools.",
      },
      {
        title: "Beyond initial matching",
        problem: "Most marketplaces end at the match; construction work starts there.",
        approach: "Communication and project tracking live alongside the marketplace functions.",
        result: "The product supports the whole project, not just discovery.",
      },
    ],
    next: "pos-dashboard",
  },
  "pos-dashboard": {
    slug: "pos-dashboard",
    index: "03",
    statement: "Dense operational tooling, made navigable in three languages and two directions.",
    role: "Frontend engineer",
    metaDescription:
      "Frontend case study: a multilingual POS dashboard for orders, rentals, catalog data, discounts, packages and statistics.",
    overview: [
      "POS Dashboard is an operations interface for sales, orders, rentals, categories, discounts, packages and business statistics.",
      "It supports Arabic, English and Turkish — RTL and LTR — alongside light and dark themes and data-rich statistics views.",
    ],
    contribution: [
      "Interfaces for orders, refunds, rentals, categories, discounts, packages and statistics.",
      "CRUD management flows and lifecycle controls for operational data.",
      "Direction-aware layouts across Arabic, English and Turkish.",
      "Interactive statistics built on server state and charting.",
    ],
    implementation: [
      { label: "Server state", title: "TanStack Query", copy: "Server state is cached, invalidated and refetched by query keys — not copied into global stores." },
      { label: "Data visualization", title: "Recharts", copy: "Interactive statistics and chart interfaces for business reporting." },
      { label: "Interface foundation", title: "Radix UI + Tailwind CSS 4", copy: "Accessible primitives and a utility layer for dense management views." },
      { label: "Localization", title: "RTL / LTR layouts", copy: "Arabic, English and Turkish with direction-aware presentation." },
    ],
    challenges: [
      {
        title: "Operational density",
        problem: "Orders, rentals, catalog entities, discounts, packages and statistics compete for attention.",
        approach: "Group responsibilities into dedicated management and statistics areas.",
        result: "Tasks stay separated while living inside one dashboard system.",
      },
      {
        title: "Direction-aware localization",
        problem: "Arabic needs RTL while English and Turkish are LTR — in the same product.",
        approach: "Language and direction switching are first-class product capabilities.",
        result: "One dashboard serves all three languages in both directions.",
      },
      {
        title: "Readable statistics",
        problem: "Statistics must stay useful next to day-to-day management tools.",
        approach: "Dedicated chart interfaces in a statistics area built on Recharts.",
        result: "An interactive visual layer for operational reporting.",
      },
    ],
    next: "seazone",
  },
};

export const getCaseStudy = (slug: string | undefined): { study: CaseStudy; project: Project } | undefined => {
  const study = slug ? caseStudies[slug] : undefined;
  const project = getProject(slug);
  return study && project ? { study, project } : undefined;
};
