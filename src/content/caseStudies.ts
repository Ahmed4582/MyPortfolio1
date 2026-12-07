import { l, type L } from "../i18n/locale";
import { getProject, type Project } from "./projects";

export interface CaseStudy {
  slug: string;
  index: string;
  statement: L;
  role: L;
  metaDescription: L;
  overview: L[];
  contribution: L[];
  implementation: { label: L; title: string; copy: L }[];
  challenges: { title: L; problem: L; approach: L; result: L }[];
  next: string;
}

const role = l("Frontend engineer", "مهندس واجهات أمامية");

export const caseStudies: Record<string, CaseStudy> = {
  seazone: {
    slug: "seazone",
    index: "01",
    role,
    statement: l(
      "One shipment journey — from customs code to delivered — instead of five disconnected tools.",
      "رحلة شحنة واحدة — من الكود الجمركي حتى التسليم — بدلًا من خمس أدوات منفصلة.",
    ),
    metaDescription: l(
      "Frontend case study: SeaZone, a logistics platform for shipping services, customs classification, booking, tracking and shipment management.",
      "دراسة حالة واجهات: SeaZone، منصة لوجستية لخدمات الشحن والتصنيف الجمركي والحجز والتتبع وإدارة الشحنات.",
    ),
    overview: [
      l(
        "SeaZone is a logistics platform for international shipping from China to the Arab region. Its scope runs from service discovery, air and sea freight and customs HS code checking, through booking, to tracking and status updates.",
        "SeaZone منصة لوجستية للشحن الدولي من الصين إلى المنطقة العربية. يمتد نطاقها من اكتشاف الخدمات والشحن الجوي والبحري والتحقق من أكواد HS الجمركية، مرورًا بالحجز، وصولًا إلى التتبع وتحديثات الحالة.",
      ),
      l(
        "A dedicated dashboard extends that journey into shipment management, customer requests and operational visibility.",
        "وتمتد الرحلة إلى لوحة تحكم مخصصة لإدارة الشحنات وطلبات العملاء والرؤية التشغيلية.",
      ),
    ],
    contribution: [
      l("Customer-facing flows for service discovery, customs classification, booking and tracking.", "مسارات العميل لاكتشاف الخدمات والتصنيف الجمركي والحجز والتتبع."),
      l("Dashboard views for shipments, status updates, customer requests and workflow control.", "شاشات لوحة التحكم للشحنات وتحديثات الحالة وطلبات العملاء والتحكم في سير العمل."),
      l("Responsive React interfaces connected to API-driven product flows.", "واجهات React متجاوبة متصلة بمسارات منتج مبنية على API."),
    ],
    implementation: [
      { label: l("Interface system", "نظام الواجهة"), title: "React", copy: l("One component system shared between the customer platform and the operations dashboard.", "نظام مكونات واحد مشترك بين منصة العميل ولوحة التشغيل.") },
      { label: l("Data flows", "تدفق البيانات"), title: "API integration", copy: l("Shipment information, requests, booking and tracking are modelled as explicit interface states.", "بيانات الشحنات والطلبات والحجز والتتبع مُنمذجة كحالات واجهة صريحة.") },
      { label: l("Responsive UI", "واجهة متجاوبة"), title: "Tailwind CSS", copy: l("A token-driven presentation layer that holds up from phone to operations desk.", "طبقة عرض مبنية على المتغيرات تصمد من شاشة الهاتف حتى مكتب التشغيل.") },
    ],
    challenges: [
      {
        title: l("A broad shipment journey", "رحلة شحن واسعة"),
        problem: l("The product spans discovery, customs classification, booking and tracking — not one isolated task.", "المنتج يمتد عبر الاكتشاف والتصنيف الجمركي والحجز والتتبع — لا مهمة واحدة معزولة."),
        approach: l("Present those functions as connected stages of a single shipment rather than separate tools.", "عرض هذه الوظائف كمراحل متصلة لشحنة واحدة بدلًا من أدوات منفصلة."),
        result: l("Customers move from understanding a service to managing an active shipment inside one product.", "ينتقل العميل من فهم الخدمة إلى إدارة شحنة فعلية داخل منتج واحد."),
      },
      {
        title: l("Operational visibility", "الرؤية التشغيلية"),
        problem: l("Shipments, changing statuses and customer requests need one clear operational view.", "الشحنات والحالات المتغيرة وطلبات العملاء تحتاج إلى رؤية تشغيلية واحدة واضحة."),
        approach: l("A dedicated dashboard brings shipment management and workflow status together.", "لوحة تحكم مخصصة تجمع إدارة الشحنات وحالة سير العمل."),
        result: l("Operators get a single place to follow logistics workflows and updates.", "يحصل فريق التشغيل على مكان واحد لمتابعة سير العمل اللوجستي وتحديثاته."),
      },
    ],
    next: "meiskan",
  },
  meiskan: {
    slug: "meiskan",
    index: "02",
    role,
    statement: l(
      "Two sides of a marketplace, one coherent workflow — before and after the deal.",
      "طرفان في سوق واحد، وسير عمل متماسك — قبل الاتفاق وبعده.",
    ),
    metaDescription: l(
      "Frontend case study: Meiskan, a construction marketplace connecting project owners and contractors through bidding and project workflows.",
      "دراسة حالة واجهات: ميسكان، سوق مقاولات يربط ملاك المشاريع بالمقاولين عبر المزايدات وسير عمل المشاريع.",
    ),
    overview: [
      l(
        "Meiskan connects construction project owners with contractors. The product supports project posting, bidding, matching, communication and project tracking.",
        "تربط ميسكان ملاك مشاريع البناء بالمقاولين. ويدعم المنتج نشر المشاريع والمزايدة والمطابقة والتواصل ومتابعة المشروع.",
      ),
      l(
        "The interface has to serve marketplace discovery and the workflow that continues after an owner and contractor connect.",
        "وعلى الواجهة أن تخدم الاكتشاف داخل السوق، وسير العمل الذي يستمر بعد أن يلتقي المالك بالمقاول.",
      ),
    ],
    contribution: [
      l("Product flows for project posting, bidding, matching, communication and tracking.", "مسارات المنتج لنشر المشاريع والمزايدة والمطابقة والتواصل والمتابعة."),
      l("Next.js and React interfaces connected to REST API workflows.", "واجهات Next.js وReact متصلة بمسارات REST API."),
      l("Interface structure for two distinct participants and multiple project states.", "هيكل واجهة لطرفين مختلفين وحالات مشروع متعددة."),
    ],
    implementation: [
      { label: l("Application UI", "واجهة التطبيق"), title: "Next.js + React", copy: l("The foundation for marketplace discovery and project workflow interfaces.", "الأساس لواجهات الاكتشاف في السوق وسير عمل المشاريع.") },
      { label: l("Product data", "بيانات المنتج"), title: "REST API integration", copy: l("Projects, bids, matches, conversations and tracking flow through typed API boundaries.", "المشاريع والمزايدات والمطابقات والمحادثات والمتابعة تمر عبر حدود API محددة الأنواع.") },
      { label: l("Workflow model", "نموذج سير العمل"), title: "Marketplace architecture", copy: l("UI state is modelled around owners, contractors, bids and project progression.", "حالة الواجهة مُنمذجة حول الملاك والمقاولين والمزايدات وتقدم المشروع.") },
    ],
    challenges: [
      {
        title: l("Two participant journeys", "رحلتان لطرفين"),
        problem: l("Owners and contractors use the same marketplace from opposite positions.", "المالك والمقاول يستخدمان السوق نفسه من موقعين متقابلين."),
        approach: l("Separate posting and discovery from bidding and matching interactions.", "فصل النشر والاكتشاف عن تفاعلات المزايدة والمطابقة."),
        result: l("Both sides take part in the same bidding workflow without seeing each other’s tools.", "يشارك الطرفان في سير المزايدة نفسه دون أن تتداخل أدوات كل منهما."),
      },
      {
        title: l("Beyond initial matching", "ما بعد المطابقة"),
        problem: l("Most marketplaces end at the match; construction work starts there.", "معظم الأسواق تنتهي عند المطابقة؛ أما المقاولات فتبدأ عندها."),
        approach: l("Communication and project tracking live alongside the marketplace functions.", "التواصل ومتابعة المشروع يعيشان بجوار وظائف السوق."),
        result: l("The product supports the whole project, not just discovery.", "المنتج يدعم المشروع كله، لا الاكتشاف فقط."),
      },
    ],
    next: "pos-dashboard",
  },
  "pos-dashboard": {
    slug: "pos-dashboard",
    index: "03",
    role,
    statement: l(
      "Dense operational tooling, made navigable in three languages and two directions.",
      "أدوات تشغيل كثيفة، أصبح التنقل فيها سهلًا بثلاث لغات وفي اتجاهين.",
    ),
    metaDescription: l(
      "Frontend case study: a multilingual POS dashboard for orders, rentals, catalog data, discounts, packages and statistics.",
      "دراسة حالة واجهات: لوحة نقاط بيع متعددة اللغات للطلبات والإيجارات والكتالوج والخصومات والباقات والإحصاءات.",
    ),
    overview: [
      l(
        "POS Dashboard is an operations interface for sales, orders, rentals, categories, discounts, packages and business statistics.",
        "لوحة نقاط البيع واجهة تشغيل للمبيعات والطلبات والإيجارات والتصنيفات والخصومات والباقات وإحصاءات الأعمال.",
      ),
      l(
        "It supports Arabic, English and Turkish — RTL and LTR — alongside light and dark themes and data-rich statistics views.",
        "وتدعم العربية والإنجليزية والتركية — من اليمين ومن اليسار — مع وضعين فاتح وداكن وشاشات إحصاءات غنية بالبيانات.",
      ),
    ],
    contribution: [
      l("Interfaces for orders, refunds, rentals, categories, discounts, packages and statistics.", "واجهات للطلبات والمرتجعات والإيجارات والتصنيفات والخصومات والباقات والإحصاءات."),
      l("CRUD management flows and lifecycle controls for operational data.", "مسارات إدارة كاملة وتحكم في دورة حياة البيانات التشغيلية."),
      l("Direction-aware layouts across Arabic, English and Turkish.", "تخطيطات واعية بالاتجاه للعربية والإنجليزية والتركية."),
      l("Interactive statistics built on server state and charting.", "إحصاءات تفاعلية مبنية على حالة الخادم والرسوم البيانية."),
    ],
    implementation: [
      { label: l("Server state", "حالة الخادم"), title: "TanStack Query", copy: l("Server state is cached, invalidated and refetched by query keys — not copied into global stores.", "حالة الخادم تُخزَّن وتُبطَل ويُعاد جلبها بمفاتيح الاستعلام — لا تُنسخ إلى مخازن عامة.") },
      { label: l("Data visualization", "تصوير البيانات"), title: "Recharts", copy: l("Interactive statistics and chart interfaces for business reporting.", "إحصاءات ورسوم بيانية تفاعلية لتقارير الأعمال.") },
      { label: l("Interface foundation", "أساس الواجهة"), title: "Radix UI + Tailwind CSS 4", copy: l("Accessible primitives and a utility layer for dense management views.", "مكونات أساسية سهلة الوصول وطبقة أدوات لشاشات الإدارة الكثيفة.") },
      { label: l("Localization", "التوطين"), title: "RTL / LTR", copy: l("Arabic, English and Turkish with direction-aware presentation.", "العربية والإنجليزية والتركية بعرض واعٍ بالاتجاه.") },
    ],
    challenges: [
      {
        title: l("Operational density", "كثافة التشغيل"),
        problem: l("Orders, rentals, catalog entities, discounts, packages and statistics compete for attention.", "الطلبات والإيجارات وعناصر الكتالوج والخصومات والباقات والإحصاءات تتنافس على الانتباه."),
        approach: l("Group responsibilities into dedicated management and statistics areas.", "تجميع المسؤوليات في مناطق إدارة وإحصاءات مخصصة."),
        result: l("Tasks stay separated while living inside one dashboard system.", "تبقى المهام منفصلة وهي تعيش داخل نظام لوحة تحكم واحد."),
      },
      {
        title: l("Direction-aware localization", "توطين واعٍ بالاتجاه"),
        problem: l("Arabic needs RTL while English and Turkish are LTR — in the same product.", "العربية تحتاج RTL والإنجليزية والتركية LTR — في المنتج نفسه."),
        approach: l("Language and direction switching are first-class product capabilities.", "تبديل اللغة والاتجاه قدرة أساسية في المنتج."),
        result: l("One dashboard serves all three languages in both directions.", "لوحة واحدة تخدم اللغات الثلاث في الاتجاهين."),
      },
      {
        title: l("Readable statistics", "إحصاءات مقروءة"),
        problem: l("Statistics must stay useful next to day-to-day management tools.", "يجب أن تبقى الإحصاءات مفيدة بجوار أدوات الإدارة اليومية."),
        approach: l("Dedicated chart interfaces in a statistics area built on Recharts.", "واجهات رسوم مخصصة في منطقة إحصاءات مبنية على Recharts."),
        result: l("An interactive visual layer for operational reporting.", "طبقة بصرية تفاعلية للتقارير التشغيلية."),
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
