import { l, type L } from "../i18n/locale";

/**
 * "The Shift" — a general essay on how software engineering changes when code is cheap.
 * Each chapter carries an illustrative weighting of where an engineer's effort goes;
 * the bars are a visual metaphor, deliberately unlabelled with numbers.
 */
export interface Chapter {
  id: string;
  kicker: L;
  title: L;
  body: L;
  /** Relative effort across [typing, specifying, reviewing, deciding]. */
  effort: [number, number, number, number];
}

export const shiftIntro = {
  label: l("The shift", "التحوّل"),
  title: [l("Software engineering,", "هندسة البرمجيات،"), l("after", "بعد"), l("code got cheap.", "أن أصبح الكود رخيصًا.")],
  lede: l(
    "AI did not remove the engineer. It moved the work. A short essay on where the value went — and why it changes what a good frontend engineer looks like.",
    "الذكاء الاصطناعي لم يُلغِ المهندس، بل نقل العمل إلى مكان آخر. مقال قصير عن المكان الذي ذهبت إليه القيمة — ولماذا يغيّر ذلك شكل مهندس الواجهات الجيد.",
  ),
  effortLabel: l("Where an engineer’s effort goes", "أين يذهب جهد المهندس"),
  illustrative: l("illustrative", "توضيحي"),
  effortKeys: [l("Typing code", "كتابة الكود"), l("Specifying intent", "تحديد النية"), l("Reviewing output", "مراجعة المُخرَج"), l("Deciding", "اتخاذ القرار")],
};

export const chapters: Chapter[] = [
  {
    id: "cheap",
    kicker: l("Then", "قبل"),
    title: l("Writing code was the bottleneck.", "كانت كتابة الكود هي عنق الزجاجة."),
    body: l(
      "For decades the scarce resource was hands on keyboards. Velocity meant typing faster, knowing more APIs by heart, and shipping more lines.",
      "لعقود، كان المورد النادر هو الأيدي على لوحات المفاتيح. السرعة كانت تعني كتابة أسرع، وحفظ واجهات برمجية أكثر، وإنتاج أسطر أكثر.",
    ),
    effort: [62, 12, 12, 14],
  },
  {
    id: "abundant",
    kicker: l("Now", "الآن"),
    title: l("Code is abundant. Correct code is not.", "الكود متوفر بكثرة. الكود الصحيح ليس كذلك."),
    body: l(
      "Agents produce a working component in seconds. They also produce plausible, subtly wrong ones just as fast. The cost moved from writing to knowing which is which.",
      "الوكلاء ينتجون مكونًا يعمل في ثوانٍ، وينتجون بالسرعة نفسها مكونات مقنعة لكنها خاطئة بشكل خفي. التكلفة انتقلت من الكتابة إلى معرفة الفرق بينهما.",
    ),
    effort: [26, 22, 30, 22],
  },
  {
    id: "spec",
    kicker: l("So", "لذلك"),
    title: l("Intent became the source code.", "أصبحت النية هي الكود المصدري."),
    body: l(
      "Specs, types and tests are what you hand the machine. Ambiguity used to cost a meeting; now it compounds across every generated file. Precise intent is the new leverage.",
      "المواصفات والأنواع والاختبارات هي ما تسلّمه للآلة. الغموض كان يكلّف اجتماعًا؛ أما الآن فيتضاعف في كل ملف مولَّد. النية الدقيقة هي الرافعة الجديدة.",
    ),
    effort: [16, 38, 24, 22],
  },
  {
    id: "review",
    kicker: l("And", "و"),
    title: l("Reviewing is the new writing.", "المراجعة هي الكتابة الجديدة."),
    body: l(
      "Reading a diff and seeing the missing focus state, the waterfall request, the RTL break, the 80 KB dependency — that is the craft now. Taste you cannot prompt for.",
      "أن تقرأ التغيير فترى حالة التركيز المفقودة، والطلب المتسلسل، والكسر في الاتجاه العربي، والاعتمادية ذات الثمانين كيلوبايت — هذه هي الحرفة الآن. ذوق لا يمكن طلبه بأمر.",
    ),
    effort: [12, 26, 40, 22],
  },
  {
    id: "taste",
    kicker: l("Which means", "وهذا يعني"),
    title: l("Judgement and taste are the moat.", "الحكم الهندسي والذوق هما الحصن."),
    body: l(
      "When anyone can generate an interface, the difference is in the decisions: what to render where, what to leave out, what the user pays in kilobytes and milliseconds.",
      "حين يستطيع أي شخص توليد واجهة، يصبح الفرق في القرارات: ماذا يُعرض وأين، وما الذي يُترك، وكم يدفع المستخدم من كيلوبايتات وأجزاء من الثانية.",
    ),
    effort: [10, 24, 28, 38],
  },
  {
    id: "orchestrate",
    kicker: l("Next", "التالي"),
    title: l("Engineers orchestrate whole systems.", "المهندسون يقودون أنظمة كاملة."),
    body: l(
      "The boundary between frontend, backend and product blurs. The engineer of this decade directs humans and agents, owns outcomes end to end — and is accountable for every line, generated or not.",
      "الحدود بين الواجهة والخلفية والمنتج تذوب. مهندس هذا العقد يقود البشر والوكلاء، ويملك النتيجة من البداية للنهاية — ومسؤول عن كل سطر، مولَّدًا كان أم لا.",
    ),
    effort: [8, 28, 26, 38],
  },
];
