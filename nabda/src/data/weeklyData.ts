// Weekly pregnancy data for all 40 weeks
export interface WeeklyData {
  week: number;
  fruitComparison: string;
  fruitEmoji: string;
  lengthCm: number;
  weightGrams: number;
  developments: string[];
  nutritionTips: string[];
  exerciseTips: string[];
}

export const weeklyPregnancyData: WeeklyData[] = [
  {
    week: 1,
    fruitComparison: "بذرة",
    fruitEmoji: "🌱",
    lengthCm: 0.1,
    weightGrams: 0.1,
    developments: [
      "بداية تكوين الجنين",
      "انقسام الخلايا بسرعة",
      "تحضير الرحم للحمل",
    ],
    nutritionTips: ["تناولي حمض الفوليك يوميًا", "اشربي الكثير من الماء"],
    exerciseTips: ["المشي الخفيف", "تمارين التنفس"],
  },
  {
    week: 2,
    fruitComparison: "حبة سمسم",
    fruitEmoji: "🌾",
    lengthCm: 0.2,
    weightGrams: 0.2,
    developments: [
      "تكوين الكيس الأمنيوسي",
      "بداية تطور المشيمة",
      "انغراس البويضة المخصبة",
    ],
    nutritionTips: ["تناولي الأطعمة الغنية بالحديد", "تجنبي الكافيين الزائد"],
    exerciseTips: ["اليوغا الخفيفة", "تمارين الاسترخاء"],
  },
  {
    week: 4,
    fruitComparison: "بذرة الخشخاش",
    fruitEmoji: "🌱",
    lengthCm: 0.2,
    weightGrams: 0.1,
    developments: ["انغراس الجنين في الرحم", "بداية تكوين المشيمة"],
    nutritionTips: ["استمري على حمض الفوليك", "اشربي سوائل كافية"],
    exerciseTips: ["المشي الهادئ"],
  },
  {
    week: 6,
    fruitComparison: "حبة بازلاء",
    fruitEmoji: "🟢",
    lengthCm: 0.5,
    weightGrams: 0.5,
    developments: ["بداية نبض القلب", "تطور ملامح الوجه الأولية"],
    nutritionTips: ["الزنجبيل للغثيان", "وجبات صغيرة متكررة"],
    exerciseTips: ["تمارين التنفس"],
  },
  {
    week: 8,
    fruitComparison: "حبة توت",
    fruitEmoji: "🫐",
    lengthCm: 1.6,
    weightGrams: 1,
    developments: ["تكون الأصابع", "اختفاء الذيل الجنيني"],
    nutritionTips: ["الكالسيوم من الألبان", "البروتينات"],
    exerciseTips: ["السباحة الخفيفة"],
  },
  {
    week: 10,
    fruitComparison: "فراولة",
    fruitEmoji: "🍓",
    lengthCm: 3.1,
    weightGrams: 4,
    developments: [
      "اكتمال تكوين الأعضاء الحيوية",
      "بداية حركة الجنين",
      "تطور الأصابع",
      "بداية نمو الأظافر",
    ],
    nutritionTips: [
      "تناولي البروتينات",
      "الكالسيوم مهم لعظام الجنين",
      "تجنبي الأطعمة النيئة",
    ],
    exerciseTips: ["السباحة", "المشي المنتظم", "تمارين الحوض"],
  },
  {
    week: 14,
    fruitComparison: "نكتارين",
    fruitEmoji: "🍑",
    lengthCm: 8.7,
    weightGrams: 43,
    developments: ["تطور براعم التذوق", "نمو الشعر الناعم (الزغب)"],
    nutritionTips: ["البروتين للعضلات", "الفواكه الطازجة"],
    exerciseTips: ["اليوغا للحوامل"],
  },
  {
    week: 16,
    fruitComparison: "أفوكادو",
    fruitEmoji: "🥑",
    lengthCm: 11.6,
    weightGrams: 100,
    developments: ["مص إبهام اليد", "عمل الكلى بانتظام"],
    nutritionTips: ["زيادة الألياف", "ترطيب مستمر"],
    exerciseTips: ["تمارين الظهر"],
  },
  {
    week: 18,
    fruitComparison: "بطاطا حلوة",
    fruitEmoji: "🍠",
    lengthCm: 14.2,
    weightGrams: 190,
    developments: ["استجابة للأصوات", "تشكل بصمات الأصابع"],
    nutritionTips: ["المغنيسيوم للعضلات", "المكسرات النيئة"],
    exerciseTips: ["تمارين التمدد"],
  },
  {
    week: 20,
    fruitComparison: "موزة",
    fruitEmoji: "🍌",
    lengthCm: 25.6,
    weightGrams: 300,
    developments: [
      "يمكن معرفة جنس الجنين",
      "تطور حاسة السمع",
      "حركات واضحة للجنين",
      "نمو الشعر والأظافر",
      "تطور الجهاز العصبي",
    ],
    nutritionTips: [
      "زيادة السعرات الحرارية بشكل صحي",
      "تناولي الأوميغا 3",
      "الفواكه والخضروات الطازجة",
    ],
    exerciseTips: [
      "تمارين القوة الخفيفة",
      "المشي اليومي",
      "تمارين التنفس العميق",
    ],
  },
  {
    week: 22,
    fruitComparison: "بابايا",
    fruitEmoji: "🥭",
    lengthCm: 28,
    weightGrams: 430,
    developments: ["تطور السمع الكامل", "براعم التذوق"],
    nutritionTips: ["الحديد (السبانخ)", "تجنب السكريات"],
    exerciseTips: ["السباحة", "تمارين كيجل"],
  },
  {
    week: 24,
    fruitComparison: "عرنوس ذرة",
    fruitEmoji: "🌽",
    lengthCm: 30,
    weightGrams: 600,
    developments: ["القابلية للحياة", "تطور التوازن"],
    nutritionTips: ["البروتين والألياف", "الحديد"],
    exerciseTips: ["اليوجا للحوامل"],
  },
  {
    week: 26,
    fruitComparison: "بصل أخضر",
    fruitEmoji: "🧅",
    lengthCm: 35.6,
    weightGrams: 760,
    developments: ["فتح العينين", "استجابة للضوء"],
    nutritionTips: ["تقليل الملح", "الكالسيوم"],
    exerciseTips: ["تمارين التنفس"],
  },
  {
    week: 28,
    fruitComparison: "باذنجان",
    fruitEmoji: "🍆",
    lengthCm: 38,
    weightGrams: 1000,
    developments: ["رئتان متطورتان", "فتح وإغلاق العينين"],
    nutritionTips: ["أوميغا 3", "الحبوب الكاملة"],
    exerciseTips: ["المشي المنتظم"],
  },
  {
    week: 30,
    fruitComparison: "كرنب",
    fruitEmoji: "🥬",
    lengthCm: 39.9,
    weightGrams: 1300,
    developments: ["سرعة نمو الدماغ", "تمييز الضوء"],
    nutritionTips: ["الكالسيوم والحديد", "وجبات صغيرة"],
    exerciseTips: ["المشي 20 دقيقة"],
  },
  {
    week: 32,
    fruitComparison: "قرع",
    fruitEmoji: "🎃",
    lengthCm: 42.4,
    weightGrams: 1700,
    developments: ["حركات مص وبلع", "وضعية الرأس لأسفل"],
    nutritionTips: ["الزنك والمناعة", "الفواكه المجففة"],
    exerciseTips: ["كرة الولادة"],
  },
  {
    week: 34,
    fruitComparison: "أناناس",
    fruitEmoji: "🍍",
    lengthCm: 45,
    weightGrams: 2100,
    developments: ["نضج الرئتين", "تخزين الدهون"],
    nutritionTips: ["الشوربات الدافئة", "الزنك"],
    exerciseTips: ["تمارين الحوض"],
  },
  {
    week: 36,
    fruitComparison: "خس",
    fruitEmoji: "🥬",
    lengthCm: 47.4,
    weightGrams: 2600,
    developments: ["نزول الرأس في الحوض", "تصلب العظام"],
    nutritionTips: ["طاقة متمرة", "شرب الماء"],
    exerciseTips: ["تمارين التنفس"],
  },
  {
    week: 38,
    fruitComparison: "قرع شتوي",
    fruitEmoji: "🍈",
    lengthCm: 49.8,
    weightGrams: 3100,
    developments: ["مكتمل النمو تماماً", "قوة القبضة"],
    nutritionTips: ["وجبات خفيفة", "التمر"],
    exerciseTips: ["الاسترخاء العميق"],
  },
  {
    week: 40,
    fruitComparison: "بطيخ صغير",
    fruitEmoji: "🍉",
    lengthCm: 51.2,
    weightGrams: 3400,
    developments: [
      "الجنين جاهز للولادة",
      "اكتمال نمو الرئتين",
      "وضعية الرأس للأسفل",
      "جميع الأعضاء مكتملة",
      "جاهز للحياة خارج الرحم",
    ],
    nutritionTips: [
      "تناولي التمر لتسهيل الولادة",
      "حافظي على الترطيب",
      "وجبات خفيفة ومغذية",
    ],
    exerciseTips: ["تمارين التنفس", "المشي لتحفيز الطلق", "وضعيات الولادة"],
  },
];

