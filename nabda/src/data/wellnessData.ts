// Wellness module data

export interface BabyName {
  id: string;
  name: string;
  nameAr: string;
  meaning: string;
  origin: string;
  gender: "girl" | "boy";
  letter: string;
}

export interface Story {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  week?: number;
  type: "birth" | "pregnancy" | "postpartum";
  emoji: string;
}

export interface NurseryTheme {
  id: string;
  title: string;
  emoji: string;
  colors: string[];
  description: string;
}

export interface BeautyTip {
  id: string;
  title: string;
  content: string;
  category: "skincare" | "hair" | "safe-products" | "general";
  isSafe: boolean;
  emoji: string;
}

export const babyNames: BabyName[] = [
  // Girls
  { id: "g1", name: "Nour", nameAr: "نور", meaning: "النور والضياء", origin: "عربي", gender: "girl", letter: "ن" },
  { id: "g2", name: "Malak", nameAr: "ملاك", meaning: "الملاك الحارس", origin: "عربي", gender: "girl", letter: "م" },
  { id: "g3", name: "Lina", nameAr: "لينى", meaning: "الرقة والنعومة", origin: "عربي", gender: "girl", letter: "ل" },
  { id: "g4", name: "Yasmine", nameAr: "ياسمين", meaning: "زهرة ياسمين عطرة", origin: "فارسي", gender: "girl", letter: "ي" },
  { id: "g5", name: "Rima", nameAr: "ريمة", meaning: "الغزالة البيضاء", origin: "عربي", gender: "girl", letter: "ر" },
  { id: "g6", name: "Sana", nameAr: "سناء", meaning: "البريق والضوء", origin: "عربي", gender: "girl", letter: "س" },
  { id: "g7", name: "Hana", nameAr: "هناء", meaning: "السعادة والرضى", origin: "عربي", gender: "girl", letter: "هـ" },
  { id: "g8", name: "Amira", nameAr: "أميرة", meaning: "الأميرة والسيدة", origin: "عربي", gender: "girl", letter: "أ" },
  { id: "g9", name: "Farah", nameAr: "فرح", meaning: "البهجة والسرور", origin: "عربي", gender: "girl", letter: "ف" },
  { id: "g10", name: "Dina", nameAr: "دينا", meaning: "المؤمنة المتدينة", origin: "عربي", gender: "girl", letter: "د" },
  { id: "g11", name: "Rim", nameAr: "ريم", meaning: "الغزالة الرشيقة", origin: "عربي", gender: "girl", letter: "ر" },
  { id: "g12", name: "Mariam", nameAr: "مريم", meaning: "خادمة الله", origin: "عبري", gender: "girl", letter: "م" },
  { id: "g13", name: "Zaid", nameAr: "زيد", meaning: "الزيادة والنماء", origin: "عربي", gender: "girl", letter: "ز" },
  { id: "g14", name: "Asma", nameAr: "أسماء", meaning: "السامية النبيلة", origin: "عربي", gender: "girl", letter: "أ" },
  { id: "g15", name: "Khadija", nameAr: "خديجة", meaning: "المولودة قبل أوانها", origin: "عربي", gender: "girl", letter: "خ" },
  // Boys
  { id: "b1", name: "Adam", nameAr: "آدم", meaning: "أبو البشرية", origin: "عبري", gender: "boy", letter: "آ" },
  { id: "b2", name: "Youssef", nameAr: "يوسف", meaning: "الله يزيد", origin: "عبري", gender: "boy", letter: "ي" },
  { id: "b3", name: "Omar", nameAr: "عمر", meaning: "العمر الطويل والازدهار", origin: "عربي", gender: "boy", letter: "ع" },
  { id: "b4", name: "Khalid", nameAr: "خالد", meaning: "الخالد الأبدي", origin: "عربي", gender: "boy", letter: "خ" },
  { id: "b5", name: "Ibrahim", nameAr: "إبراهيم", meaning: "أبو الأنبياء", origin: "عبري", gender: "boy", letter: "إ" },
  { id: "b6", name: "Rayan", nameAr: "ريان", meaning: "باب الجنة للصائمين", origin: "عربي", gender: "boy", letter: "ر" },
  { id: "b7", name: "Ziad", nameAr: "زياد", meaning: "النماء والازدهار", origin: "عربي", gender: "boy", letter: "ز" },
  { id: "b8", name: "Hamza", nameAr: "حمزة", meaning: "الأسد الشجاع", origin: "عربي", gender: "boy", letter: "ح" },
  { id: "b9", name: "Bilal", nameAr: "بلال", meaning: "الماء المنعش", origin: "عربي", gender: "boy", letter: "ب" },
  { id: "b10", name: "Anas", nameAr: "أنس", meaning: "الألفة والمحبة", origin: "عربي", gender: "boy", letter: "أ" },
  { id: "b11", name: "Samir", nameAr: "سامر", meaning: "السهر والسمر", origin: "عربي", gender: "boy", letter: "س" },
  { id: "b12", name: "Fares", nameAr: "فارس", meaning: "الفارس الشجاع", origin: "عربي", gender: "boy", letter: "ف" },
  { id: "b13", name: "Nabil", nameAr: "نبيل", meaning: "النبيل الكريم", origin: "عربي", gender: "boy", letter: "ن" },
  { id: "b14", name: "Malek", nameAr: "مالك", meaning: "الملك والسيد", origin: "عربي", gender: "boy", letter: "م" },
  { id: "b15", name: "Karim", nameAr: "كريم", meaning: "الكريم السخي", origin: "عربي", gender: "boy", letter: "ك" },
];

