// Medical records data types and structures
export interface BloodPressureReading {
  id: string;
  date: Date;
  systolic: number; // mmHg
  diastolic: number; // mmHg
  heartRate?: number; // bpm
  notes?: string;
}

export interface BloodSugarReading {
  id: string;
  date: Date;
  value: number; // mg/dL
  type: "fasting" | "postprandial" | "random";
  notes?: string;
}

export interface WeightReading {
  id: string;
  date: Date;
  weight: number; // kg
  week: number;
  notes?: string;
}

export interface LabResult {
  id: string;
  date: Date;
  testName: string;
  category: "blood" | "urine" | "ultrasound" | "other";
  results: string;
  doctorNotes?: string;
  fileUri?: string;
}

export interface UltrasoundImage {
  id: string;
  date: Date;
  week: number;
  imageUri: string;
  notes?: string;
  measurements?: {
    crownRumpLength?: number;
    biparietal?: number;
    femurLength?: number;
    abdominalCircumference?: number;
  };
}

// Sample data
export const sampleBloodPressure: BloodPressureReading[] = [
  {
    id: "1",
    date: new Date(2026, 1, 1),
    systolic: 118,
    diastolic: 76,
    heartRate: 72,
  },
  {
    id: "2",
    date: new Date(2026, 1, 8),
    systolic: 120,
    diastolic: 78,
    heartRate: 74,
  },
  {
    id: "3",
    date: new Date(2026, 1, 15),
    systolic: 115,
    diastolic: 75,
    heartRate: 70,
  },
];

export const sampleBloodSugar: BloodSugarReading[] = [
  {
    id: "1",
    date: new Date(2026, 1, 1),
    value: 92,
    type: "fasting",
  },
  {
    id: "2",
    date: new Date(2026, 1, 1),
    value: 128,
    type: "postprandial",
  },
  {
    id: "3",
    date: new Date(2026, 1, 8),
    value: 88,
    type: "fasting",
  },
];

export const sampleWeight: WeightReading[] = [
  {
    id: "1",
    date: new Date(2026, 0, 1),
    weight: 65,
    week: 8,
  },
  {
    id: "2",
    date: new Date(2026, 0, 15),
    weight: 66,
    week: 10,
  },
  {
    id: "3",
    date: new Date(2026, 1, 1),
    weight: 67.5,
    week: 12,
  },
  {
    id: "4",
    date: new Date(2026, 1, 15),
    weight: 68.8,
    week: 14,
  },
];

export const sampleLabResults: LabResult[] = [
  {
    id: "1",
    date: new Date(2026, 0, 15),
    testName: "تحليل دم شامل",
    category: "blood",
    results:
      "الهيموجلوبين: 12.5 g/dL (طبيعي)\nكريات الدم البيضاء: 8,500 (طبيعي)",
  },
  {
    id: "2",
    date: new Date(2026, 1, 1),
    testName: "فحص السكر",
    category: "blood",
    results: "سكر الصيام: 88 mg/dL (طبيعي)\nسكر بعد الأكل: 125 mg/dL (طبيعي)",
  },
  {
    id: "3",
    date: new Date(2026, 1, 10),
    testName: "تحليل بول",
    category: "urine",
    results: "لا توجد بروتينات\nلا توجد عدوى",
  },
];

// Health ranges
export const healthRanges = {
  bloodPressure: {
    systolic: { min: 90, max: 120, ideal: 110 },
    diastolic: { min: 60, max: 80, ideal: 70 },
  },
  bloodSugar: {
    fasting: { min: 70, max: 95, ideal: 85 },
    postprandial: { min: 70, max: 140, ideal: 120 },
    random: { min: 70, max: 140, ideal: 110 },
  },
  heartRate: {
    min: 60,
    max: 100,
    ideal: 75,
  },
};

// Helper functions
export function getBloodPressureStatus(
  systolic: number,
  diastolic: number,
): "low" | "normal" | "high" {
  if (systolic < 90 || diastolic < 60) return "low";
  if (systolic > 140 || diastolic > 90) return "high";
  return "normal";
}

export function getBloodSugarStatus(
  value: number,
  type: BloodSugarReading["type"],
): "low" | "normal" | "high" {
  const range = healthRanges.bloodSugar[type];
  if (value < range.min) return "low";
  if (value > range.max) return "high";
  return "normal";
}

export function calculateWeightGain(
  currentWeight: number,
  initialWeight: number,
): number {
  return currentWeight - initialWeight;
}

export function getWeightGainStatus(
  gainKg: number,
  weeks: number,
): "low" | "normal" | "high" {
  // Recommended weight gain: ~0.5kg per week in 2nd/3rd trimester
  const expectedGain = weeks * 0.4; // Conservative estimate
  if (gainKg < expectedGain * 0.7) return "low";
  if (gainKg > expectedGain * 1.5) return "high";
  return "normal";
}

export function formatDate(date: Date): string {
  return date.toLocaleDateString("ar-EG", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export function formatTime(date: Date): string {
  return date.toLocaleTimeString("ar-EG", {
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function getLatestReading<T extends { date: Date }>(
  readings: T[],
): T | null {
  if (readings.length === 0) return null;
  return readings.reduce((latest, current) =>
    current.date > latest.date ? current : latest,
  );
}

export function getReadingsByDateRange<T extends { date: Date }>(
  readings: T[],
  startDate: Date,
  endDate: Date,
): T[] {
  return readings.filter(
    (reading) => reading.date >= startDate && reading.date <= endDate,
  );
}
