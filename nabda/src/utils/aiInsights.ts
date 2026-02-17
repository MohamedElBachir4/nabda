// AI-powered insights and recommendations engine
import { User } from "../types";
import {
  BloodPressureReading,
  BloodSugarReading,
  WeightReading,
} from "./medicalRecordsData";
import { Appointment } from "./appointmentsData";

export type InsightType =
  | "health"
  | "nutrition"
  | "exercise"
  | "warning"
  | "tip"
  | "milestone";
export type InsightPriority = "low" | "medium" | "high" | "urgent";

export interface AIInsight {
  id: string;
  type: InsightType;
  priority: InsightPriority;
  title: string;
  description: string;
  icon: string;
  actionable: boolean;
  action?: {
    type:
      | "schedule_appointment"
      | "read_article"
      | "track_symptom"
      | "call_doctor";
    label: string;
    data?: any;
  };
  timestamp: Date;
}

// Smart Daily Tips based on pregnancy week
export function generateDailyTip(week: number): AIInsight {
  const tips: Record<
    string,
    { title: string; description: string; icon: string }
  > = {
    // First Trimester (1-13)
    "1-6": {
      title: "حمض الفوليك ضروري الآن",
      description:
        "تناولي 400 ميكروغرام من حمض الفوليك يوميًا لمنع العيوب الخلقية في الأنبوب العصبي للجنين.",
      icon: "💊",
    },
    "7-9": {
      title: "الغثيان الصباحي طبيعي",
      description:
        "تناولي وجبات صغيرة متكررة وتجنبي المعدة الفارغة. جربي الزنجبيل أو البسكويت الجاف.",
      icon: "🤢",
    },
    "10-13": {
      title: "موعد الفحص الأول",
      description:
        "حان وقت أول فحص بالموجات فوق الصوتية! ستسمعين نبضات قلب طفلك لأول مرة.",
      icon: "🔊",
    },
    // Second Trimester (14-27)
    "14-17": {
      title: "الطاقة تعود!",
      description:
        "الثلث الثاني غالبًا ما يكون الأكثر راحة. استغلي هذه الفترة للتحضير لقدوم الطفل.",
      icon: "⚡",
    },
    "18-22": {
      title: "قد تشعرين بالحركة الأولى",
      description:
        "الركلات الأولى تشبه فقاعات أو فراشات في البطن. سجلي هذه اللحظة الخاصة!",
      icon: "🦋",
    },
    "23-27": {
      title: "فحص السكري",
      description:
        "حان وقت فحص سكري الحمل. اتبعي تعليمات طبيبتك للصيام قبل الفحص.",
      icon: "🩸",
    },
    // Third Trimester (28-40)
    "28-32": {
      title: "راقبي حركة الجنين",
      description:
        "ابدئي بعد الركلات يوميًا. يجب أن تشعري بـ 10 حركات خلال ساعتين.",
      icon: "👶",
    },
    "33-36": {
      title: "جهزي حقيبة المستشفى",
      description:
        "ابدئي بتجهيز حقيبة المستشفى الآن. راجعي قائمة المستلزمات في قسم الاستعداد للولادة.",
      icon: "🎒",
    },
    "37-40": {
      title: "الطفل قد يأتي في أي وقت!",
      description:
        "أنت في الفترة الكاملة الآن. راقبي علامات المخاض وكوني مستعدة للذهاب للمستشفى.",
      icon: "🚨",
    },
  };

  // Determine which range the week falls into
  let selectedTip = tips["1-6"];
  if (week >= 1 && week <= 6) selectedTip = tips["1-6"];
  else if (week >= 7 && week <= 9) selectedTip = tips["7-9"];
  else if (week >= 10 && week <= 13) selectedTip = tips["10-13"];
  else if (week >= 14 && week <= 17) selectedTip = tips["14-17"];
  else if (week >= 18 && week <= 22) selectedTip = tips["18-22"];
  else if (week >= 23 && week <= 27) selectedTip = tips["23-27"];
  else if (week >= 28 && week <= 32) selectedTip = tips["28-32"];
  else if (week >= 33 && week <= 36) selectedTip = tips["33-36"];
  else if (week >= 37 && week <= 40) selectedTip = tips["37-40"];

  return {
    id: `daily-tip-${Date.now()}`,
    type: "tip",
    priority: "medium",
    title: selectedTip.title,
    description: selectedTip.description,
    icon: selectedTip.icon,
    actionable: false,
    timestamp: new Date(),
  };
}

// Symptom Severity Checker
export interface Symptom {
  name: string;
  severity: "mild" | "moderate" | "severe";
  duration: "minutes" | "hours" | "days";
  additionalSymptoms?: string[];
}

