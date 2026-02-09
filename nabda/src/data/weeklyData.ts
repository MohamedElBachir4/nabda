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
    week: 30,
    fruitComparison: "كرنب",
    fruitEmoji: "🥬",
    lengthCm: 39.9,
    weightGrams: 1300,
    developments: [
      "نمو الدماغ بسرعة",
      "فتح وإغلاق العينين",
      "تطور الرئتين",
      "تخزين الدهون",
      "حركات قوية ومنتظمة",
    ],
    nutritionTips: [
      "زيادة تناول الحديد",
      "الكالسيوم للعظام",
      "وجبات صغيرة متكررة",
    ],
    exerciseTips: ["تمارين التنفس للولادة", "المشي الخفيف", "تمارين الاسترخاء"],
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
