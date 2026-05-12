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

export interface RelationshipTip {
  id: string;
  title: string;
  content: string;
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
  { id: "g13", name: "Zuhour", nameAr: "زهور", meaning: "الورود والجمال", origin: "عربي", gender: "girl", letter: "ز" },
  { id: "g14", name: "Asma", nameAr: "أسماء", meaning: "السامية النبيلة", origin: "عربي", gender: "girl", letter: "أ" },
  { id: "g15", name: "Khadija", nameAr: "خديجة", meaning: "المولودة قبل أوانها", origin: "عربي", gender: "girl", letter: "خ" },
  { id: "g16", name: "Dalia", nameAr: "داليا", meaning: "زهرة الداليا أو الكرمة", origin: "عربي", gender: "girl", letter: "د" },
  { id: "g17", name: "Salma", nameAr: "سلمى", meaning: "السليمة الناجية", origin: "عربي", gender: "girl", letter: "س" },
  { id: "g18", name: "Layla", nameAr: "ليلى", meaning: "ليل شديد السواد", origin: "عربي", gender: "girl", letter: "ل" },
  { id: "g19", name: "Maya", nameAr: "مايا", meaning: "الأم المرضعة أو الربيع", origin: "لاتيني", gender: "girl", letter: "م" },
  { id: "g20", name: "Areej", nameAr: "أريج", meaning: "رائحة الطيب والعطر", origin: "عربي", gender: "girl", letter: "أ" },
  { id: "g21", name: "Tasnim", nameAr: "تسنيم", meaning: "عين في الجنة", origin: "عربي", gender: "girl", letter: "ت" },
  { id: "g22", name: "Arwa", nameAr: "أروى", meaning: "أنثى الوعل والجمال", origin: "عربي", gender: "girl", letter: "أ" },
  { id: "g23", name: "Jinan", nameAr: "جنان", meaning: "الحدائق والرياض", origin: "عربي", gender: "girl", letter: "ج" },
  { id: "g24", name: "Rawan", nameAr: "روان", meaning: "الجارية والمسرعة", origin: "فارسي", gender: "girl", letter: "ر" },
  { id: "g25", name: "Inas", nameAr: "إيناس", meaning: "المؤانسة واللطف", origin: "عربي", gender: "girl", letter: "إ" },
  { id: "g26", name: "Sabrin", nameAr: "صابرين", meaning: "جمع صابرة", origin: "عربي", gender: "girl", letter: "ص" },
  { id: "g27", name: "Rafif", nameAr: "رفيف", meaning: "البريق والطرف", origin: "عربي", gender: "girl", letter: "ر" },
  { id: "g28", name: "Lujain", nameAr: "لجين", meaning: "الفضة واللمعان", origin: "عربي", gender: "girl", letter: "ل" },
  { id: "g29", name: "Sufiya", nameAr: "صفية", meaning: "النقية المختارة", origin: "عربي", gender: "girl", letter: "ص" },
  { id: "g30", name: "Batoul", nameAr: "بتول", meaning: "المتفرغة للعبادة", origin: "عربي", gender: "girl", letter: "ب" },
  { id: "g31", name: "Tala", nameAr: "تالا", meaning: "النخلة الصغيرة", origin: "عربي", gender: "girl", letter: "ت" },
  { id: "g32", name: "Judy", nameAr: "جودي", meaning: "الجسم الصلب أو الجبل", origin: "عربي", gender: "girl", letter: "ج" },
  { id: "g33", name: "Nadine", nameAr: "نادين", meaning: "الرجاء والأمل", origin: "روسي", gender: "girl", letter: "ن" },
  { id: "g34", name: "Sama", nameAr: "سما", meaning: "العلو والارتفاع", origin: "عربي", gender: "girl", letter: "س" },
  { id: "g35", name: "Kinda", nameAr: "كندة", meaning: "قطعة من الجبل", origin: "عربي", gender: "girl", letter: "ك" },
  { id: "g36", name: "Lara", nameAr: "لارا", meaning: "المضيئة والمشهورة", origin: "لاتيني", gender: "girl", letter: "ل" },
  { id: "g37", name: "Razan", nameAr: "رزان", meaning: "الوقار والحشمة", origin: "عربي", gender: "girl", letter: "ر" },
  { id: "g38", name: "Jana", nameAr: "جنى", meaning: "ما يُجنى من الثمر", origin: "عربي", gender: "girl", letter: "ج" },
  { id: "g39", name: "Haya", nameAr: "هيا", meaning: "الهيئة الجميلة", origin: "عربي", gender: "girl", letter: "هـ" },
  { id: "g40", name: "Ghalia", nameAr: "غالية", meaning: "عزيزة القدر", origin: "عربي", gender: "girl", letter: "غ" },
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
  { id: "b16", name: "Mostafa", nameAr: "مصطفى", meaning: "المختار والمفضل", origin: "عربي", gender: "boy", letter: "م" },
  { id: "b17", name: "Ahmed", nameAr: "أحمد", meaning: "الأكثر حمداً وشكراً", origin: "عربي", gender: "boy", letter: "أ" },
  { id: "b18", name: "Sami", nameAr: "سامي", meaning: "العلو والرفعة", origin: "عربي", gender: "boy", letter: "س" },
  { id: "b19", name: "Wael", nameAr: "وائل", meaning: "طالب العون والحماية", origin: "عربي", gender: "boy", letter: "و" },
  { id: "b20", name: "Ramy", nameAr: "رامي", meaning: "الهداف ومن يرمي السهام", origin: "عربي", gender: "boy", letter: "ر" },
  { id: "b21", name: "Hassan", nameAr: "حسن", meaning: "الجميل والمنظر الطيب", origin: "عربي", gender: "boy", letter: "ح" },
  { id: "b22", name: "Hosein", nameAr: "حسين", meaning: "تصغير حسن (الجميل)", origin: "عربي", gender: "boy", letter: "ح" },
  { id: "b23", name: "Abdel", nameAr: "عبد الرحمن", meaning: "خادم الرحمن الرحيم", origin: "عربي", gender: "boy", letter: "ع" },
  { id: "b24", name: "Ali", nameAr: "علي", meaning: "المرتفع والشريف", origin: "عربي", gender: "boy", letter: "ع" },
  { id: "b25", name: "Jasem", nameAr: "جاسم", meaning: "عظيم الجسم والهيبة", origin: "عربي", gender: "boy", letter: "ج" },
  { id: "b26", name: "Sultan", nameAr: "سلطان", meaning: "القوي وذو الحجة", origin: "عربي", gender: "boy", letter: "س" },
  { id: "b27", name: "Tamim", nameAr: "تميم", meaning: "صاحب الخلق الكامل", origin: "عربي", gender: "boy", letter: "ت" },
  { id: "b28", name: "Ghaith", nameAr: "غيث", meaning: "المطر والفرج", origin: "عربي", gender: "boy", letter: "غ" },
  { id: "b29", name: "Yahya", nameAr: "يحيى", meaning: "الحي ومن يطول عمره", origin: "عربي", gender: "boy", letter: "ي" },
  { id: "b30", name: "Firas", nameAr: "فراس", meaning: "الذكي الماهر بالخيل", origin: "عربي", gender: "boy", letter: "ف" },
  { id: "b31", name: "Amin", nameAr: "أمين", meaning: "المؤتمن والمخلص", origin: "عربي", gender: "boy", letter: "أ" },
  { id: "b32", name: "Badr", nameAr: "بدر", meaning: "القمر ليلة تمامه", origin: "عربي", gender: "boy", letter: "ب" },
  { id: "b33", name: "Saif", nameAr: "سيف", meaning: "السلاح والقوة", origin: "عربي", gender: "boy", letter: "س" },
  { id: "b34", name: "Iyad", nameAr: "إياد", meaning: "القوة والستر", origin: "عربي", gender: "boy", letter: "إ" },
  { id: "b35", name: "Hani", nameAr: "هاني", meaning: "المسرور والمنعم عليه", origin: "عربي", gender: "boy", letter: "هـ" },
  { id: "b36", name: "Majed", nameAr: "ماجد", meaning: "الشريف ذو المجد", origin: "عربي", gender: "boy", letter: "م" },
  { id: "b37", name: "Tariq", nameAr: "طارق", meaning: "النجم الذي يأتي ليلاً", origin: "عربي", gender: "boy", letter: "ط" },
  { id: "b38", name: "Mounir", nameAr: "منير", meaning: "المضيء والمشرق", origin: "عربي", gender: "boy", letter: "م" },
  { id: "b39", name: "Adnan", nameAr: "عدنان", meaning: "المقيم والمتوطن", origin: "عربي", gender: "boy", letter: "ع" },
  { id: "b40", name: "Ismael", nameAr: "إسماعيل", meaning: "يسمع الله", origin: "عبري", gender: "boy", letter: "إ" },
  { id: "b41", name: "Anis", nameAr: "أنيس", meaning: "الأنيس والمؤنس", origin: "عربي", gender: "boy", letter: "أ" },
  { id: "b42", name: "Ilyas", nameAr: "إلياس", meaning: "اسم نبي (إلياس)", origin: "عبري", gender: "boy", letter: "إ" },
  { id: "b43", name: "Massinissa", nameAr: "ماسينيسا", meaning: "ملك نوميديا العظيم", origin: "أمازيغي", gender: "boy", letter: "م" },
  { id: "b44", name: "Aksil", nameAr: "أكسيل", meaning: "الفهد الشجاع", origin: "أمازيغي", gender: "boy", letter: "أ" },
  { id: "b45", name: "Jugurtha", nameAr: "يوغرطة", meaning: "ملك الأمازيغ المناضل", origin: "أمازيغي", gender: "boy", letter: "ي" },
  { id: "b46", name: "Aylan", nameAr: "أيلان", meaning: "نور القمر", origin: "أمازيغي", gender: "boy", letter: "أ" },
  { id: "b47", name: "Wassim", nameAr: "وسيم", meaning: "حسن الوجه والهيئة", origin: "عربي", gender: "boy", letter: "و" },
  { id: "b48", name: "Louai", nameAr: "لؤي", meaning: "الثور الوحشي أو التأخر", origin: "عربي", gender: "boy", letter: "ل" },
  { id: "b49", name: "Djamel", nameAr: "جمال", meaning: "الحسن والبهاء", origin: "عربي", gender: "boy", letter: "ج" },
  { id: "b50", name: "Nadir", nameAr: "نادر", meaning: "القليل النظير", origin: "عربي", gender: "boy", letter: "ن" },
  // More Girls - Algerian/Amazigh names
  { id: "g41", name: "Thiziri", nameAr: "تيزيري", meaning: "ضوء القمر", origin: "أمازيغي", gender: "girl", letter: "ت" },
  { id: "g42", name: "Dihya", nameAr: "ديهيا", meaning: "الملكة الأمازيغية الشجاعة", origin: "أمازيغي", gender: "girl", letter: "د" },
  { id: "g43", name: "Tinhinan", nameAr: "تينهينان", meaning: "ملكة الطوارق", origin: "أمازيغي", gender: "girl", letter: "ت" },
  { id: "g44", name: "Lyna", nameAr: "لينة", meaning: "النخلة الصغيرة", origin: "عربي", gender: "girl", letter: "ل" },
  { id: "g45", name: "Sirine", nameAr: "سيرين", meaning: "الجميلة الحلوة", origin: "فارسي", gender: "girl", letter: "س" },
  { id: "g46", name: "Aya", nameAr: "آية", meaning: "العلامة والمعجزة", origin: "عربي", gender: "girl", letter: "آ" },
  { id: "g47", name: "Rayane", nameAr: "ريان", meaning: "المخضرة المنتعشة", origin: "عربي", gender: "girl", letter: "ر" },
  { id: "g48", name: "Amani", nameAr: "أماني", meaning: "الأمنيات والأحلام", origin: "عربي", gender: "girl", letter: "أ" },
  { id: "g49", name: "Ikram", nameAr: "إكرام", meaning: "التكريم والتشريف", origin: "عربي", gender: "girl", letter: "إ" },
  { id: "g50", name: "Meriem", nameAr: "مريم", meaning: "العابدة المطيعة", origin: "عبري", gender: "girl", letter: "م" },
  { id: "g51", name: "Imane", nameAr: "إيمان", meaning: "الإيمان والتصديق", origin: "عربي", gender: "girl", letter: "إ" },
  { id: "g52", name: "Chaima", nameAr: "شيماء", meaning: "ذات الشامة والجمال", origin: "عربي", gender: "girl", letter: "ش" },
  { id: "g53", name: "Hadjer", nameAr: "هاجر", meaning: "المهاجرة الصابرة", origin: "عبري", gender: "girl", letter: "هـ" },
  { id: "g54", name: "Dounia", nameAr: "دنيا", meaning: "الحياة الدنيا", origin: "عربي", gender: "girl", letter: "د" },
  { id: "g55", name: "Nesrine", nameAr: "نسرين", meaning: "الوردة البرية", origin: "فارسي", gender: "girl", letter: "ن" },
  { id: "g56", name: "Wissam", nameAr: "وسام", meaning: "الوسام والميدالية", origin: "عربي", gender: "girl", letter: "و" },
  { id: "g57", name: "Soundous", nameAr: "سندس", meaning: "حرير الجنة الأخضر", origin: "عربي", gender: "girl", letter: "س" },
  { id: "g58", name: "Houria", nameAr: "حورية", meaning: "الحورية الجميلة", origin: "عربي", gender: "girl", letter: "ح" },
  { id: "g59", name: "Nawel", nameAr: "نوال", meaning: "العطاء والهبة", origin: "عربي", gender: "girl", letter: "ن" },
  { id: "g60", name: "Yara", nameAr: "يارا", meaning: "الفراشة الصغيرة", origin: "فارسي", gender: "girl", letter: "ي" },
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
  {
    id: "s6",
    title: "تجربة الحمل مع العمل",
    excerpt: "كيف استطعت الموازنة بين طموحي المهني وصحتي وصحة طفلي...",
    content: `كنت في بداية ترقية مهمة حين عرفت أنني حامل. خفت أن يؤثر ذلك على عملي، لكنني تعلمت درساً في الموازنة. كنت أضع سماعاتي وأستمع لقرآن هادئ في مكتبي حين أشعر بالتوتر. زملائي كانوا داعمين جداً. الرسالة هي: يمكنكِ أن تكوني أماً رائعة وموظفة ناجحة، فقط اعطي جسدكِ حق الاستراحة حين يطلب ذلك.`,
    type: "pregnancy",
    emoji: "💼",
  },
  {
    id: "s7",
    title: "مفاجأة التوأم!",
    excerpt: "حين أخبرتنا الطبيبة أن هناك نبضين... تغيرت كل خططنا فوراً",
    content: `ذهبنا للكشف فإذا بالطبيبة تبتسم وتقول: "هناك مفاجأة.. انظري، هذا قلب.. وهذا قلب ثانٍ!" لم أصدق. زوجي جلس على الكرسي من الصدمة. حمل التوأم كان متعباً جداً، لكنه علمني الصبر والاستمتاع بكل لحظة. رعاية اثنين ليست سهلة، لكن الحب مضاعف بكل معنى الكلمة.`,
    type: "pregnancy",
    emoji: "👶👶",
  },
  {
    id: "s8",
    title: "صعوبة الرضاعة الأولى",
    excerpt: "قصتي في التعلم والصبر حتى نجحت في إرضاع طفلي طبيعياً",
    content: `في الأيام الأولى، كنت أبكي مع كل محاولة رضاعة. الألم كان شديداً وكنت أشعر بالتقصير. لكن بمساعدة استشارية رضاعة وتشجيع أمي، استمريت. بعد الأسبوع الثاني، أصبح الأمر أسهل بكثير وتحول من ألم إلى لحظات ارتباط سحرية. لا تستسلمي في البداية، الصبر هو المفتاح.`,
    type: "postpartum",
    emoji: "🤱",
  },
  {
    id: "s9",
    title: "الانتظار الطويل",
    excerpt: "بعد سنوات من المحاولة، جاء أخيراً النبض الذي انتظره الجميع",
    content: `انتظرنا 5 سنوات حتى حدث الحمل. كل شهر كان يمر بخيبة أمل جديدة. وحين رأيت الخطين في الاختبار، لم أصدق. سجدت لله شكراً. طيلة فترة الحمل كنت أشعر بالامتنان لكل تعب، لأنه الثمن الجميل الذي دفعته لأكون أماً. طفلي الآن في حضني وهو أجمل هدية من الله.`,
    type: "pregnancy",
    emoji: "🙌",
  },
  {
    id: "s10",
    title: "الغربة والحمل",
    excerpt: "كيف تغلبت على شعور الوحدة بعيداً عن أهلي بمساعدة زوجي والمجتمع الجديد",
    content: `كنت أعيش في بلد غريب بعيداً عن أمي وأخواتي حين حملت. كنت أخشى لحظة الولادة وما بعدها. لكن زوجي كان "الجيش" الذي ساندني. انضممت لمجموعات أمهات عربيات في منطقتي وأصبحنا عائلة بديلة. الغربة علمتني القوة والاعتماد على النفس، وأن الحب لا يعرف حدوداً.`,
    type: "pregnancy",
    emoji: "✈️",
  },
];