export function analyzeSymptom(symptom: Symptom): AIInsight {
  const urgentSymptoms = [
    "نزيف شديد",
    "ألم حاد في البطن",
    "صداع شديد مع تشوش الرؤية",
    "انخفاض حركة الجنين",
    "تسرب السائل الأمنيوسي",
    "حمى فوق 38 درجة",
  ];

  const concerningSymptoms = [
    "نزيف خفيف",
    "تورم مفاجئ",
    "ألم عند التبول",
    "قيء مستمر",
    "دوخة شديدة",
  ];

  const isUrgent = urgentSymptoms.some((s) =>
    symptom.name.toLowerCase().includes(s.toLowerCase()),
  );
  const isConcerning = concerningSymptoms.some((s) =>
    symptom.name.toLowerCase().includes(s.toLowerCase()),
  );

  if (isUrgent || symptom.severity === "severe") {
    return {
      id: `symptom-${Date.now()}`,
      type: "warning",
      priority: "urgent",
      title: "اتصلي بطبيبتك فورًا!",
      description: `${symptom.name} قد يكون علامة على مشكلة تحتاج عناية طبية عاجلة.`,
      icon: "🚨",
      actionable: true,
      action: {
        type: "call_doctor",
        label: "اتصلي بالطبيبة",
      },
      timestamp: new Date(),
    };
  }

  if (isConcerning || symptom.severity === "moderate") {
    return {
      id: `symptom-${Date.now()}`,
      type: "warning",
      priority: "high",
      title: "راقبي هذا العرض",
      description: `${symptom.name} يحتاج متابعة. إذا استمر أو ازداد سوءًا، اتصلي بطبيبتك.`,
      icon: "⚠️",
      actionable: true,
      action: {
        type: "schedule_appointment",
        label: "حددي موعدًا",
      },
      timestamp: new Date(),
    };
  }

  return {
    id: `symptom-${Date.now()}`,
    type: "health",
    priority: "low",
    title: "عرض طبيعي",
    description: `${symptom.name} شائع في الحمل. جربي الراحة وشرب الماء. إذا قلقت، استشيري طبيبتك.`,
    icon: "✅",
    actionable: false,
    timestamp: new Date(),
  };
}

// Auto-Appointment Suggestions
export function suggestAppointments(week: number): AIInsight[] {
  const suggestions: AIInsight[] = [];

  // First trimester appointments
  if (week === 8) {
    suggestions.push({
      id: `appt-suggest-${week}`,
      type: "health",
      priority: "high",
      title: "حددي موعد الفحص الأول",
      description:
        "في الأسبوع 8-10، يجب إجراء أول فحص بالموجات فوق الصوتية للتأكد من صحة الحمل.",
      icon: "🔊",
      actionable: true,
      action: {
        type: "schedule_appointment",
        label: "حددي موعدًا",
        data: { type: "ultrasound", suggestedWeek: 8 },
      },
      timestamp: new Date(),
    });
  }

  // Glucose test
  if (week === 24) {
    suggestions.push({
      id: `appt-suggest-${week}`,
      type: "health",
      priority: "high",
      title: "فحص سكري الحمل",
      description:
        "في الأسبوع 24-28، يجب إجراء فحص تحمل الجلوكوز للكشف عن سكري الحمل.",
      icon: "🩸",
      actionable: true,
      action: {
        type: "schedule_appointment",
        label: "حددي موعدًا",
        data: { type: "lab", testName: "فحص السكر" },
      },
      timestamp: new Date(),
    });
  }

  // Third trimester weekly visits
  if (week >= 36) {
    suggestions.push({
      id: `appt-suggest-${week}`,
      type: "health",
      priority: "medium",
      title: "زيارات أسبوعية",
      description:
        "من الأسبوع 36 فصاعدًا، يُنصح بزيارة الطبيبة أسبوعيًا لمراقبة تقدم الحمل.",
      icon: "📅",
      actionable: true,
      action: {
        type: "schedule_appointment",
        label: "حددي موعدًا",
        data: { type: "doctor", recurring: "weekly" },
      },
      timestamp: new Date(),
    });
  }

  return suggestions;
}