export const motherStories: Story[] = [
  {
    id: "s1",
    title: "لحظة رأيت القلب ينبض",
    excerpt: "في الأسبوع الثامن، رأيت قلبه الصغير ينبض للمرة الأولى على الشاشة...",
    content: `في الأسبوع الثامن من حملي، ذهبت إلى فحص الإيكو الأول وحدي لأن زوجي لم يستطع الحضور. كنت خائفة وقلقة. وعندما وضعت الطبيبة المسبار ورأيت تلك النقطة الصغيرة الوامضة، بكيت بحرارة. ذلك الإيقاع الصغير كان قلب طفلي ينبض! قلت في نفسي: "أنا لست وحدي بعد الآن". اتصلت بزوجي على الفور وهو أيضًا بكى. كانت أجمل لحظة في حياتنا.`,
    week: 8,
    type: "pregnancy",
    emoji: "💓",
  },
  {
    id: "s2",
    title: "الغثيان والصمود",
    excerpt: "الأشهر الثلاثة الأولى كانت الأصعب في حياتي، لكنني تعلمت شيئًا عن نفسي...",
    content: `لم يكن الغثيان مجرد غثيان. كان استيقاظًا على رائحة أي شيء، رفضًا لأي طعام، وتعبًا لا وصف له. أتذكر أنني كنت أجلس على الأرض في المطبخ وأبكي لأنني لا أستطيع حتى شرب الماء. لكن في كل مرة كنت أضع يدي على بطني وأقول: "أنا أفعل هذا من أجلك". الأمر استحق. كل لحظة استحقت.`,
    week: 10,
    type: "pregnancy",
    emoji: "💪",
  },
  {
    id: "s3",
    title: "حين أحسست بحركتها أول مرة",
    excerpt: "كانت مثل رفرفة فراشة... لم أصدق أن هذا حقيقي حتى تكررت",
    content: `كنت في الأسبوع العشرين تقريبًا، جالسة هادئة في المساء، حين أحسست بشيء غريب وخفيف في بطني. مثل فقاعة صغيرة أو رفرفة. قلت لزوجي: "أظن طفلتنا تتحرك!" ابتسم ووضع يده لكنه لم يشعر. لكنني أنا شعرت. وبكيت من الفرح. ذلك الاتصال السري بيني وبينها لن أنساه أبدًا.`,
    week: 20,
    type: "pregnancy",
    emoji: "🌸",
  },
  {
    id: "s4",
    title: "ليلة الولادة",
    excerpt: "خافت منها طوال 9 أشهر، لكن حين جاءت، وجدت فيها قوة لم تعرفها من قبل",
    content: `كنت أخاف من الولادة منذ عرفت بحملي. كل قصة سمعتها زادت خوفي. لكن حين بدأت الطلقات الحقيقية، شيء ما تغير فيّ. لم أعد أفكر في الألم. كنت أفكر فقط في لقاء طفلتي. وحين سمعت بكاءها الأول، نسيت كل شيء. كل الألم. كل الخوف. كل شيء. وقلت: "مرحبًا يا حياتي".`,
    type: "birth",
    emoji: "🌟",
  },
  {
    id: "s5",
    title: "أسبوع ما بعد الولادة",
    excerpt: "لم يخبرني أحد أن هذه الأسابيع الأولى ستكون الأصعب والأجمل في آنٍ واحد",
    content: `لم يخبرني أحد عن الأسابيع الأولى بعد الولادة. الإرهاق الذي لا يوصف، الرضاعة المؤلمة في البداية، والبكاء بلا سبب وسط الليل. لكن في كل مرة ينظر إليّ طفلي بتلك العيون الصغيرة، أشعر أن الكون كله يعيد ترتيب نفسه من حولي. أنا أم. هذا هو أعظم ما يمكن أن أكون.`,
    type: "postpartum",
    emoji: "🤱",
  },
];

