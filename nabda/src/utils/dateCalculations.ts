/**
 * Calculate pregnancy week from Last Menstrual Period (LMP) date
 */
export function calculatePregnancyWeek(lmpDate: Date): number {
  const today = new Date();
  const diffTime = today.getTime() - lmpDate.getTime();
  const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
  
  if (diffDays < 0) return 1;
  
  // Return current week (e.g., day 0-6 is week 1)
  return Math.floor(diffDays / 7) + 1;
}

/**
 * Calculate Expected Due Date (EDD) - 40 weeks from LMP
 */
export function calculateEDD(lmpDate: Date): Date {
  const edd = new Date(lmpDate);
  edd.setDate(edd.getDate() + 280); // 40 weeks = 280 days
  return edd;
}

/**
 * Get days until due date
 */
export function getDaysUntilDue(edd: Date): number {
  const today = new Date();
  const diffTime = edd.getTime() - today.getTime();
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
}

/**
 * Get current trimester based on week
 */
export function getTrimester(week: number): 1 | 2 | 3 {
  if (week <= 13) return 1;
  if (week <= 27) return 2;
  return 3;
}

/**
 * Format date in Arabic
 */
export function formatDateArabic(date: Date): string {
  return new Intl.DateTimeFormat("ar-SA", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(date);
}

/**
 * Format week display in Arabic
 */
export function formatWeekArabic(week: number): string {
  return `الأسبوع ${week}`;
}

/**
 * Get pregnancy progress percentage (0-100)
 */
export function getPregnancyProgress(week: number): number {
  return Math.min(Math.round((week / 40) * 100), 100);
}
