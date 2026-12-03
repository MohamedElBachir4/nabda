// Postpartum module data

export interface PostpartumSection {
  id: string;
  title: string;
  icon: string;
  color: string;
  description: string;
  screen: string;
}

export interface RecoveryCard {
  id: string;
  title: string;
  content: string;
  status: "normal" | "monitor" | "doctor";
  emoji: string;
}

export interface FeedingLogEntry {
  id: string;
  startTime: string; // ISO
  durationMinutes: number;
  side: "left" | "right" | "both";
}

export interface VaccinationItem {
  id: string;
  name: string;
  ageMonths: number;
  description: string;
}

export const postpartumSections: PostpartumSection[] = [
  { id: "physical", title: "التعافي الجسدي", icon: "🌿", color: "#81C784", description: "الجروح والنزيف والعناية اليومية", screen: "PhysicalRecovery" },
  { id: "emotional", title: "التعافي النفسي", icon: "💜", color: "#9575CD", description: "اكتئاب ما بعد الولادة والدعم", screen: "EmotionalRecovery" },
  { id: "breastfeeding", title: "الرضاعة الطبيعية", icon: "🤱", color: "#F06292", description: "وضعيات، مشاكل، وسجل الرضاعة", screen: "Breastfeeding" },
  { id: "baby", title: "بوابة العناية بالرضيع", icon: "👶", color: "#FFB74D", description: "سجل الرضاعة والتطعيمات والنمو", screen: "BabyCare" },
  { id: "nutrition", title: "تغذية ما بعد الولادة", icon: "🥗", color: "#64B5F6", description: "أطعمة تدعم الشفاء وتزيد الحليب", screen: "PostpartumNutrition" },
  { id: "visits", title: "جدول الزيارات الطبية", icon: "📅", color: "#E11D48", description: "مواعيد الأم والمولود واللقاحات", screen: "VisitSchedule" },
];

export const physicalRecoveryCards: RecoveryCard[] = [
  { id: "pr1", title: "النزيف الطبيعي (النفاس)", content: "النزيف الأحمر الفاتح طبيعي في الأسابيع الأولى ويتحول تدريجيًا إلى اللون الوردي ثم الصفراوي. يستمر 4-6 أسابيع في الغالب.", status: "normal", emoji: "🩸" },
  { id: "pr2", title: "العناية بجرح العملية القيصرية", content: "نظّفي الجرح يوميًا بمحلول ملحي، تجنبي حمل أشياء ثقيلة لـ 6 أسابيع، لاحظي أي احمرار أو إفرازات غير طبيعية.", status: "normal", emoji: "🩹" },
  { id: "pr3", title: "آلام أسفل البطن", content: "انقباضات ما بعد الولادة طبيعية وتُساعد الرحم على عودته لحجمه، خاصة أثناء الرضاعة. مسكنات الألم الخفيفة مسموحة.", status: "normal", emoji: "💊" },
  { id: "pr4", title: "نزيف غزير مفاجئ", content: "إذا تبللت أكثر من فوطة صحية كل ساعة، أو ظهرت جلطات كبيرة جدًا، هذا يستدعي الذهاب للطارئة فورًا.", status: "doctor", emoji: "🚨" },
  { id: "pr5", title: "حمى وارتفاع درجة الحرارة", content: "حرارة فوق 38.5 درجة بعد اليوم الثالث قد تكون علامة التهاب. تواصلي مع طبيبتك.", status: "doctor", emoji: "🤒" },
  { id: "pr6", title: "متى تمارسين الرياضة", content: "ابدئي بالمشي الخفيف بعد أسبوعين. تمارين قاع الحوض ممتازة من اليوم الأول. لا تمارين مشددة قبل الفحص السادسي.", status: "monitor", emoji: "🚶‍♀️" },
  { id: "pr7", title: "صحة الحوض والبول", content: "إذا شعرتِ بصعوبة في التحكم بالبول أو ثقل في منطقة الحوض، مارسي تمارين كيجل بانتظام واستشيري أخصائية علاج طبيعي.", status: "monitor", emoji: "🧘‍♀️" },
  { id: "pr8", title: "الإمساك بعد الولادة", content: "شرب الماء بكثرة وتناول الألياف والمشي ضروري لتجنب الإمساك، خاصة بعد القيصرية. مكملات المغنيسيوم قد تساعد.", status: "normal", emoji: "🥦" },
  { id: "pr9", title: "علامات اكتئاب ما بعد الولادة", content: "الحزن المستمر لاكثر من اسبوعين، البكاء، الشعور بعدم الكفاءة؛ هذه علامات تستدعي الدعم النفسي فوراً.", status: "doctor", emoji: "💜" },
  { id: "pr10", title: "التعرق الليلي", content: "تغير الهرمونات يسبب تعرقاً شديداً أحياناً في الأسبوع الأول. هذا طبيعي جداً للتخلص من سوائل الحمل الزائدة.", status: "normal", emoji: "💦" },
  { id: "pr11", title: "العناية بجرح شق العجان (الخياطة)", content: "حافظي على نظافة المنطقة بغسلها بماء دافئ بعد كل استخدام للمرحاض، جففيها بلطف بالتربيت وليس المسح. مغاطس الماء الدافئ والملح قد تساعد في سرعة الالتئام.", status: "normal", emoji: "🩹" },
  { id: "pr12", title: "تأجيل الحمل بعد الولادة", content: "استشيري طبيبتكِ حول أنسب وسيلة لتنظيم النسل في زيارة الأربعين. المباعدة بين الأحمال ضرورية لتعافي جسمكِ بالكامل.", status: "monitor", emoji: "🗓️" },
];

