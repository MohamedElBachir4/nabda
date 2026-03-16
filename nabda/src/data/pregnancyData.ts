export interface WeeklyData {
  week: number;
  fruit: string;
  fruitEmoji: string;
  sizeDescription: string;
  length: string;
  weight: string;
  babyMessage: string;
  tipOfDay: string;
  // New details for 4 tabs
  developments: string[];
  nutritionTips: string[];
  exerciseTips: string[];
  motherSymptoms: {
    icon: string;
    title: string;
    description: string;
    relief: string;
    isWarning?: boolean;
  }[];
}

export interface DangerSign {
  id: string;
  icon: string;
  title: string;
  description: string;
  action: "call" | "hospital" | "log";
  actionText: string;
}

export const DANGER_SIGNS: DangerSign[] = [
  {
    id: "bleeding",
    icon: "🩸",
    title: "نزيف مهبلي",
    description: "أي نزيف أثناء الحمل يحتاج لتقييم طبي فوري.",
    action: "hospital",
    actionText: "اذهبي للمستشفى فورًا",
  },
  {
    id: "pain",
    icon: "💢",
    title: "ألم شديد في البطن",
    description: "ألم حاد ومستمر في البطن أو الحوض.",
    action: "call",
    actionText: "اتصلي بالطبيبة الآن",
  },
  {
    id: "fever",
    icon: "🤒",
    title: "حمى عالية",
    description: "حرارة أعلى من 38 درجة مئوية.",
    action: "log",
    actionText: "سجلي قياس الحرارة",
  },
  {
    id: "vision",
    icon: "👁️",
    title: "تغيرات في الرؤية",
    description: "زغللة في العين أو رؤية بقع سوداء.",
    action: "hospital",
    actionText: "اذهبي للمستشفى",
  },
];

