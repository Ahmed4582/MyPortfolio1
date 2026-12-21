import { l, type L } from "../i18n/locale";

/**
 * Long-form project copy, shown only inside the project dialog.
 * Kept apart from `projects.ts` so it ships in the dialog's lazy chunk, not the initial bundle.
 */
export const projectDetails: Record<string, { description: L; features: L[] }> = {
  edfa3ly: {
    description: l(
      "A digital subscriptions service: customers pick a service and plan, choose how it is fulfilled, and follow the order live with Telegram updates and in-order chat. Behind it, an Arabic admin runs orders, manual payments, plans, support tickets, Telegram campaigns and audit logs.",
      "خدمة اشتراكات رقمية: العميل يختار الخدمة والخطة وطريقة التنفيذ، ويتابع طلبه مباشرة مع تحديثات تيليجرام ومحادثة داخل الطلب. وخلفها لوحة إدارة عربية تدير الطلبات والمدفوعات اليدوية والخطط وتذاكر الدعم وحملات تيليجرام وسجل المراجعة.",
    ),
    features: [
      l("Live order workflow from payment to delivery", "مسار طلب مباشر من الدفع حتى التسليم"),
      l("Real-time order and support chat (Socket.IO)", "محادثة طلبات ودعم لحظية (Socket.IO)"),
      l("Manual payments queue and pricing settings", "طابور مدفوعات يدوية وإعدادات التسعير"),
      l("Telegram notifications and campaigns", "إشعارات وحملات تيليجرام"),
    ],
  },
  "seazone-dashboard": {
    description: l(
      "The admin dashboard behind SeaZone: shipments with approval and pricing review, containers and shipment groups, tracking events, customers, support tickets, page content and locales — in Arabic and English, with role-based permissions, Vitest coverage and a Docker deployment.",
      "لوحة الإدارة خلف SeaZone: شحنات بموافقة ومراجعة أسعار، وحاويات ومجموعات شحن، وأحداث تتبع، وعملاء، وتذاكر دعم، ومحتوى صفحات ولغات — بالعربية والإنجليزية، بصلاحيات حسب الدور واختبارات Vitest ونشر عبر Docker.",
    ),
    features: [
      l("Shipments with filters as URL state", "شحنات بفلاتر محفوظة في الرابط"),
      l("Containers, groups and live tracking", "حاويات ومجموعات وتتبع مباشر"),
      l("Role-based permissions on pages and actions", "صلاحيات حسب الدور على الصفحات والأفعال"),
      l("OTP sign-in with token refresh", "تسجيل دخول بـ OTP مع تجديد التوكن"),
    ],
  },
  "sheep-market": {
    description: l(
      "The admin dashboard of a Kuwaiti livestock marketplace app, where sheep and accessories sellers, customers, auctions, live streams, products, reviews, categories and breeds are managed in one Arabic RTL interface.",
      "لوحة إدارة تطبيق سوق مواشي كويتي، تُدار منها حسابات بائعي المواشي والمستلزمات والعملاء والمزادات والبث المباشر والمنتجات والمراجعات والتصنيفات والسلالات في واجهة عربية واحدة من اليمين لليسار.",
    ),
    features: [
      l("Sellers and customers management", "إدارة البائعين والعملاء"),
      l("Auctions and live streams", "المزادات والبث المباشر"),
      l("Products, categories and breeds", "المنتجات والتصنيفات والسلالات"),
      l("Overview with live counts", "نظرة عامة بأرقام مباشرة"),
    ],
  },
  onpoint: {
    description: l(
      "The website of a Kuwaiti technology company covering web, mobile, ERP and AI work, with service and product catalogues, subscriptions, ordering, PayPal checkout and Apple sign-in — in Arabic and English.",
      "موقع شركة تقنية كويتية تعمل في الويب والموبايل وأنظمة ERP والذكاء الاصطناعي، فيه كتالوج خدمات ومنتجات واشتراكات وطلب ودفع عبر PayPal وتسجيل دخول بـ Apple — بالعربية والإنجليزية.",
    ),
    features: [
      l("Arabic and English with next-intl", "عربي وإنجليزي بـ next-intl"),
      l("Services, products and subscriptions", "خدمات ومنتجات واشتراكات"),
      l("Ordering with PayPal checkout", "طلب ودفع عبر PayPal"),
      l("Apple sign-in and customer profile", "تسجيل دخول بـ Apple وملف العميل"),
    ],
  },
  aura: {
    description: l(
      "An e-commerce platform for Saudi merchants in the spirit of Salla and Zid, built at Niram. The live link is a perfume storefront running on it: Arabic, right-to-left, with promotional banners, category browsing, offers, new arrivals, best sellers and a cart.",
      "منصة متاجر إلكترونية للتجار في السعودية على غرار سلة وزد، بُنيت في نيرام. الرابط المباشر متجر عطور يعمل عليها: عربي من اليمين لليسار، ببانرات عروض، وتصفح بالتصنيفات، وخصومات، ووصل حديثًا، والأكثر مبيعًا، وسلة مشتريات.",
    ),
    features: [
      l("RTL storefront for the Saudi market", "متجر RTL للسوق السعودي"),
      l("Promotions and offer banners", "عروض وبانرات خصومات"),
      l("Category and best-seller browsing", "تصفح بالتصنيفات والأكثر مبيعًا"),
      l("Cart and account", "سلة وحساب"),
    ],
  },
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
      "A Kuwaiti team trivia game: players pick themed categories — Gulf series, Kuwaiti landmarks, theatre — answer in turns, and points are scored live on correctness and speed.",
      "لعبة أسئلة كويتية جماعية: الفرق تختار فئات بمواضيع محلية — مسلسلات خليجية، ومعالم الكويت، والمسرح — وتجاوب بالتناوب، والنقاط تُحتسب مباشرة حسب صحة الإجابة وسرعتها.",
    ),
    features: [
      l("Themed category browsing", "تصفح فئات بمواضيع"),
      l("Turn-based team rounds", "جولات جماعية بالتناوب"),
      l("Live scoring on accuracy and speed", "نقاط مباشرة حسب الصحة والسرعة"),
      l("Accounts and game history", "حسابات وسجل ألعاب"),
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
};