export const breastfeedingPositions = [
  { id: "bp1", name: "وضعية المهد الكلاسيكية", emoji: "👶", description: "الطفل مستلقٍ على ذراعك، بطنه مقابل بطنك، وجهه أمام الثدي مباشرة." },
  { id: "bp2", name: "وضعية كرة القدم", emoji: "🏈", description: "أمسكي الطفل من جانب جسمك كأنك تمسكين كرة، مفيدة بعد القيصرية." },
  { id: "bp3", name: "الاستلقاء الجانبي", emoji: "🛏️", description: "استلقي على جانبك والطفل أمامك، مريحة جدًا للرضاعة الليلية." },
  { id: "bp4", name: "وضعية الاسترخاء", emoji: "🪑", description: "استلقي قليلًا للخلف ودعي طفلك يرتكز على صدرك، مفيدة لمنع الاختناق." },
];

export const postpartumNutritionFoods = [
  { id: "pn1", emoji: "🍲", title: "الشوربة الدافئة", description: "شوربة العدس والخضار تعيد الطاقة وتدعم الترطيب وإنتاج الحليب" },
  { id: "pn2", emoji: "🥜", title: "المكسرات والبذور", description: "اللوز والجوز والكتان غنية بالأوميغا 3 ومفيدة للمزاج والحليب" },
  { id: "pn3", emoji: "🫚", title: "زيت الزيتون", description: "غني بالدهون الصحية يساعد على الشفاء والحيوية" },
  { id: "pn4", emoji: "🥬", title: "الخضروات الورقية الداكنة", description: "السبانخ والجرجير غنية بالحديد لتعويض فقدان الدم" },
  { id: "pn5", emoji: "🍳", title: "البيض والبروتين", description: "البروتين ضروري لإصلاح الأنسجة وبناء جسمك من جديد" },
  { id: "pn6", emoji: "💧", title: "الإكثار من الماء", description: "شربي 8-10 أكواب يوميًا على الأقل لدعم الرضاعة والشفاء" },
  { id: "pn7", emoji: "🍎", title: "الفواكه الموسمية", description: "الفيتامينات والألياف في التفاح والبرتقال تقوي المناعة وتمنع الإمساك" },
  { id: "pn8", emoji: "🥛", title: "الكالسيوم واللبن", description: "اللبن والزبادي والجبن ضرورية لصحة عظامك وحليبك" },
  { id: "pn9", emoji: "🥑", title: "الأفوكادو والدهون الصحية", description: "يوفر طاقة مستدامة ويساعد في امتصاص الفيتامينات الضرورية" },
  { id: "pn10", emoji: "🌾", title: "الشوفان والحبوب الكاملة", description: "مصدر رائع للطاقة ومدر طبيعي معروف للحليب" },
];

