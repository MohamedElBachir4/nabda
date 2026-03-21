// Appointment types and data
export type AppointmentType =
  | "doctor"
  | "ultrasound"
  | "lab"
  | "vitamin"
  | "water"
  | "measurement"
  | "custom";

export interface Appointment {
  id: string;
  type: AppointmentType;
  title: string;
  description?: string;
  date: Date;
  time: string;
  location?: string;
  doctor?: string;
  notes?: string;
  isRecurring?: boolean;
  recurringPattern?: "daily" | "weekly" | "monthly";
  completed?: boolean;
  reminder?: boolean;
  reminderMinutes?: number; // minutes before
}

export interface Reminder {
  id: string;
  appointmentId: string;
  scheduledTime: Date;
  sent: boolean;
}

// Appointment categories with icons and colors
export const appointmentCategories = [
  {
    type: "doctor" as const,
    title: "موعد طبيب",
    icon: "🩺",
    color: "#64B5F6",
  },
  {
    type: "ultrasound" as const,
    title: "فحص بالموجات",
    icon: "🔊",
    color: "#9575CD",
  },
  {
    type: "lab" as const,
    title: "تحليل مختبر",
    icon: "🧪",
    color: "#E57373",
  },
  {
    type: "vitamin" as const,
    title: "تذكير فيتامين",
    icon: "💊",
    color: "#81C784",
  },
  {
    type: "water" as const,
    title: "شرب الماء",
    icon: "💧",
    color: "#4FC3F7",
  },
  {
    type: "measurement" as const,
    title: "قياس الوزن",
    icon: "⚖️",
    color: "#FFB74D",
  },
  {
    type: "custom" as const,
    title: "موعد آخر",
    icon: "📌",
    color: "#F06292",
  },
];

// Sample appointments
export const sampleAppointments: Appointment[] = [
  {
    id: "1",
    type: "doctor",
    title: "فحص شهري",
    description: "فحص روتيني مع الدكتورة",
    date: new Date(2026, 1, 10, 10, 0), // Feb 10, 2026, 10:00 AM
    time: "10:00 صباحًا",
    location: "عيادة النساء والولادة",
    doctor: "د. فاطمة أحمد",
    reminder: true,
    reminderMinutes: 60,
    completed: false,
  },
  {
    id: "2",
    type: "ultrasound",
    title: "فحص الموجات فوق الصوتية",
    description: "فحص تطور الجنين",
    date: new Date(2026, 1, 15, 14, 30),
    time: "2:30 مساءً",
    location: "مركز الأشعة الطبي",
    reminder: true,
    reminderMinutes: 120,
    completed: false,
  },
  {
    id: "3",
    type: "lab",
    title: "تحليل دم شامل",
    description: "فحص الهيموجلوبين والسكر",
    date: new Date(2026, 1, 12, 8, 0),
    time: "8:00 صباحًا",
    location: "مختبر التحاليل الطبية",
    notes: "صيام 8 ساعات قبل التحليل",
    reminder: true,
    reminderMinutes: 720, // 12 hours
    completed: false,
  },
  {
    id: "4",
    type: "vitamin",
    title: "حمض الفوليك",
    description: "تناول حبة فيتامين",
    date: new Date(2026, 1, 9, 20, 0),
    time: "8:00 مساءً",
    isRecurring: true,
    recurringPattern: "daily",
    reminder: true,
    reminderMinutes: 0,
    completed: true,
  },
  {
    id: "5",
    type: "water",
    title: "شرب الماء",
    description: "اشربي كوب ماء",
    date: new Date(2026, 1, 9, 10, 0),
    time: "10:00 صباحًا",
    isRecurring: true,
    recurringPattern: "daily",
    reminder: true,
    reminderMinutes: 0,
    completed: true,
  },
  {
    id: "6",
    type: "measurement",
    title: "قياس الوزن الأسبوعي",
    description: "سجلي وزنك",
    date: new Date(2026, 1, 11, 7, 0),
    time: "7:00 صباحًا",
    isRecurring: true,
    recurringPattern: "weekly",
    reminder: true,
    reminderMinutes: 0,
    completed: false,
  },
  {
    id: "7",
    type: "ultrasound",
    title: "فحص السونار التفصيلي",
    description: "فحص سلامة أعضاء الجنين (Anomaly Scan)",
    date: new Date(2026, 3, 20, 11, 0),
    time: "11:00 صباحًا",
    location: "مركز الأشعة التخصصي",
    reminder: true,
    reminderMinutes: 1440, // 24h
    completed: false,
  },
  {
    id: "8",
    type: "lab",
    title: "فحص السكر الحملي",
    description: "اختبار تحمل الجلوكوز (GTT)",
    date: new Date(2026, 5, 5, 9, 30),
    time: "9:30 صباحًا",
    location: "المختبر المركزي",
    notes: "يجب الصيام قبل التحليل لمدة 8 ساعات",
    reminder: true,
    reminderMinutes: 720,
    completed: false,
  },
  {
    id: "9",
    type: "vitamin",
    title: "تطعيم التيتانوس والسعال الديكي",
    description: "حقنة Tdap لحماية الجنين",
    date: new Date(2026, 6, 15, 12, 0),
    time: "12:00 مساءً",
    location: "المركز الصحي",
    reminder: true,
    completed: false,
  },
  {
    id: "10",
    type: "lab",
    title: "مسحة بكتيريا GBS",
    description: "فحص روتيني في الأسبوع 36",
    date: new Date(2026, 7, 25, 10, 0),
    time: "10:00 صباحًا",
    location: "عيادة النساء",
    reminder: true,
    completed: false,
  },
];