// Weight Gain Predictor
export function predictWeightGain(
  currentWeight: number,
  initialWeight: number,
  currentWeek: number,
  targetWeek: number = 40,
): AIInsight {
  const currentGain = currentWeight - initialWeight;
  const weeksElapsed = currentWeek;
  const weeksRemaining = targetWeek - currentWeek;

  // Calculate rate of gain
  const ratePerWeek = currentGain / weeksElapsed;
  const predictedFinalGain = currentGain + ratePerWeek * weeksRemaining;

  // Healthy range: 11-16 kg for normal BMI
  const healthyMin = 11;
  const healthyMax = 16;

  let priority: InsightPriority = "low";
  let title = "زيادة الوزن طبيعية";
  let description = `بناءً على معدل زيادتك الحالي (${ratePerWeek.toFixed(2)} كجم/أسبوع)، من المتوقع أن تكتسبي ${predictedFinalGain.toFixed(1)} كجم بحلول الأسبوع ${targetWeek}.`;

  if (predictedFinalGain < healthyMin) {
    priority = "medium";
    title = "قد تحتاجين لزيادة أكثر";
    description +=
      " هذا أقل من المعدل الموصى به. استشيري طبيبتك حول زيادة السعرات الحرارية الصحية.";
  } else if (predictedFinalGain > healthyMax) {
    priority = "medium";
    title = "راقبي زيادة الوزن";
    description +=
      " هذا أعلى من المعدل الموصى به. ركزي على الأطعمة المغذية وتجنبي السعرات الفارغة.";
  } else {
    description += " هذا ضمن النطاق الصحي الموصى به (11-16 كجم).";
  }

  return {
    id: `weight-predict-${Date.now()}`,
    type: "health",
    priority,
    title,
    description,
    icon: "⚖️",
    actionable: priority !== "low",
    action:
      priority !== "low"
        ? {
            type: "read_article",
            label: "اقرئي المزيد",
            data: { articleId: "1" }, // Nutrition article
          }
        : undefined,
    timestamp: new Date(),
  };
}

// Blood Pressure Analysis
export function analyzeBPTrend(
  readings: BloodPressureReading[],
): AIInsight | null {
  if (readings.length < 3) return null;

  const recent = readings.slice(-3);
  const avgSystolic =
    recent.reduce((sum, r) => sum + r.systolic, 0) / recent.length;
  const avgDiastolic =
    recent.reduce((sum, r) => sum + r.diastolic, 0) / recent.length;

  // Check for concerning trends
  const isRising =
    recent[2].systolic > recent[1].systolic &&
    recent[1].systolic > recent[0].systolic;
  const isHigh = avgSystolic > 140 || avgDiastolic > 90;

  if (isHigh || isRising) {
    return {
      id: `bp-analysis-${Date.now()}`,
      type: "warning",
      priority: isHigh ? "urgent" : "high",
      title: isHigh ? "ضغط الدم مرتفع" : "ضغط الدم في ارتفاع",
      description: isHigh
        ? `متوسط قراءاتك الأخيرة ${avgSystolic.toFixed(0)}/${avgDiastolic.toFixed(0)} أعلى من الطبيعي. اتصلي بطبيبتك فورًا.`
        : `ضغط دمك في ارتفاع تدريجي. راقبيه عن كثب واستشيري طبيبتك.`,
      icon: "🩺",
      actionable: true,
      action: {
        type: isHigh ? "call_doctor" : "schedule_appointment",
        label: isHigh ? "اتصلي بالطبيبة" : "حددي موعدًا",
      },
      timestamp: new Date(),
    };
  }

  return {
    id: `bp-analysis-${Date.now()}`,
    type: "health",
    priority: "low",
    title: "ضغط الدم طبيعي",
    description: `متوسط قراءاتك الأخيرة ${avgSystolic.toFixed(0)}/${avgDiastolic.toFixed(0)} ضمن النطاق الصحي.`,
    icon: "✅",
    actionable: false,
    timestamp: new Date(),
  };
}

// Smart Article Recommendations
export function recommendArticles(
  week: number,
  recentSymptoms: string[] = [],
  readHistory: string[] = [],
): string[] {
  const recommendations: string[] = [];

  // Week-based recommendations
  if (week <= 13) {
    recommendations.push("1", "3"); // Folic acid, morning sickness
  } else if (week <= 27) {
    recommendations.push("2", "5"); // Mental health, partner support
  } else {
    recommendations.push("6"); // Religious content for preparation
  }

  // Symptom-based
  if (recentSymptoms.includes("قلق") || recentSymptoms.includes("توتر")) {
    recommendations.push("2"); // Mental health article
  }

  // Avoid already read articles
  return recommendations.filter((id) => !readHistory.includes(id));
}

// Generate all insights for dashboard
export function generateAllInsights(
  user: User,
  bpReadings: BloodPressureReading[],
  weightReadings: WeightReading[],
): AIInsight[] {
  const insights: AIInsight[] = [];

  // Daily tip
  insights.push(generateDailyTip(user.currentWeek));

  // Appointment suggestions
  insights.push(...suggestAppointments(user.currentWeek));

  // BP analysis
  const bpInsight = analyzeBPTrend(bpReadings);
  if (bpInsight) insights.push(bpInsight);

  // Weight prediction
  if (weightReadings.length >= 2) {
    const latest = weightReadings[weightReadings.length - 1];
    const initial = weightReadings[0];
    insights.push(
      predictWeightGain(latest.weight, initial.weight, user.currentWeek),
    );
  }

  // Sort by priority
  const priorityOrder = { urgent: 0, high: 1, medium: 2, low: 3 };
  return insights.sort(
    (a, b) => priorityOrder[a.priority] - priorityOrder[b.priority],
  );
}
