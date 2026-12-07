import { l, type L } from "../i18n/locale";

/**
 * Long-form project copy, shown only inside the project dialog.
 * Kept apart from `projects.ts` so it ships in the dialog's lazy chunk, not the initial bundle.
 */
export const projectDetails: Record<string, { description: L; features: L[] }> = {
  seazone: {
    description: l(
      "A logistics platform covering the full shipment journey — service discovery, air and sea freight, customs HS code checking, booking, live tracking — plus a dashboard for shipments, customer requests and operational workflow.",
      "منصة لوجستية تغطي رحلة الشحنة كاملة — اكتشاف الخدمات، والشحن الجوي والبحري، والتحقق من أكواد HS الجمركية، والحجز، والتتبع المباشر — مع لوحة تحكم للشحنات وطلبات العملاء وسير العمل التشغيلي.",
    ),
    features: [
      l("Customs HS code classification flow", "مسار تصنيف أكواد HS الجمركية"),
      l("Shipment booking and live tracking", "حجز الشحنات وتتبعها مباشرة"),
      l("Operations dashboard for shipments and requests", "لوحة تشغيل للشحنات والطلبات"),
      l("API-driven status updates", "تحديثات حالة مبنية على API"),
    ],
  },
  meiskan: {
    description: l(
      "A construction marketplace connecting project owners with contractors through transparent bidding, real-time communication and project workflow management.",
      "سوق للمقاولات يربط ملاك المشاريع بالمقاولين عبر مزايدات شفافة وتواصل لحظي وإدارة لسير عمل المشروع.",
    ),
    features: [
      l("Project posting and bidding", "نشر المشاريع والمزايدة عليها"),
      l("Contractor ↔ owner matching", "مطابقة المقاول مع المالك"),
      l("Real-time communication", "تواصل لحظي"),
      l("Project tracking after the deal", "متابعة المشروع بعد الاتفاق"),
    ],
  },
  "pos-dashboard": {
    description: l(
      "A point-of-sale dashboard for sales, orders, refunds, rentals, categories, discounts, packages and statistics, with RTL/LTR switching and light/dark themes.",
      "لوحة تحكم لنقاط البيع تدير المبيعات والطلبات والمرتجعات والإيجارات والتصنيفات والخصومات والباقات والإحصاءات، مع تبديل الاتجاه RTL/LTR والوضعين الفاتح والداكن.",
    ),
    features: [
      l("Orders with refunds and rental lifecycles", "طلبات بمرتجعات ودورة حياة للإيجارات"),
      l("CRUD for categories, discounts and packages", "إدارة كاملة للتصنيفات والخصومات والباقات"),
      l("Interactive statistics with charts", "إحصاءات تفاعلية بالرسوم البيانية"),
      l("Arabic, English and Turkish with RTL/LTR", "عربي وإنجليزي وتركي مع RTL/LTR"),
    ],
  },
  "event-platform": {
    description: l(
      "An event management system with an admin dashboard that controls content, event creation, registrations and platform updates in real time, without redeployment.",
      "نظام لإدارة الفعاليات مع لوحة تحكم تتحكم في المحتوى وإنشاء الفعاليات والتسجيلات وتحديثات المنصة لحظيًا، دون إعادة نشر.",
    ),
    features: [
      l("Admin CMS for all site content", "نظام محتوى لكل محتوى الموقع"),
      l("Dynamic event creation and updates", "إنشاء الفعاليات وتحديثها ديناميكيًا"),
      l("Registration and booking", "التسجيل والحجز"),
      l("Content updates without redeploys", "تحديث المحتوى دون إعادة نشر"),
    ],
  },
  seensoal: {
    description: l(
      "A SaaS platform for marketing automation and customer communication: campaigns, bulk messages, chatbots, live support and multi-channel interaction management.",
      "منصة SaaS لأتمتة التسويق والتواصل مع العملاء: حملات، ورسائل جماعية، وروبوتات محادثة، ودعم مباشر، وإدارة تفاعل متعدد القنوات.",
    ),
    features: [
      l("Campaign and bulk messaging", "الحملات والرسائل الجماعية"),
      l("Multi-channel inbox", "صندوق وارد متعدد القنوات"),
      l("Chatbot and live support", "روبوت محادثة ودعم مباشر"),
      l("Custom API integrations", "تكاملات API مخصصة"),
    ],
  },
  muro: {
    description: l(
      "A high-end e-commerce experience for a luxury perfume brand, with a visually rich interface, smooth navigation and performance-focused product browsing.",
      "تجربة تجارة إلكترونية راقية لعلامة عطور فاخرة، بواجهة غنية بصريًا وتنقل سلس وتصفح منتجات يركز على الأداء.",
    ),
    features: [
      l("Editorial product presentation", "عرض تحريري للمنتجات"),
      l("Product listing and browsing", "قوائم المنتجات وتصفحها"),
      l("Responsive across devices", "متجاوب على كل الأجهزة"),
      l("Performance-focused loading", "تحميل يركز على الأداء"),
    ],
  },
  "prime-saas": {
    description: l(
      "A SaaS platform that helps businesses manage digital services and automate workflows through a clean, bilingual interface.",
      "منصة SaaS تساعد الشركات على إدارة خدماتها الرقمية وأتمتة سير العمل عبر واجهة نظيفة ثنائية اللغة.",
    ),
    features: [
      l("Multi-service management", "إدارة خدمات متعددة"),
      l("Dashboard UI", "واجهة لوحة تحكم"),
      l("Arabic-first, bilingual interface", "واجهة ثنائية اللغة تبدأ بالعربية"),
      l("Responsive layouts", "تخطيطات متجاوبة"),
    ],
  },
  "lewa-al-hawashem": {
    description: l(
      "The official website for the Lewa Al-Hawashem clan in Irbid, Jordan — history, news, galleries, contact and geography, built around an Arabic RTL identity.",
      "الموقع الرسمي لعشيرة لواء الهواشم في إربد بالأردن — التاريخ والأخبار والمعارض والتواصل والجغرافيا، مبني حول هوية عربية من اليمين لليسار.",
    ),
    features: [
      l("RTL-first layout", "تخطيط يبدأ من اليمين"),
      l("News search and filtering", "بحث وتصفية للأخبار"),
      l("Category-filtered gallery", "معرض مصنّف"),
      l("Interactive Leaflet map", "خريطة Leaflet تفاعلية"),
    ],
  },
  "travel-bank": {
    description: l(
      "A responsive company website for a travel agency showcasing packages, destinations and services with motion-driven sections and SEO-friendly routing.",
      "موقع شركة متجاوب لوكالة سفر يعرض الباقات والوجهات والخدمات بأقسام متحركة وتوجيه صديق لمحركات البحث.",
    ),
    features: [
      l("Package and destination showcase", "عرض الباقات والوجهات"),
      l("Framer Motion sections", "أقسام متحركة بـ Framer Motion"),
      l("SEO-friendly routing", "توجيه صديق لمحركات البحث"),
      l("Responsive layouts", "تخطيطات متجاوبة"),
    ],
  },
  caarbon: {
    description: l(
      "A car rental application with product management, OTP authentication and protected routes, persistent cart, wishlist, checkout and Arabic/English support.",
      "تطبيق لتأجير السيارات بإدارة للمنتجات، وتسجيل دخول بـ OTP ومسارات محمية، وسلة محفوظة، ومفضلة، ودفع، ودعم للعربية والإنجليزية.",
    ),
    features: [
      l("OTP auth with protected routes", "مصادقة OTP ومسارات محمية"),
      l("Search, filter and categorize", "بحث وتصفية وتصنيف"),
      l("Persistent cart and wishlist", "سلة ومفضلة محفوظتان"),
      l("Arabic / English with i18next", "عربي وإنجليزي بـ i18next"),
    ],
  },
  "rawasi-kristal": {
    description: l(
      "A website for an interior design studio presenting projects, blogs and design ideas in Arabic and English with SEO features.",
      "موقع لاستوديو تصميم داخلي يعرض المشاريع والمدونات والأفكار بالعربية والإنجليزية مع مزايا تحسين محركات البحث.",
    ),
    features: [l("Project and blog showcase", "عرض المشاريع والمدونة"), l("Arabic / English i18n", "عربي وإنجليزي"), l("SEO features", "مزايا SEO"), l("Responsive layouts", "تخطيطات متجاوبة")],
  },
  cleano: {
    description: l(
      "A dashboard for a laundry service business with authentication, order management and tracking, and business analytics.",
      "لوحة تحكم لنشاط خدمات غسيل تشمل المصادقة وإدارة الطلبات وتتبعها وتحليلات الأعمال.",
    ),
    features: [
      l("Auth and user management", "المصادقة وإدارة المستخدمين"),
      l("Order management and tracking", "إدارة الطلبات وتتبعها"),
      l("Business analytics", "تحليلات الأعمال"),
      l("Supabase backend", "خلفية Supabase"),
    ],
  },
  icd: {
    description: l(
      "An introductory website for a heavy equipment and spare parts company: catalogs with filtering and sorting, detail pages, media galleries, contact with map, and Arabic/English support.",
      "موقع تعريفي لشركة معدات ثقيلة وقطع غيار: كتالوجات بتصفية وترتيب، وصفحات تفاصيل، ومعارض وسائط، وتواصل مع خريطة، ودعم للعربية والإنجليزية.",
    ),
    features: [
      l("Catalog filtering, sorting and pagination", "تصفية الكتالوج وترتيبه وتقسيمه لصفحات"),
      l("Product detail pages", "صفحات تفاصيل المنتجات"),
      l("Image and video gallery", "معرض صور وفيديو"),
      l("Arabic / English with i18next", "عربي وإنجليزي بـ i18next"),
    ],
  },
  "fahad-al-nasser": {
    description: l(
      "A responsive landing website for a Saudi law firm highlighting legal services and team expertise with restrained motion.",
      "موقع تعريفي متجاوب لمكتب محاماة سعودي يبرز الخدمات القانونية وخبرات الفريق بحركة هادئة.",
    ),
    features: [
      l("Legal services presentation", "عرض الخدمات القانونية"),
      l("Team and firm sections", "أقسام الفريق والمكتب"),
      l("Contact flow", "مسار التواصل"),
      l("Responsive layouts", "تخطيطات متجاوبة"),
    ],
  },
  "moraco-shop": {
    description: l(
      "An e-commerce platform with authentication, category pages and filtering, cart and wishlist, search, an admin dashboard and multilingual support.",
      "منصة تجارة إلكترونية بمصادقة وصفحات تصنيفات وتصفية وسلة ومفضلة وبحث ولوحة إدارة ودعم لعدة لغات.",
    ),
    features: [
      l("Auth and user management", "المصادقة وإدارة المستخدمين"),
      l("Category pages and filtering", "صفحات التصنيفات والتصفية"),
      l("Cart, wishlist and search", "السلة والمفضلة والبحث"),
      l("Admin dashboard", "لوحة إدارة"),
    ],
  },
  "onedoor-it": {
    description: l(
      "A responsive company website for OneDoor IT presenting services, portfolio and contact solutions with shadcn components and motion.",
      "موقع متجاوب لشركة OneDoor IT يعرض الخدمات والأعمال وحلول التواصل بمكونات shadcn وحركة مدروسة.",
    ),
    features: [
      l("Services and portfolio sections", "أقسام الخدمات والأعمال"),
      l("shadcn/ui components", "مكونات shadcn/ui"),
      l("Framer Motion", "حركة بـ Framer Motion"),
      l("SEO-friendly Next.js", "Next.js صديق لمحركات البحث"),
    ],
  },
};
