import { l, type L } from "../i18n/locale";

export interface Decision {
  id: string;
  title: L;
  context: L;
  decision: L;
  tradeoff: L;
  /** Where the decision is visible on this very site. */
  proof: L;
  /** Repo-relative file that implements it. */
  source: string;
}

export const decisions: Decision[] = [
  {
    id: "render",
    title: l("Rendering follows the content", "طريقة العرض تتبع المحتوى"),
    context: l(
      "Not every route needs the same strategy. Shareable pages need real HTML; interactive surfaces need the client.",
      "ليس كل مسار يحتاج الاستراتيجية نفسها. الصفحات القابلة للمشاركة تحتاج HTML حقيقيًا، والأسطح التفاعلية تحتاج المتصفح.",
    ),
    decision: l(
      "Static by default, prerender what gets shared, hydrate only where interaction pays for itself.",
      "ثابت افتراضيًا، وتوليد مسبق لما يُشارَك، وتفعيل التفاعل فقط حيث يستحق تكلفته.",
    ),
    tradeoff: l("A build step owns metadata instead of the runtime — so content changes require a build.", "خطوة البناء تملك البيانات الوصفية بدلًا من وقت التشغيل — فأي تغيير في المحتوى يحتاج بناءً جديدًا."),
    proof: l("Every case study ships prerendered HTML in both languages, with hreflang and Open Graph tags.", "كل دراسة حالة تُنشر كـ HTML مولَّد مسبقًا باللغتين، مع وسوم hreflang وOpen Graph."),
    source: "build/site-plugin.ts",
  },
  {
    id: "budget",
    title: l("Performance is a budget, not a cleanup", "الأداء ميزانية، لا عملية تنظيف"),
    context: l("Bundles grow one reasonable dependency at a time. Nobody notices until users do.", "الحزم تكبر بإضافة معقولة تلو الأخرى، ولا ينتبه أحد حتى يشعر المستخدم."),
    decision: l("Set a gzip budget for initial JavaScript and fail the build when it is exceeded.", "تحديد ميزانية gzip لـ JavaScript الأولي وإفشال البناء عند تجاوزها."),
    tradeoff: l("Some libraries are off the table, and heavy features must be split or rebuilt smaller.", "بعض المكتبات تُستبعد، والمزايا الثقيلة يجب تقسيمها أو إعادة بنائها بحجم أصغر."),
    proof: l("The generative hero replaced a ~230 KB WebGL library with a dependency-free canvas.", "الهوية المولَّدة في الواجهة استبدلت مكتبة WebGL بحجم ~230KB بلوحة canvas بلا اعتماديات."),
    source: "vite.config.ts",
  },
  {
    id: "platform",
    title: l("Use the platform first", "المنصة أولًا"),
    context: l("Modals, focus management and scroll locking are classic sources of subtle accessibility bugs.", "النوافذ المنبثقة وإدارة التركيز وقفل التمرير مصادر كلاسيكية لأخطاء وصول خفية."),
    decision: l("Reach for native primitives — <dialog>, inert, :has(), logical CSS — before custom JavaScript.", "استخدام عناصر المتصفح الأصلية — ‎<dialog>‎ وinert و‎:has()‎ وخصائص CSS المنطقية — قبل كتابة JavaScript مخصص."),
    tradeoff: l("Some animation polish is constrained by what the native element allows.", "بعض لمسات الحركة محدودة بما يسمح به العنصر الأصلي."),
    proof: l("Project details, the command palette and the mobile menu are native modal dialogs.", "تفاصيل المشاريع ولوحة الأوامر وقائمة الهاتف كلها نوافذ ‎<dialog>‎ أصلية."),
    source: "src/components/ui/Dialog.tsx",
  },
  {
    id: "state",
    title: l("State lives where it is owned", "الحالة تعيش حيث تُملك"),
    context: l("Copying server data into global stores creates two sources of truth that drift.", "نسخ بيانات الخادم إلى مخازن عامة يخلق مصدرين للحقيقة يبتعدان مع الوقت."),
    decision: l("Server state in a query cache, UI state local, shareable state in the URL.", "حالة الخادم في ذاكرة الاستعلامات، وحالة الواجهة محلية، والحالة القابلة للمشاركة في الرابط."),
    tradeoff: l("URL state needs validation, since anyone can type anything into it.", "حالة الرابط تحتاج تحققًا، فأي شخص يستطيع كتابة أي شيء فيه."),
    proof: l("Archive filters and open projects are URL state — every view here is a link.", "تصفية الأرشيف والمشروع المفتوح حالة في الرابط — كل شاشة هنا رابط."),
    source: "src/components/work/Work.tsx",
  },
  {
    id: "a11y",
    title: l("Accessibility is the baseline", "سهولة الوصول هي الحد الأدنى"),
    context: l("Motion, custom widgets and dark UIs are where accessibility quietly breaks.", "الحركة والعناصر المخصصة والواجهات الداكنة هي حيث تنكسر سهولة الوصول بصمت."),
    decision: l("Keyboard paths, semantic landmarks, reduced-motion fallbacks — verified by tests, not by hope.", "مسارات لوحة المفاتيح، ومعالم دلالية، وبدائل للحركة المخففة — مُتحقَّق منها بالاختبارات، لا بالأمل."),
    tradeoff: l("Every interactive idea costs more to build properly. It is still the cheaper option.", "كل فكرة تفاعلية تكلّف أكثر لتُبنى بشكل صحيح. ومع ذلك تبقى الخيار الأرخص."),
    proof: l("Reduced motion swaps the hero and the essay for static layouts; the workflow tabs are fully keyboard-driven.", "تقليل الحركة يحوّل الواجهة والمقال إلى تخطيط ثابت؛ وتبويبات سير العمل تعمل بالكامل بلوحة المفاتيح."),
    source: "tests/e2e/home.spec.ts",
  },
  {
    id: "i18n",
    title: l("RTL is a layout, not a patch", "الاتجاه من اليمين تصميم، لا ترقيع"),
    context: l("Bolting Arabic onto an LTR design produces mirrored bugs: wrong arrows, broken spacing, clipped tracking.", "إضافة العربية فوق تصميم إنجليزي تنتج أخطاء معكوسة: أسهم خاطئة ومسافات مكسورة وتباعد أحرف يقطع الكلمات."),
    decision: l("Logical properties everywhere, typed translations, locale in the URL, direction-aware motion.", "خصائص منطقية في كل مكان، وترجمات محددة الأنواع، واللغة في الرابط، وحركة واعية بالاتجاه."),
    tradeoff: l("Every component is designed twice in your head — and a missing translation fails the type-check.", "كل مكوّن يُصمَّم مرتين في ذهنك — والترجمة الناقصة تُفشل فحص الأنواع."),
    proof: l("Switch to العربية: same components, mirrored layout, Arabic typography, even the canvas.", "بدّل إلى English: المكونات نفسها، والتخطيط معكوس، والطباعة مختلفة، وحتى اللوحة المولَّدة."),
    source: "src/i18n/locale.ts",
  },
  {
    id: "tokens",
    title: l("Tokens before components", "المتغيرات قبل المكونات"),
    context: l("Visual consistency does not survive copy-pasted hex values.", "الاتساق البصري لا يصمد أمام ألوان منسوخة ومُلصقة."),
    decision: l("Colour, type and spacing live in CSS variables that the utility layer consumes.", "الألوان والخطوط والمسافات تعيش في متغيرات CSS تستهلكها طبقة الأدوات."),
    tradeoff: l("An upfront vocabulary has to be designed before the first screen.", "يجب تصميم مفردات النظام قبل أول شاشة."),
    proof: l("Try it below — one variable re-themes the entire site, canvas included.", "جرّبها بالأسفل — متغير واحد يعيد تلوين الموقع كله، بما فيه اللوحة."),
    source: "src/styles.css",
  },
];
