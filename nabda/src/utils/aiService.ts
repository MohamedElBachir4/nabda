import { AIInsight, analyzeSymptom, Symptom } from "./aiInsights";
import { User } from "../types";

export interface ChatMessage {
  id: string;
  text: string;
  sender: "user" | "ai";
  timestamp: Date;
  suggestions?: string[];
  insight?: AIInsight;
}

const KNOWLEDGE_BASE: Record<string, string[]> = {
  "غثيان": [
    "الغثيان الصباحي شائع جداً، خاصة في الثلث الأول.",
    "جربي تناول وجبات صغيرة متكررة بدلاً من 3 وجبات كبيرة.",
    "الزنجبيل (شاي أو بسكويت) يساعد كثيراً في تهدئة المعدة.",
    "تجنبي الروائح القوية والأطعمة الدسمة.",
  ],
  "نوم": [
    "النوم على الجنب الأيسر هو الأفضل لأنه يحسن تدفق الدم للجنين.",
    "استخدمي وسائد الحمل لدعم الظهر والبطن.",
    "قللي من شرب السوائل قبل النوم بساعتين لتقليل عدد مرات الذهاب للحمام.",
  ],
  "تغذية": [
    "ركزي على الأطعمة الغنية بالحديد مثل اللحوم الحمراء والسبانخ.",
    "حمض الفوليك ضروري لنمو الجهاز العصبي للجنين.",
    "تجنبي اللحوم غير المطبوخة جيداً والأجبان غير المبسترة.",
    "اشربي ما لا يقل عن 8-10 أكواب من الماء يومياً.",
  ],
  "رياضة": [
    "المشي لمدة 30 دقيقة يومياً ممتاز لصحتك ولتسهيل الولادة.",
    "تجنبي الرياضات العنيفة أو التي تتطلب توازناً دقيقاً.",
    "اليوغا المخصصة للحوامل تساعد في تقليل التوتر وآلام الظهر.",
  ],
  "حركة الجنين": [
    "تبدأ معظم الأمهات بالشعور بالحركة بين الأسبوع 18-22.",
    "بمجرد انتظام الحركة، يجب أن تشعري بما لا يقل عن 10 حركات في ساعتين.",
    "إذا لاحظتِ انخفاضاً مفاجئاً في الحركة، اتصلي بطبيبتك فوراً.",
  ],
};

const DEFAULT_SUGGESTIONS = [
  "ماذا آكل اليوم؟ 🥗",
  "كيف ينمو طفلي؟ 👶",
  "أشعر ببعض التعب 😴",
  "متى موعد ولادتي؟ 📅",
];

export async function getAIResponse(
  userInput: string,
  userProfile: any,
  chatHistory: ChatMessage[]
): Promise<ChatMessage> {
  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 1000));

  const input = userInput.toLowerCase();
  let responseText = "";
  let suggestions: string[] = [];
  let insight: AIInsight | undefined;

  // 1. Check for symptoms first (Safety First)
  const symptomKeywords = ["ألم", "وجع", "نزيف", "دوخة", "صداع", "غثيان", "تورم"];
  const matchedSymptom = symptomKeywords.find(k => input.includes(k));
  
  if (matchedSymptom) {
    const symptom: Symptom = {
      name: matchedSymptom,
      severity: input.includes("شديد") ? "severe" : input.includes("متوسط") ? "moderate" : "mild",
      duration: "hours",
    };
    insight = analyzeSymptom(symptom);
    responseText = insight.description;
    suggestions = ["شكراً، سأفعل ذلك", "هل هذا خطير؟"];
  } 
  
  // 2. Check knowledge base
  if (!responseText) {
    for (const [key, answers] of Object.entries(KNOWLEDGE_BASE)) {
      if (input.includes(key)) {
        responseText = answers[Math.floor(Math.random() * answers.length)];
        suggestions = ["معلومة مفيدة", "سؤال آخر؟"];
        break;
      }
    }
  }

  // 3. Week-specific advice
  if (!responseText && (input.includes("طفلي") || input.includes("جنين") || input.includes("نمو"))) {
    const week = userProfile?.current_week || 1;
    responseText = `في الأسبوع ${week}، طفلكِ ينمو بسرعة! قلبه ينبض الآن وبدأت أطرافه الصغيرة تتشكل. سبحان الله!`;
    suggestions = ["كم حجمه الآن؟", "نصيحة لهذا الأسبوع"];
  }

  // 4. Default Fallback
  if (!responseText) {
    responseText = "أنا هنا لمساعدتكِ في رحلة حملكِ. يمكنكِ سؤالي عن التغذية، النوم، أو تطور طفلكِ.";
    suggestions = DEFAULT_SUGGESTIONS;
  }

  return {
    id: `ai-${Date.now()}`,
    text: responseText,
    sender: "ai",
    timestamp: new Date(),
    suggestions,
    insight,
  };
}