export const nurseryThemes: NurseryTheme[] = [
  { id: "nt1", title: "طبيعة هادئة", emoji: "🌿", colors: ["#A8C5A0", "#E8F5E9", "#81C784"], description: "ألوان خضراء مريحة مستوحاة من الطبيعة" },
  { id: "nt2", title: "سحر النجوم", emoji: "⭐", colors: ["#C9B8E8", "#EDE7F6", "#9575CD"], description: "ألوان لافندر حالمة مع نجوم مضيئة" },
  { id: "nt3", title: "وردي ناعم", emoji: "🌸", colors: ["#F7C5C5", "#FCE4EC", "#E8889A"], description: "درجات وردية ناعمة تملأ القلب دفئًا" },
  { id: "nt4", title: "سماء الربيع", emoji: "☁️", colors: ["#B3E5FC", "#E1F5FE", "#64B5F6"], description: "أزرق سماوي صافٍ مع غيوم بيضاء" },
  { id: "nt5", title: "ألوان الدفء", emoji: "🍂", colors: ["#F5C9A0", "#FFF8E1", "#FFB74D"], description: "دفء خشبي ومريح بলোন خوخي وذهبي" },
  { id: "nt6", title: "مغامرة صغيرة", emoji: "🦁", colors: ["#A5D6A7", "#FFFDE7", "#FF8F00"], description: "رسومات حيوانات مرحة وملونة" },
  { id: "nt7", title: "سفاري الغابة", emoji: "🐘", colors: ["#D4E157", "#FFF9C4", "#795548"], description: "أجواء برية مع ورق حائط الغابة" },
  { id: "nt8", title: "بحر الأحلام", emoji: "🐳", colors: ["#81D4FA", "#E0F7FA", "#0277BD"], description: "درجات زرقاء مائية مع حيتان وأسماك" },
  { id: "nt9", title: "بوهيمي مودرن", emoji: "🧶", colors: ["#D7CCC8", "#F5F5F5", "#8D6E63"], description: "خامات طبيعية (خوص وكتان) وألوان ترابية" },
  { id: "nt10", title: "الفضاء البعيد", emoji: "🚀", colors: ["#1A237E", "#E8EAF6", "#FFD600"], description: "كواكب ونجوم على خلفية كحلية عميقة" },
];

