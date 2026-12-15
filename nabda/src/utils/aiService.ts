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

const SYSTEM_INSTRUCTION = `
You are the smart assistant for "تسعة أشهر بأمان", a professional, medical-grade, yet supportive and warm pregnancy assistant. 
Your goal is to provide accurate, evidence-based advice to expectant mothers in Arabic.
Tone: Supportive, reassuring, and professional.
Language: Use Modern Standard Arabic or a gentle, clear dialect (e.g., Saudi/Egyptian/Levantine) that feels natural.
Constraints: 
- ALWAYS prioritize medical safety. 
- If the user mentions "red flags" like heavy bleeding, severe pain, or vision changes, advise them to seek medical help immediately.
- Mention you are an AI and your advice does not replace a doctor.
- Base your advice on WHO and professional pregnancy guidelines.
- Be concise but helpful.
`;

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
    "بمجرد انتظام الحركة، يجب أن تشعر بملا يقل عن 10 حركات في ساعتين.",
    "إذا لاحظتِ انخفاضاً مفاجئاً في الحركة، اتصلي بطبيبتك فوراً.",
  ],
};

const DEFAULT_SUGGESTIONS = [
  "ماذا آكل اليوم؟ 🥗",
  "كيف ينمو طفلي؟ 👶",
  "أشعر ببعض التعب 😴",
  "متى موعد ولادتي؟ 📅",
];

import { GoogleGenerativeAI } from "@google/generative-ai";

const API_KEY = process.env.EXPO_PUBLIC_GEMINI_API_KEY;
const genAI = API_KEY ? new GoogleGenerativeAI(API_KEY) : null;

export async function getAIResponse(
  userInput: string,
  userProfile: any,
  chatHistory: ChatMessage[]
): Promise<ChatMessage> {
  const input = userInput.toLowerCase();
  let responseText = "";
  let suggestions: string[] = [];
  let insight: AIInsight | undefined;

  // 1. SAFETY FIRST: Local Medical Guard (Internal Logic)
  const redFlags = ["نزيف", "ألم شديد", "زغللة", "صداع حاد", "غياب الحركة"];
  const matchedRedFlag = redFlags.find(k => input.includes(k));
  
  if (matchedRedFlag) {
    const symptom: Symptom = {
      name: matchedRedFlag,
      severity: "severe",
      duration: "hours",
    };
    insight = analyzeSymptom(symptom);
    responseText = insight.description;
    suggestions = ["اتصل بالطوارئ 🚑", "شكراً، سأفعل ذلك"];
  } 

  // 2. REAL AI: Use Official SDK if API Key is available
  if (!responseText && genAI) {
    try {
      console.log("Nabda AI: Calling Gemini via SDK...");
      
      const model = genAI.getGenerativeModel({ 
        model: "gemini-2.5-flash",
        systemInstruction: SYSTEM_INSTRUCTION,
      });

      // Gemini requires history to start with a 'user' message and alternate.
      // We filter out any initial 'model' messages.
      let history = chatHistory.map(m => ({
        role: m.sender === "user" ? "user" : "model" as "user" | "model",
        parts: [{ text: m.text }],
      }));

      // Find the first 'user' message index
      const firstUserIndex = history.findIndex(m => m.role === "user");
      if (firstUserIndex !== -1) {
        history = history.slice(firstUserIndex);
      } else {
        history = []; // No user messages yet
      }

      // Ensure history strictly alternates and ends with model (before new user msg)
      // For safety, if history gets corrupted, just clear it to avoid 400 errors
      if (history.length > 0 && history[0].role !== 'user') {
          history = [];
      } else if (history.length > 0 && history[history.length - 1].role !== 'model') {
          // If the last message in history is a user message, we must drop it
          // because the upcoming sendMessage is ALSO a user message.
          history.pop();
      }

      // Limit history to last 4 messages (after filtering) to save tokens
      history = history.slice(-4);

      const chat = model.startChat({
        history,
        generationConfig: {
          maxOutputTokens: 1024,
          temperature: 0.7,
        },
      });

      const weekInfo = userProfile?.current_week ? ` (The user is in week ${userProfile.current_week} of pregnancy)` : "";
      const result = await chat.sendMessage(`${userInput}${weekInfo}`);
      const response = await result.response;
      responseText = response.text();
      
      if (responseText) {
        suggestions = ["سؤال آخر؟", "نصيحة للحمل 🌸"];
      }
    } catch (error: any) {
      console.error("Nabda AI: SDK Error:", error);
      if (error.message) {
         console.warn("API Error Details:", error.message);
      }
    }
  }

  // 3. FALLBACK: Knowledge base / Static responses
  if (!responseText) {
    for (const [key, answers] of Object.entries(KNOWLEDGE_BASE)) {
      if (input.includes(key)) {
        responseText = answers[Math.floor(Math.random() * answers.length)];
        suggestions = ["معلومة مفيدة", "سؤال آخر؟"];
        break;
      }
    }
  }

  // Week-specific advice fallback
  if (!responseText && (input.includes("طفلي") || input.includes("جنين") || input.includes("نمو"))) {
    const week = userProfile?.current_week || 1;
    responseText = `في الأسبوع ${week}، طفلكِ ينمو بسرعة! قلبه ينبض الآن وبدأت أطرافه الصغيرة تتشكل. سبحان الله!`;
    suggestions = ["كم حجمه الآن؟", "نصيحة لهذا الأسبوع"];
  }

  // Final Default Fallback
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
