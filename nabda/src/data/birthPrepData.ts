// Birth preparation data and types
export interface LaborStage {
  id: string;
  stage: number;
  title: string;
  description: string;
  duration: string;
  signs: string[];
  whatToDo: string[];
  breathingTechnique?: {
    name: string;
    description: string;
    steps: string[];
  };
}

export interface HospitalBagItem {
  id: string;
  category: "mother" | "baby" | "partner" | "documents";
  item: string;
  quantity?: string;
  checked: boolean;
  essential: boolean;
}

export interface BirthPlanOption {
  id: string;
  category: string;
  question: string;
  options: string[];
  selected?: string;
}

// Labor stages data
export const laborStages: LaborStage[] = [
  {
    id: "1",
    stage: 1,
    title: "المرحلة الأولى: المخاض المبكر والنشط",
    description:
      "تبدأ هذه المرحلة مع بداية الانقباضات المنتظمة وتنتهي عندما يتسع عنق الرحم بالكامل (10 سم)",
    duration: "8-12 ساعة للولادة الأولى، 4-8 ساعات للولادات اللاحقة",
    signs: [
      "انقباضات منتظمة تزداد قوة وتقارباً",
      "ألم في أسفل الظهر",
      "نزول السدادة المخاطية",
      "نزول ماء الرأس (السائل الأمنيوسي)",
      "اتساع عنق الرحم من 0-10 سم",
    ],
    whatToDo: [
      "ابقي هادئة ومسترخية؛ الخوف يزيد من توتر العضلات والألم.",
      "تحركي وامشي أو استخدمي كرة الولادة (Birth Ball) إذا كنتِ مرتاحة.",
      "اشربي السوائل (ماء، عصير خفيف) لتجنب الجفاف.",
      "استخدمي تقنيات التنفس بانتظام مع كل انقباضة.",
      "استحمي بماء دافئ؛ فهو مسكن طبيعي رائع للآلام.",
      "فرغي مثانتكِ بانتظام لتسهيل نزول رأس الجنين.",
      "اتصلي بالمستشفى عندما تصبح الانقباضات منتظمة (كل 5 دقائق) وتستمر لمدة دقيقة.",
    ],
    breathingTechnique: {
      name: "تنفس بطيء وعميق",
      description: "يساعد على الاسترخاء وتقليل الألم",
      steps: [
        "خذي نفساً عميقاً من الأنف (عد حتى 4)",
        "احبسي النفس لثانيتين",
        "أخرجي الهواء ببطء من الفم (عد حتى 6)",
        "كرري هذا مع كل انقباضة",
      ],
    },
  },
  {
    id: "2",
    stage: 2,
    title: "المرحلة الثانية: الدفع والولادة",
    description: "تبدأ عندما يتسع عنق الرحم بالكامل وتنتهي بولادة الطفل",
    duration: "20 دقيقة إلى 3 ساعات",
    signs: [
      "رغبة قوية في الدفع",
      "ضغط شديد في منطقة الحوض",
      "زيادة في الإفرازات المهبلية",
      "شعور بالحرقة أو التمدد",
    ],
    whatToDo: [
      "اتبعي تعليمات الطبيبة أو القابلة",
      "ادفعي مع كل انقباضة",
      "استريحي بين الانقباضات",
      "استخدمي تقنيات التنفس المناسبة",
      "غيري وضعيتك إذا لزم الأمر",
    ],
    breathingTechnique: {
      name: "تنفس الدفع",
      description: "يساعد على دفع الطفل للخارج بفعالية",
      steps: [
        "خذي نفسين عميقين في بداية الانقباضة",
        "خذي نفساً عميقاً واحبسيه",
        "ادفعي لأسفل لمدة 10 ثوانٍ",
        "أخرجي الهواء وخذي نفساً آخر",
        "كرري الدفع 2-3 مرات مع كل انقباضة",
      ],
    },
  },
  {
    id: "3",
    stage: 3,
    title: "المرحلة الثالثة: خروج المشيمة",
    description: "تبدأ بعد ولادة الطفل مباشرة وتنتهي بخروج المشيمة",
    duration: "5-30 دقيقة",
    signs: ["انقباضات خفيفة", "نزيف مهبلي", "شعور بالضغط"],
    whatToDo: [
      "استرخي واستمتعي بلحظاتك الأولى مع طفلك",
      "قد تحتاجين للدفع بلطف",
      "الطبيبة ستفحص المشيمة للتأكد من اكتمالها",
      "قد تتلقين حقنة لمساعدة الرحم على الانقباض",
    ],
  },
];