// Helper functions
export function getAppointmentsByDate(
  appointments: Appointment[],
  date: Date,
): Appointment[] {
  return appointments.filter((apt) => {
    const aptDate = new Date(apt.date);
    return (
      aptDate.getDate() === date.getDate() &&
      aptDate.getMonth() === date.getMonth() &&
      aptDate.getFullYear() === date.getFullYear()
    );
  });
}

export function getUpcomingAppointments(
  appointments: Appointment[],
  limit: number = 5,
): Appointment[] {
  const now = new Date();
  return appointments
    .filter((apt) => new Date(apt.date) >= now && !apt.completed)
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
    .slice(0, limit);
}

export function getTodayAppointments(
  appointments: Appointment[],
): Appointment[] {
  return getAppointmentsByDate(appointments, new Date());
}

export function getAppointmentIcon(type: AppointmentType): string {
  const category = appointmentCategories.find((cat) => cat.type === type);
  return category?.icon || "📌";
}

export function getAppointmentColor(type: AppointmentType): string {
  const category = appointmentCategories.find((cat) => cat.type === type);
  return category?.color || "#F06292";
}

export function formatAppointmentDate(date: Date): string {
  const days = [
    "الأحد",
    "الاثنين",
    "الثلاثاء",
    "الأربعاء",
    "الخميس",
    "الجمعة",
    "السبت",
  ];
  const months = [
    "يناير",
    "فبراير",
    "مارس",
    "أبريل",
    "مايو",
    "يونيو",
    "يوليو",
    "أغسطس",
    "سبتمبر",
    "أكتوبر",
    "نوفمبر",
    "ديسمبر",
  ];

  const dayName = days[date.getDay()];
  const day = date.getDate();
  const month = months[date.getMonth()];

  return `${dayName}، ${day} ${month}`;
}

export function isToday(date: Date): boolean {
  const today = new Date();
  return (
    date.getDate() === today.getDate() &&
    date.getMonth() === today.getMonth() &&
    date.getFullYear() === today.getFullYear()
  );
}

export function isTomorrow(date: Date): boolean {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  return (
    date.getDate() === tomorrow.getDate() &&
    date.getMonth() === tomorrow.getMonth() &&
    date.getFullYear() === tomorrow.getFullYear()
  );
}
