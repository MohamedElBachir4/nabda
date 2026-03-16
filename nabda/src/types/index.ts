export interface User {
  name?: string;
  lmpDate: Date;
  edd: Date;
  currentWeek: number;
  isFirstPregnancy: boolean;
  previousPregnancies: number;
  weight?: number;
  height?: number;
  medicalConditions: string[];
}

export interface Appointment {
  id: string;
  title: string;
  type: "visit" | "test" | "medication" | "vaccine";
  date: Date;
  time: string;
  description?: string;
  reminders: number[]; // Hours before
  completed: boolean;
}

export interface Reminder {
  id: string;
  type: "water" | "vitamin" | "pressure" | "sugar" | "custom";
  frequency: "daily" | "weekly" | "custom";
  times: string[]; // Time of day
  enabled: boolean;
}

export interface BloodPressure {
  id: string;
  date: Date;
  systolic: number;
  diastolic: number;
}

export interface BloodSugar {
  id: string;
  date: Date;
  value: number;
  type: "fasting" | "postprandial";
}

export interface WeightRecord {
  id: string;
  date: Date;
  weight: number;
}

export interface LabResult {
  id: string;
  name: string;
  result: string;
  date: Date;
  file?: string; // PDF or image path
}

export interface UltrasoundImage {
  id: string;
  week: number;
  date: Date;
  image: string;
  notes?: string;
}

export interface MedicalRecords {
  bloodPressure: BloodPressure[];
  bloodSugar: BloodSugar[];
  weight: WeightRecord[];
  labResults: LabResult[];
  ultrasounds: UltrasoundImage[];
}

export interface JournalEntry {
  id: string;
  date: string; // ISO string
  week: number;
  text: string;
  mood: "happy" | "sad" | "tired" | "anxious" | "loved" | null;
  image_url?: string | null;
  voice_url?: string | null;
}

export interface BabyMessage {
  id: string;
  date: string; // ISO string
  week: number;
  message: string;
  voice_url?: string | null;
}

export interface Journal {
  entries: JournalEntry[];
  babyMessages: BabyMessage[];
}

export interface BabyName {
  id: string;
  name: string;
  gender: "boy" | "girl" | "unisex";
  meaning: string;
  origin: string;
  favorite: boolean;
}

export interface Wellness {
  favoriteNames: string[];
}

export interface FeedingSession {
  id: string;
  date: Date;
  time: string;
  duration: number; // minutes
  breast: "left" | "right" | "both";
  notes?: string;
}

export interface Postpartum {
  feedingSessions: FeedingSession[];
}

export interface ChecklistItem {
  id: string;
  text: string;
  checked: boolean;
  category: "mother" | "baby";
}

export interface LibraryCategory {
  id: string;
  title: string;
  icon: string;
  subcategories: LibrarySubcategory[];
}

export interface LibrarySubcategory {
  id: string;
  title: string;
  articles: LibraryArticle[];
}

export interface LibraryArticle {
  id: string;
  title: string;
  summary: string;
  content: string;
  images?: string[];
  videos?: string[];
  audio?: string;
  sources: string[];
  tags: string[];
}

export interface AppSettings {
  notifications: boolean;
  language: "ar";
  theme: "light" | "dark";
}

export interface AppState {
  user: User;
  appointments: Appointment[];
  reminders: Reminder[];
  medicalRecords: MedicalRecords;
  journal: Journal;
  wellness: Wellness;
  postpartum: Postpartum;
  settings: AppSettings;
}