// Hospital bag checklist
export const hospitalBagItems: HospitalBagItem[] = [
  // Mother's items
  {
    id: "m1",
    category: "mother",
    item: "بطاقة الهوية وبطاقة التأمين الصحي",
    checked: false,
    essential: true,
  },
  {
    id: "m2",
    category: "mother",
    item: "ملف الحمل والتحاليل الطبية",
    checked: false,
    essential: true,
  },
  {
    id: "m3",
    category: "mother",
    item: "قمصان نوم مريحة (2-3)",
    quantity: "2-3",
    checked: false,
    essential: true,
  },
  {
    id: "m4",
    category: "mother",
    item: "حمالات صدر للرضاعة",
    quantity: "2-3",
    checked: false,
    essential: true,
  },
  {
    id: "m5",
    category: "mother",
    item: "فوط صحية خاصة بالنفاس",
    quantity: "علبة",
    checked: false,
    essential: true,
  },
  {
    id: "m6",
    category: "mother",
    item: "ملابس داخلية قطنية",
    quantity: "3-4",
    checked: false,
    essential: true,
  },
  {
    id: "m7",
    category: "mother",
    item: "شبشب مريح",
    checked: false,
    essential: true,
  },
  {
    id: "m8",
    category: "mother",
    item: "أدوات النظافة الشخصية",
    checked: false,
    essential: true,
  },
  {
    id: "m9",
    category: "mother",
    item: "ملابس للعودة للمنزل",
    checked: false,
    essential: true,
  },
  {
    id: "m10",
    category: "mother",
    item: "وسادة للرضاعة",
    checked: false,
    essential: false,
  },
  {
    id: "m11",
    category: "mother",
    item: "كريم للحلمات",
    checked: false,
    essential: false,
  },
  {
    id: "m12",
    category: "mother",
    item: "شاحن الهاتف",
    checked: false,
    essential: true,
  },

  // Baby's items
  {
    id: "b1",
    category: "baby",
    item: "ملابس للمولود (3-4 قطع)",
    quantity: "3-4",
    checked: false,
    essential: true,
  },
  {
    id: "b2",
    category: "baby",
    item: "حفاضات للمواليد",
    quantity: "علبة صغيرة",
    checked: false,
    essential: true,
  },
  {
    id: "b3",
    category: "baby",
    item: "بطانية خفيفة",
    checked: false,
    essential: true,
  },
  {
    id: "b4",
    category: "baby",
    item: "قبعة صغيرة",
    checked: false,
    essential: true,
  },
  {
    id: "b5",
    category: "baby",
    item: "جوارب صغيرة",
    quantity: "2-3",
    checked: false,
    essential: true,
  },
  {
    id: "b6",
    category: "baby",
    item: "ملابس للعودة للمنزل",
    checked: false,
    essential: true,
  },
  {
    id: "b7",
    category: "baby",
    item: "مناديل مبللة للأطفال",
    checked: false,
    essential: true,
  },
  {
    id: "b8",
    category: "baby",
    item: "كرسي السيارة للأطفال",
    checked: false,
    essential: true,
  },

  // Partner's items
  {
    id: "p1",
    category: "partner",
    item: "وجبات خفيفة ومشروبات",
    checked: false,
    essential: false,
  },
  {
    id: "p2",
    category: "partner",
    item: "ملابس مريحة",
    checked: false,
    essential: false,
  },
  {
    id: "p3",
    category: "partner",
    item: "كاميرا أو هاتف للتصوير",
    checked: false,
    essential: false,
  },

  // Documents
  {
    id: "d1",
    category: "documents",
    item: "خطة الولادة (نسخة مطبوعة)",
    checked: false,
    essential: false,
  },
  {
    id: "d2",
    category: "documents",
    item: "أرقام الطوارئ وعنوان المستشفى",
    checked: false,
    essential: true,
  },
  {
    id: "m13",
    category: "mother",
    item: "رداء حمام (روب) دافئ",
    checked: false,
    essential: false,
  },
  {
    id: "m14",
    category: "mother",
    item: "ربطات شعر ومرطب شفاه",
    checked: false,
    essential: true,
  },
  {
    id: "m15",
    category: "mother",
    item: "سماعات أذن (للموسيقى أو الأذكار)",
    checked: false,
    essential: false,
  },
  {
    id: "b9",
    category: "baby",
    item: "منشفة ناعمة خاصة بالمولود",
    checked: false,
    essential: true,
  },
  {
    id: "b10",
    category: "baby",
    item: "قفازات قطنية (لمنع خدش الوجه)",
    checked: false,
    essential: true,
  },
  {
    id: "p4",
    category: "partner",
    item: "ملابس داخلية وجوارب إضافية",
    checked: false,
    essential: false,
  },
  {
    id: "p5",
    category: "partner",
    item: "عملات نقدية صغيرة للخدمات السريعة",
    checked: false,
    essential: false,
  },
];

