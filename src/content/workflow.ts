import { l, type L } from "../i18n/locale";

export interface WorkflowStep {
  id: string;
  label: L;
  title: L;
  ai: L;
  me: L;
  artifact: string;
  command: string;
}

export const workflow: WorkflowStep[] = [
  {
    id: "spec",
    label: l("Spec", "المواصفات"),
    title: l("Define what done means", "تعريف معنى «انتهى»"),
    ai: l("Drafts user stories, edge cases and open questions from a short brief.", "يصوغ قصص المستخدم والحالات الحدّية والأسئلة المفتوحة من وصف قصير."),
    me: l("Set the scope, the acceptance criteria and what is explicitly out.", "أحدد النطاق ومعايير القبول وما هو خارج النطاق صراحةً."),
    artifact: "spec.md",
    command: "/speckit.specify \"portfolio that proves engineering judgement\"",
  },
  {
    id: "plan",
    label: l("Plan", "الخطة"),
    title: l("Choose the architecture", "اختيار المعمارية"),
    ai: l("Proposes options for rendering, data and component structure.", "يقترح خيارات للعرض والبيانات وهيكل المكونات."),
    me: l("Pick the trade-offs: render strategy, state boundaries, performance budget.", "أختار المفاضلات: استراتيجية العرض وحدود الحالة وميزانية الأداء."),
    artifact: "plan.md",
    command: "/speckit.plan --stack react,typescript,vite",
  },
  {
    id: "tasks",
    label: l("Tasks", "المهام"),
    title: l("Sequence by risk", "الترتيب حسب المخاطرة"),
    ai: l("Breaks the plan into ordered, dependency-aware tasks.", "يقسّم الخطة إلى مهام مرتبة تراعي الاعتماديات."),
    me: l("Reorder so the riskiest assumptions are tested first; cut what does not earn its place.", "أعيد الترتيب لاختبار أخطر الافتراضات أولًا، وأحذف ما لا يستحق مكانه."),
    artifact: "tasks.md",
    command: "/speckit.tasks",
  },
  {
    id: "build",
    label: l("Build", "البناء"),
    title: l("Agents implement, I own the system", "الوكلاء ينفّذون، وأنا أملك النظام"),
    ai: l("Coding agents implement scoped tasks against typed contracts.", "وكلاء البرمجة ينفذون مهام محددة النطاق وفق عقود محددة الأنواع."),
    me: l("Own the design tokens and component API; review every diff before it lands.", "أملك متغيرات التصميم وواجهة المكونات، وأراجع كل تغيير قبل دمجه."),
    artifact: "typed components",
    command: "claude \"implement T012: native dialog for project details\"",
  },
  {
    id: "verify",
    label: l("Verify", "التحقق"),
    title: l("Gates, not vibes", "بوابات، لا انطباعات"),
    ai: l("Writes test cases and runs the checks repeatedly while iterating.", "يكتب حالات الاختبار ويشغّل الفحوص مرارًا أثناء التطوير."),
    me: l("Decide what must never break: keyboard flows, reduced motion, RTL, the JS budget.", "أقرر ما يجب ألا ينكسر أبدًا: التنقل بلوحة المفاتيح، والحركة المخففة، والاتجاه RTL، وميزانية JS."),
    artifact: "Playwright + CI",
    command: "npm run check && npm run test:e2e",
  },
  {
    id: "ship",
    label: l("Ship", "الإطلاق"),
    title: l("Measured on every build", "مقيس في كل بناء"),
    ai: l("Summarises the change set and drafts the release notes.", "يلخّص التغييرات ويصوغ ملاحظات الإصدار."),
    me: l("Final review, then ship — with the numbers published, not promised.", "مراجعة أخيرة ثم إطلاق — والأرقام منشورة لا موعودة."),
    artifact: "build-stats.json",
    command: "git push → preview → production",
  },
];
