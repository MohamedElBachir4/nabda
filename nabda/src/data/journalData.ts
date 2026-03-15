// Journal module data

export type MoodType = "happy" | "sad" | "tired" | "anxious" | "loved";

export interface Mood {
  type: MoodType;
  emoji: string;
  label: string;
  color: string;
}

export interface JournalEntry {
  id: string;
  date: string; // ISO string
  title?: string;
  text: string;
  mood?: MoodType;
  isLetterToBaby: boolean;
  weekNumber?: number;
}

export const moods: Mood[] = [
  { type: "happy", emoji: "😊", label: "سعيدة", color: "#81C784" },
  { type: "loved", emoji: "🥰", label: "بحب", color: "#F06292" },
  { type: "tired", emoji: "😴", label: "متعبة", color: "#FFB74D" },
  { type: "anxious", emoji: "😤", label: "قلقة", color: "#9575CD" },
  { type: "sad", emoji: "😔", label: "حزينة", color: "#64B5F6" },
];

export const reflectionPrompts: string[] = [
  "كيف علمت بخبر حملي؟",
  "ما أجمل لحظة عشتها في حملي حتى الآن؟",
  "ما الأصعب الذي مررت به؟",
  "ماذا أريد أن يعرفه طفلي عن هذه الفترة؟",
  "ما الذي تعلمته عن نفسي من هذه التجربة؟",
  "كيف أتخيل شخصية طفلي؟",
  "ما أكثر شيء أشتاق إليه بعد الولادة؟",
  "ما الشيء الذي تغير في نظرتي للحياة منذ حملت؟",
  "ماذا تمنيت لو أخبرتني أحدهم قبل الحمل؟",
  "كيف تغيرت علاقتي بزوجي منذ الحمل؟",
  "ما أكثر شيء يبهجني عند التفكير بلقاء طفلي؟",
  "ما الأشياء التي أحضّرتها باهتمام لاستقبال المولود؟",
];

export function getMoodByType(type: MoodType): Mood {
  return moods.find((m) => m.type === type) ?? moods[0];
}