export const nurseryThemes: NurseryTheme[] = [
  { id: "nt1", title: "طبيعة هادئة", emoji: "🌿", colors: ["#A8C5A0", "#E8F5E9", "#81C784"], description: "ألوان خضراء مريحة مستوحاة من الطبيعة" },
  { id: "nt2", title: "سحر النجوم", emoji: "⭐", colors: ["#C9B8E8", "#EDE7F6", "#9575CD"], description: "ألوان لافندر حالمة مع نجوم مضيئة" },
  { id: "nt3", title: "وردي ناعم", emoji: "🌸", colors: ["#F7C5C5", "#FCE4EC", "#E8889A"], description: "درجات وردية ناعمة تملأ القلب دفئًا" },
  { id: "nt4", title: "سماء الربيع", emoji: "☁️", colors: ["#B3E5FC", "#E1F5FE", "#64B5F6"], description: "أزرق سماوي صافٍ مع غيوم بيضاء" },
  { id: "nt5", title: "ألوان الدفء", emoji: "🍂", colors: ["#F5C9A0", "#FFF8E1", "#FFB74D"], description: "دفء خشبي ومريح بলোন خوخي وذهبي" },
  { id: "nt6", title: "مغامرة صغيرة", emoji: "🦁", colors: ["#A5D6A7", "#FFFDE7", "#FF8F00"], description: "رسومات حيوانات مرحة وملونة" },
];

export const beautyTips: BeautyTip[] = [
  { id: "bt1", title: "مرطب آمن للبشرة", content: "استخدمي مرطبات الزبدة أو زيت الأرغان الطبيعي لترطيب البشرة ومنع التشققات. تجنبي الريتينول والسيرة وهيدروكينون.", category: "skincare", isSafe: true, emoji: "🧴" },
  { id: "bt2", title: "واقي الشمس ضروري", content: "استخدمي واقي شمس معدني (زنك أو تيتانيوم) بدلًا من الكيميائي. حامي بدرجة 30 على الأقل يوميًا.", category: "skincare", isSafe: true, emoji: "☀️" },
  { id: "bt3", title: "تلوين الشعر", content: "يُفضَّل تأجيل صبغ الشعر في الثلث الأول. في الأشهر التالية، اختاري الصبغ العضوية والطبيعية، وتأكدي من تهوية المكان جيدًا.", category: "hair", isSafe: true, emoji: "💇‍♀️" },
  { id: "bt4", title: "زيت جوز الهند للشعر", content: "ترطيب عميق طبيعي وآمن 100%. يقوي الشعر ويمنع التكسر الذي يكثر أثناء الحمل بسبب التغيرات الهرمونية.", category: "hair", isSafe: true, emoji: "🥥" },
  { id: "bt5", title: "منتجات تجنبيها", content: "تجنبي: الريتينول - السيرة - هيدروكينون - حمض الساليسيليك بتركيزات عالية - بعض الزيوت الأساسية كالمريمية والنعناع.", category: "safe-products", isSafe: false, emoji: "⚠️" },
  { id: "bt6", title: "مساج مريح وآمن", content: "مساج البطن والظهر بزيت اللوز الحلو أو الجوجوبا يخفف التوتر ويقلل التشققات. تجنبي المنطقة السفلى من البطن في الثلث الأول.", category: "general", isSafe: true, emoji: "💆‍♀️" },
];

export function getNamesByGender(gender: "girl" | "boy"): BabyName[] {
  return babyNames.filter((n) => n.gender === gender);
}

export function searchNames(query: string): BabyName[] {
  const q = query.toLowerCase();
  return babyNames.filter(
    (n) => n.nameAr.includes(q) || n.name.toLowerCase().includes(q) || n.meaning.includes(q)
  );
}