export const vaccinationSchedule: VaccinationItem[] = [
  { id: "v1", name: "التهاب الكبد B (الجرعة الأولى)", ageMonths: 0, description: "عند الولادة مباشرة" },
  { id: "v2", name: "BCG (السل)", ageMonths: 0, description: "عند الولادة أو في أول أسبوع" },
  { id: "v3", name: "DTP + Polio (الجرعة الأولى)", ageMonths: 2, description: "الشهر الثاني: الدفتيريا، التيتانوس، السعال الديكي، شلل الأطفال" },
  { id: "v4", name: "DTP + Polio (الجرعة الثانية)", ageMonths: 3, description: "الشهر الثالث" },
  { id: "v5", name: "DTP + Polio (الجرعة الثالثة) + المكورات الرئوية", ageMonths: 4, description: "الشهر الرابع" },
  { id: "v6", name: "DTP + Polio (الجرعة الرابعة) + المكورات الرئوية", ageMonths: 6, description: "الشهر السادس" },
  { id: "v7", name: "المكورات السحائية + فيتامين A", ageMonths: 9, description: "الشهر التاسع" },
  { id: "v8", name: "الحصبة والنكاف والحصبة الألمانية (MMR)", ageMonths: 12, description: "في الشهر 12-15" },
  { id: "v9", name: "الجديري المائي + هيباتايتس A", ageMonths: 18, description: "في الشهر 18" },
];

export const ppDepresssionSigns = [
  "الحزن الشديد الذي لا يتحسن بعد أسبوعين",
  "البكاء المتكرر بلا سبب واضح",
  "الشعور بأنك لا تستطيعين الاهتمام بطفلك",
  "قلق شديد وأفكار سلبية متكررة",
  "صعوبة في النوم حتى عندما ينام الطفل",
  "فقدان الشهية أو الإفراط في الأكل",
  "الشعور بالذنب الشديد أو عدم الكفاءة",
  "أفكار بإيذاء النفس أو الطفل (اطلبي المساعدة فورًا)",
];

export const babyCareBasics = [
  {
    id: "bc1",
    title: "العناية بالسرة",
    content: "حافظي على جفاف منطقة السرة. نظفيها بالكحول المخصص إذا كانت هناك إفرازات. ستسقط عادة في غضون 7-14 يومًا.",
    emoji: "🩹",
  },
  {
    id: "bc2",
    title: "الاستحمام الأول",
    content: "لا يحتاج المولود لحمام كامل يوميًا. المسح بالماء الدافئ يكفي في الأسبوع الأول حتى تلتئم السرة.",
    emoji: "🛁",
  },
  {
    id: "bc3",
    title: "نوم آمن",
    content: "يجب أن ينام الطفل دائمًا على ظهره، على سطح مستوٍ وصلب، بعيدًا عن الوسائد أو الألعاب المحشوة.",
    emoji: "😴",
  },
  {
    id: "bc4",
    title: "تغيير الحفاظ",
    content: "غيري الحفاظ كل 2-3 ساعات أو فور اتساخه لمنع الطفح الجلدي. استخدمي ماء دافئاً وقطناً بدلاً من المناديل المعطرة.",
    emoji: "👶",
  },
  {
    id: "bc5",
    title: "مغص الرضع (الكوليك)",
    content: "مساج البطن اللطيف، تحريك الأرجل كالدراجة، أو ضجيج أبيض (White Noise) قد يهدئ صراخ الطفل المسائي.",
    emoji: "🧿",
  },
  {
    id: "bc6",
    title: "تمارين البطن (Tummy Time)",
    content: "ابدئي بوضع طفلك على بطنه لدقائق قليلة وهو مستيقظ لتقوية عضلات الرقبة والكتفين.",
    emoji: "💪",
  },
  {
    id: "bc7",
    title: "فهم لغة البكاء",
    content: "البكاء هو وسيلة التواصل الوحيدة. قد يكون جوعاً، حفاظاً مبتلاً، رغبة في النوم، أو مجرد حاجة للحضن.",
    emoji: "📢",
  },
  {
    id: "bc8",
    title: "درجة الحرارة المثالية",
    content: "احرصي على أن تكون غرفة الطفل بين 20-22 درجة مئوية. تجنبي المبالغة في تدفئته بالملابس.",
    emoji: "🌡️",
  },
  {
    id: "bc9",
    title: "ملابس الطفل",
    content: "اختاري دائماً القطن 100%. تجنبي الملابس ذات الخيوط الطويلة أو الأزرار الصغيرة التي قد تسبب الاختناق.",
    emoji: "👕",
  },
  {
    id: "bc10",
    title: "الخروج من المنزل",
    content: "لا مانع من خروج الطفل في نزهة قصيرة في جو معتدل. تجنبي الأماكن المزدحمة والمغلقة في الشهور الأولى.",
    emoji: "🌳",
  },
];