// Generate data for all 40 weeks (simplified version)
export function getWeekData(week: number): WeeklyData {
  // Return exact data if available
  const exactData = weeklyPregnancyData.find((w) => w.week === week);
  if (exactData) return exactData;

  // Generate approximate data for weeks not explicitly defined
  const trimester = week <= 13 ? 1 : week <= 27 ? 2 : 3;

  return {
    week,
    fruitComparison: getFruitForWeek(week),
    fruitEmoji: getFruitEmojiForWeek(week),
    lengthCm: Math.round(week * 1.3 * 10) / 10,
    weightGrams: Math.round(Math.pow(week, 2.5)),
    developments: [
      "تطور مستمر للجنين",
      "نمو الأعضاء الحيوية",
      "زيادة الوزن والطول",
    ],
    nutritionTips: ["تناولي طعامًا صحيًا ومتوازنًا", "اشربي الكثير من الماء"],
    exerciseTips: ["المشي اليومي", "تمارين خفيفة"],
  };
}

function getFruitForWeek(week: number): string {
  const fruits = [
    "بذرة",
    "حبة سمسم",
    "حبة عنب",
    "توت",
    "فراولة",
    "برقوق",
    "ليمونة",
    "تفاحة",
    "برتقالة",
    "موزة",
    "جريب فروت",
    "أفوكادو",
    "مانجو",
    "كرنب",
    "قرع",
    "بطيخ صغير",
  ];
  const index = Math.min(Math.floor(week / 2.5), fruits.length - 1);
  return fruits[index];
}

function getFruitEmojiForWeek(week: number): string {
  const emojis = [
    "🌱",
    "🌾",
    "🍇",
    "🫐",
    "🍓",
    "🍑",
    "🍋",
    "🍎",
    "🍊",
    "🍌",
    "🍈",
    "🥑",
    "🥭",
    "🥬",
    "🎃",
    "🍉",
  ];
  const index = Math.min(Math.floor(week / 2.5), emojis.length - 1);
  return emojis[index];
}
