import AsyncStorage from "@react-native-async-storage/async-storage";

const STORAGE_KEYS = {
  USER: "@nabda_user",
  APPOINTMENTS: "@nabda_appointments",
  REMINDERS: "@nabda_reminders",
  MEDICAL_RECORDS: "@nabda_medical_records",
  JOURNAL: "@nabda_journal",
  WELLNESS: "@nabda_wellness",
  POSTPARTUM: "@nabda_postpartum",
  SETTINGS: "@nabda_settings",
  ONBOARDING_COMPLETED: "@nabda_onboarding_completed",
  HOSPITAL_BAG: "@nabda_hospital_bag",
  FIRST_VISIT_DONE: "@nabda_first_visit_done",
};

/**
 * Save data to AsyncStorage
 */
export async function saveData<T>(key: string, data: T): Promise<void> {
  try {
    const jsonValue = JSON.stringify(data);
    await AsyncStorage.setItem(key, jsonValue);
  } catch (error) {
    console.error("Error saving data:", error);
    throw error;
  }
}

/**
 * Load data from AsyncStorage
 */
export async function loadData<T>(key: string): Promise<T | null> {
  try {
    const jsonValue = await AsyncStorage.getItem(key);
    return jsonValue != null ? JSON.parse(jsonValue) : null;
  } catch (error) {
    console.error("Error loading data:", error);
    return null;
  }
}

/**
 * Remove data from AsyncStorage
 */
export async function removeData(key: string): Promise<void> {
  try {
    await AsyncStorage.removeItem(key);
  } catch (error) {
    console.error("Error removing data:", error);
    throw error;
  }
}

/**
 * Clear all app data
 */
export async function clearAllData(): Promise<void> {
  try {
    await AsyncStorage.clear();
  } catch (error) {
    console.error("Error clearing data:", error);
    throw error;
  }
}

export { STORAGE_KEYS };