export const PREGNANCY_DATA: Record<number, WeeklyData> = {
  1: {
    week: 1,
    fruit: "بذرة صغيرة",
    fruitEmoji: "🌱",
    sizeDescription: "تقريبًا غير مرئية",
    length: "0.1 سم",
    weight: "0 غ",
    babyMessage: "أنا أستعد للرحلة الطويلة! شكرًا لأنكِ تعتنين بنفسكِ.",
    tipOfDay: "ابدئي بتناول حمض الفوليك يوميًا لضمان نمو صحي للجهاز العصبي.",
    developments: [
      "بداية تكوين الجنين وانقسام الخلايا بسرعة",
      "تحضير بطانة الرحم لاستقبال البويضة",
      "تغيرات هرمونية طفيفة تبدأ في الحدوث",
    ],
    nutritionTips: ["تناولي حمض الفوليك (400 ميكروغرام)", "اشربي الكثير من الماء"],
    exerciseTips: ["المشي الخفيف لمدة 20 دقيقة", "تمارين التمدد"],
    motherSymptoms: [
      {
        icon: "😴",
        title: "التعب والإرهاق",
        description: "شعور بالخمول بسبب التغيرات الهرمونية المبكرة.",
        relief: "احصلي على قسط كافٍ من النوم والراحة.",
      },
    ],
  },
  12: {
    week: 12,
    fruit: "ليمونة",
    fruitEmoji: "🍋",
    sizeDescription: "بحجم حبة الليمون الصغيرة",
    length: "5.4 سم",
    weight: "14 غ",
    babyMessage: "مرحبًا ماما! بدأت أتحرك الآن، هل تشعرين بي؟ سأصبح أقوى قريبًا.",
    tipOfDay: "مارسي تمارين التنفس العميق يوميًا لتقليل مستويات التوتر.",
    developments: [
      "اكتمال تكوين الأصابع والأظافر",
      "بدء الكلى في إنتاج البول",
      "تحرك الطفل بشكل بسيط (قد لا تشعرين به بعد)",
      "تطور تعابير الوجه الأولية",
    ],
    nutritionTips: ["أضيفي الأطعمة الغنية بالكالسيوم", "تناولي وجبات صغيرة متكررة"],
    exerciseTips: ["اليوغا للحوامل", "المشي لمدة 30 دقيقة"],
    motherSymptoms: [
      {
        icon: "🤢",
        title: "الغثيان",
        description: "يصل للذروة ويبدأ عادة بالتحسن بعد هذا الأسبوع.",
        relief: "تناولي البسكويت الجاف في الصباح.",
      },
      {
        icon: "😵‍💫",
        title: "الصداع",
        description: "بسبب زيادة حجم الدم وتغير الهرمونات.",
        relief: "اشربي السوائل واجلسي في غرفة هادئة.",
      },
    ],
  },
  22: {
    week: 22,
    fruit: "بابايا",
    fruitEmoji: "🥭",
    sizeDescription: "بحجم حبة البابايا",
    length: "28 سم",
    weight: "430 غ",
    babyMessage: "أسمع صوتكِ الآن بوضوح! دقات قلبكِ هي أجمل موسيقى بالنسبة لي.",
    tipOfDay: "اشربي الكثير من الماء (8-10 أكواب) لتجنب الإمساك وتورم القدمين.",
    developments: [
      "تطور حاسة السمع بشكل كامل",
      "بدء تكوين براعم التذوق",
      "نمو الحواجب والرموش",
      "الجنين ينام ويستيقظ في دورات منتظمة",
    ],
    nutritionTips: ["زيادة تناول الحديد (السبانخ، اللحوم)", "تجنب السكريات المفرطة"],
    exerciseTips: ["السباحة (ممتازة لتخفيف الوزن)", "تمارين الحوض (كيجل)"],
    motherSymptoms: [
      {
        icon: "🤰",
        title: "ألم الظهر",
        description: "بسبب تغير مركز الثقل في جسمكِ.",
        relief: "استخدمي وسادة حمل عند النوم وارتدي أحذية مريحة.",
      },
      {
        icon: "🦶",
        title: "تورم القدمين",
        description: "احتباس السوائل الشائع في الثلث الثاني.",
        relief: "ارفعي قدميكِ عند الجلوس وتجنبي الوقوف الطويل.",
      },
    ],
  },
  28: {
    week: 28,
    fruit: "باذنجان",
    fruitEmoji: "🍆",
    sizeDescription: "بحجم حبة الباذنجان",
    length: "38 سم",
    weight: "1 كغ",
    babyMessage: "بدأت أفتح عينيّ الآن! أنا متحمس جدًا لرؤية وجهكِ الجميل.",
    tipOfDay: "راقبي حركة الجنين بشكل يومي، وتواصلي مع طبيبتكِ عند أي قلق.",
    developments: [
      "بدء فتح وإغلاق العينين",
      "تطور الرئتين للتمكن من التنفس لاحقًا",
      "زيادة سريعة في وزن الدماغ",
    ],
    nutritionTips: ["الأطعمة الغنية بالأوميغا 3", "الحبوب الكاملة والألياف"],
    exerciseTips: ["المشي المنتظم", "تمارين الاسترخاء والتأمل"],
    motherSymptoms: [
      {
        icon: "🔥",
        title: "حموضة المعدة",
        description: "بسبب ضغط الرحم على المعدة.",
        relief: "تناولي وجبات صغيرة وتجنبي الاستلقاء بعد الأكل مباشرة.",
      },
    ],
  },
  40: {
    week: 40,
    fruit: "بطيخة صغبرة",
    fruitEmoji: "🍉",
    sizeDescription: "بحجم البطيخة الصغيرة",
    length: "51 سم",
    weight: "3.4 كغ",
    babyMessage: "أنا مستعد تمامًا! انتظري لقائي في أي لحظة، أحبكِ جدًا.",
    tipOfDay: "جهزي حقيبة المستشفى وتأكدي من وجود كل المستلزمات الضرورية.",
    developments: [
      "اكتمال نمو جميع الأعضاء",
      "وضعية الرأس للأسفل استعدادًا للخروج",
      "الجنين يمتلك طبقة دهنية تحافظ على حرارته",
    ],
    nutritionTips: ["التمر (يساعد في تسهيل الطلق)", "وجبات خفيفة سهلة الهضم"],
    exerciseTips: ["تمرين القرفصاء (بمساعدة)", "المشي لتحفيز المخاض"],
    motherSymptoms: [
      {
        icon: "⚡",
        title: "تقلصات براكستون هيكس",
        description: "تقلصات تدريبية للرحم تزداد شدتها.",
        relief: "غيري وضعيتكِ، اشربي الماء، وراقبي التوقيت.",
      },
    ],
  },
};

export function getWeeklyData(week: number): WeeklyData {
  const keys = Object.keys(PREGNANCY_DATA).map(Number).sort((a, b) => a - b);
  let closest = keys[0];
  for (const k of keys) {
    if (week >= k) closest = k;
  }
  return PREGNANCY_DATA[closest];
}