export const beautyTips: BeautyTip[] = [
  { id: "bt1", title: "مرطب آمن للبشرة", content: "استخدمي مرطبات الزبدة أو زيت الأرغان الطبيعي لترطيب البشرة ومنع التشققات. تجنبي الريتينول والسيرة وهيدروكينون.", category: "skincare", isSafe: true, emoji: "🧴" },
  { id: "bt2", title: "واقي الشمس ضروري", content: "استخدمي واقي شمس معدني (زنك أو تيتانيوم) بدلًا من الكيميائي. حامي بدرجة 30 على الأقل يوميًا.", category: "skincare", isSafe: true, emoji: "☀️" },
  { id: "bt3", title: "تلوين الشعر", content: "يُفضَّل تجنب الصبغات وخاصة في الثلث الأول لأن المواد الكيميائية تسبب التشوهات الجنينية. إذا كنتِ مضطرة، انتظري حتى الثلث الثاني واستخدمي صبغات طبيعية خالية من الأمونيا في مكان جيد التهوية.", category: "hair", isSafe: false, emoji: "💇‍♀️" },
  { id: "bt4", title: "زيت جوز الهند للشعر", content: "ترطيب عميق طبيعي وآمن 100%. يقوي الشعر ويمنع التكسر الذي يكثر أثناء الحمل بسبب التغيرات الهرمونية.", category: "hair", isSafe: true, emoji: "🥥" },
  { id: "bt5", title: "منتجات تجنبيها", content: "تجنبي: الريتينول - السيرة - هيدروكينون - حمض الساليسيليك بتركيزات عالية - بعض الزيوت الأساسية كالمريمية والنعناع.", category: "safe-products", isSafe: false, emoji: "⚠️" },
  { id: "bt6", title: "مساج مريح وآمن", content: "مساج البطن والظهر بزيت اللوز الحلو أو الجوجوبا يخفف التوتر ويقلل التشققات. تجنبي المنطقة السفلى من البطن في الثلث الأول.", category: "general", isSafe: true, emoji: "💆‍♀️" },
  { id: "bt7", title: "علاج تشققات الجلد", content: "ابدئي بترطيب البطن والأرداف من الشهر الرابع بكريمات غنية بفيتامين E أو زبدة الشيا مرتين يومياً.", category: "skincare", isSafe: true, emoji: "🧴" },
  { id: "bt8", title: "العناية بالأظافر", content: "تجنبي طلاء الأظافر الذي يحتوي على التولوين أو الفورمالديهايد. الأظافر تنمو أسرع في الحمل فاستغلي ذلك للترطيب الطبيعي.", category: "safe-products", isSafe: true, emoji: "💅" },
  { id: "bt9", title: "تساقط الشعر بعد الولادة", content: "توقعي تساقط الشعر بعد 3-6 أشهر من الولادة. هذا طبيعي جداً. استمري في تناول الفيتامينات والترطيب.", category: "hair", isSafe: true, emoji: "💇‍♀️" },
  { id: "bt10", title: "تبييض الأسنان الطبيعي", content: "تجنبي منتجات التبييض الكيميائية القوية. اعتمدي على الفرشاة الناعمة والمضمضة بالماء والملح لتقوية اللثة.", category: "general", isSafe: true, emoji: "🦷" },
];

export const relationshipTips: RelationshipTip[] = [
  { id: "rt1", title: "وقت مستقطع للزوجين", content: "خصصا 15 دقيقة يومياً للحديث في أي شيء عدا الحمل ولوازم الطفل. هذا يحافظ على شرارة العلاقة.", emoji: "💑" },
  { id: "rt2", title: "المشاركة في المواعيد", content: "حضور الزوج لمواعيد السونار يجعله يشعر بالارتباط الفعلي مع الطفل مبكراً.", emoji: "🏥" },
  { id: "rt3", title: "التعبير عن الامتنان", content: "كلمة شكراً بسيطة من الزوج على تعب الحمل، أو من الزوجة على مساندته، تفرق كثيراً في النفسية.", emoji: "🙏" },
  { id: "rt4", title: "التدليك المتبادل", content: "تدليك القدمين أو الظهر للزوجة ليس فقط لراحة جسدها، بل هو لغة حب وتواصل جسدي مهمة.", emoji: "💆‍♀️" },
  { id: "rt5", title: "التخطيط معاً", content: "تشاركوا في اختيار الاسم وتجهيز الغرفة. اجعلوا كل قرار رحلة مشتركة وممتعة.", emoji: "🏠" },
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