// Birth plan questions
export const birthPlanQuestions: BirthPlanOption[] = [
  {
    id: "q1",
    category: "labor",
    question: "من تريدين أن يكون معك أثناء الولادة؟",
    options: ["الزوج فقط", "الزوج والأم", "الأم فقط", "أخرى"],
  },
  {
    id: "q2",
    category: "pain",
    question: "ما هي تفضيلاتك لتخفيف الألم؟",
    options: ["إبرة الظهر", "طرق طبيعية فقط", "سأقرر وقت المخاض", "لا تفضيل"],
  },
  {
    id: "q3",
    category: "delivery",
    question: "ما هي وضعية الولادة المفضلة؟",
    options: ["الاستلقاء على الظهر", "الجلوس", "القرفصاء", "سأقرر وقتها"],
  },
  {
    id: "q4",
    category: "after",
    question: "هل تريدين ملامسة جلد الطفل مباشرة بعد الولادة؟",
    options: ["نعم، فوراً", "بعد تنظيف الطفل", "لا تفضيل"],
  },
  {
    id: "q5",
    category: "feeding",
    question: "ما هي خطتك للرضاعة؟",
    options: ["رضاعة طبيعية", "رضاعة صناعية", "مختلطة", "لم أقرر بعد"],
  },
  {
    id: "q6",
    category: "medic",
    question: "هل تفضلين تجنب شق العجان (Episiotomy) ما لم يكن ضرورياً؟",
    options: ["نعم، أفضل التجنب", "أترك القرار للطبيبة", "لا مانع لدي"],
  },
  {
    id: "q7",
    category: "environment",
    question: "كيف تفضلين إضاءة غرفة الولادة؟",
    options: ["خافتة وهادئة", "إضاءة عادية", "لا تفضيل"],
  },
];

export const postBirthProcedures = [
  {
    id: "pb1",
    title: "اختبار أبغار (APGAR Score)",
    content: "يُجرى في الدقيقة الأولى والخامسة بعد الولادة لتقييم لون الطفل، نبضه، رده فعله، نشاطه وتنفسه. درجة 7-10 تعني أن الطفل بحالة جيدة جداً.",
    emoji: "👶",
  },
  {
    id: "pb2",
    title: "حقنة فيتامين K",
    content: "تُعطى للمولود لمنع حدوث نزيف نادر ولكنه خطير. هي إجراء روتيني وآمن جداً.",
    emoji: "💉",
  },
  {
    id: "pb3",
    title: "قطرات العين",
    content: "تُستخدم لمنع أي التهاب قد ينتقل للطفل أثناء مروره في قناة الولادة.",
    emoji: "💧",
  },
  {
    id: "pb4",
    title: "التلامس المباشر (Skin-to-Skin)",
    content: "وضع الطفل على صدر الأم مباشرة بعد الولادة يساعد في تنظيم حرارته، نبضه، ويبدأ رحلة الرضاعة الطبيعية بنجاح.",
    emoji: "💖",
  },
  {
    id: "pb5",
    title: "تطعيم التهاب الكبد B",
    content: "الجرعة الأولى تُعطى عادة خلال أول 24 ساعة من حياة الطفل.",
    emoji: "🛡️",
  },
];

// Helper functions
export function calculateDaysUntilDue(dueDate: Date): number {
  const today = new Date();
  const due = new Date(dueDate);
  const diffTime = due.getTime() - today.getTime();
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return diffDays;
}

export function calculateWeeksUntilDue(dueDate: Date): number {
  const days = calculateDaysUntilDue(dueDate);
  return Math.floor(days / 7);
}

export function getCountdownMessage(daysLeft: number): string {
  if (daysLeft < 0) {
    return "تأخرت الولادة! اتصلي بطبيبتك";
  } else if (daysLeft === 0) {
    return "اليوم هو موعد الولادة المتوقع!";
  } else if (daysLeft <= 7) {
    return `${daysLeft} أيام فقط!`;
  } else if (daysLeft <= 14) {
    return "أقل من أسبوعين!";
  } else if (daysLeft <= 30) {
    return `${Math.floor(daysLeft / 7)} أسابيع متبقية`;
  } else {
    return `${Math.floor(daysLeft / 7)} أسبوع متبقي`;
  }
}

export function getCheckedItemsCount(items: HospitalBagItem[]): number {
  return items.filter((item) => item.checked).length;
}

export function getEssentialItemsCount(items: HospitalBagItem[]): number {
  return items.filter((item) => item.essential).length;
}

export function getItemsByCategory(
  items: HospitalBagItem[],
  category: HospitalBagItem["category"],
): HospitalBagItem[] {
  return items.filter((item) => item.category === category);
}
