import { Platform } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

const REMINDER_PREFS_KEY = "nabda_reminder_prefs";
const PENDING_WEB_KEY = "nabda_pending_web_notifs";

/** Browsers clamp setTimeout above ~24.8 days; keep a safe margin. */
const MAX_TIMEOUT_MS = 24 * 60 * 60 * 1000;

export type ReminderPrefs = {
  water: boolean;
  vitamin: boolean;
  bp: boolean;
  glucose: boolean;
};

export type ScheduledReminderInfo = {
  id: string;
  kind: "appointment" | "daily";
  title: string;
  body: string;
  at: number;
  appointmentId?: string;
  label: string;
};

type PendingWebNotif = {
  id: string;
  title: string;
  body: string;
  at: number;
  kind?: "appointment" | "daily";
  appointmentId?: string;
  label?: string;
};

const DEFAULT_PREFS: ReminderPrefs = {
  water: true,
  vitamin: false,
  bp: false,
  glucose: false,
};

export const DAILY_REMINDER_JOBS: {
  key: keyof ReminderPrefs;
  title: string;
  body: string;
  hour: number;
  minute: number;
  label: string;
}[] = [
  {
    key: "water",
    title: "تذكير الماء — تسعة أشهر بأمان",
    body: "حان وقت شرب كوب ماء",
    hour: 10,
    minute: 0,
    label: "تذكير الماء · 10:00 صباحًا",
  },
  {
    key: "vitamin",
    title: "تذكير الفيتامين — تسعة أشهر بأمان",
    body: "لا تنسي فيتامينك اليومي",
    hour: 8,
    minute: 0,
    label: "تذكير الفيتامين · 8:00 صباحًا",
  },
  {
    key: "bp",
    title: "تذكير قياس الضغط — تسعة أشهر بأمان",
    body: "وقتكِ لقياس الضغط",
    hour: 9,
    minute: 0,
    label: "قياس الضغط · 9:00 صباحًا",
  },
  {
    key: "glucose",
    title: "تذكير قياس السكر — تسعة أشهر بأمان",
    body: "حان وقت قياس السكر",
    hour: 7,
    minute: 0,
    label: "قياس السكر · 7:00 صباحًا",
  },
];

let Notifications: any = null;
try {
  Notifications = require("expo-notifications");
  if (Notifications?.setNotificationHandler) {
    Notifications.setNotificationHandler({
      handleNotification: async () => ({
        shouldShowAlert: true,
        shouldPlaySound: true,
        shouldSetBadge: false,
        shouldShowBanner: true,
        shouldShowList: true,
      }),
    });
  }
} catch {
  Notifications = null;
}

const webTimerIds = new Map<string, number>();

export async function getReminderPrefs(): Promise<ReminderPrefs> {
  try {
    const raw = await AsyncStorage.getItem(REMINDER_PREFS_KEY);
    return raw ? { ...DEFAULT_PREFS, ...JSON.parse(raw) } : DEFAULT_PREFS;
  } catch {
    return DEFAULT_PREFS;
  }
}

export async function saveReminderPrefs(prefs: ReminderPrefs): Promise<void> {
  await AsyncStorage.setItem(REMINDER_PREFS_KEY, JSON.stringify(prefs));
}

export async function ensureNotificationPermission(): Promise<boolean> {
  if (Platform.OS === "web") {
    if (typeof window === "undefined" || !("Notification" in window)) return false;
    if (Notification.permission === "granted") return true;
    if (Notification.permission === "denied") return false;
    const result = await Notification.requestPermission();
    return result === "granted";
  }

  if (!Notifications) return false;
  const current = await Notifications.getPermissionsAsync();
  if (current.granted) return true;
  const asked = await Notifications.requestPermissionsAsync();
  return !!asked.granted;
}

export function getNotificationPermissionState(): string {
  if (Platform.OS === "web") {
    if (typeof window === "undefined" || !("Notification" in window)) return "unsupported";
    return Notification.permission;
  }
  return "unknown";
}

function showWebNotification(title: string, body: string, tag?: string) {
  if (typeof window === "undefined" || !("Notification" in window)) return false;
  if (Notification.permission !== "granted") return false;
  try {
    // eslint-disable-next-line no-new
    new Notification(title, {
      body,
      dir: "rtl",
      lang: "ar",
      tag: tag || `nabda-${Date.now()}`,
      requireInteraction: false,
    });
    return true;
  } catch {
    return false;
  }
}

async function readPendingWeb(): Promise<PendingWebNotif[]> {
  try {
    const raw = await AsyncStorage.getItem(PENDING_WEB_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

async function writePendingWeb(items: PendingWebNotif[]) {
  await AsyncStorage.setItem(PENDING_WEB_KEY, JSON.stringify(items));
}

function clearWebTimer(id: string) {
  const existing = webTimerIds.get(id);
  if (existing != null && typeof window !== "undefined") {
    window.clearTimeout(existing);
  }
  webTimerIds.delete(id);
}

async function removePendingByPrefix(prefix: string) {
  const pending = await readPendingWeb();
  const keep = pending.filter((p) => !p.id.startsWith(prefix));
  for (const p of pending) {
    if (p.id.startsWith(prefix)) clearWebTimer(p.id);
  }
  await writePendingWeb(keep);
}

async function queueWebNotification(item: PendingWebNotif) {
  if (typeof window === "undefined") return;

  clearWebTimer(item.id);

  const delay = item.at - Date.now();
  if (delay <= 0) {
    // Due now or overdue by a short window — fire once
    if (delay > -2 * 60 * 1000) {
      showWebNotification(item.title, item.body, item.id);
    }
    const pending = await readPendingWeb();
    await writePendingWeb(pending.filter((p) => p.id !== item.id));
    return;
  }

  const pending = await readPendingWeb();
  const next = pending.filter((p) => p.id !== item.id);
  next.push(item);
  await writePendingWeb(next);

  if (delay > MAX_TIMEOUT_MS) {
    // Too far for setTimeout — stored for later hydrate when nearer
    return;
  }

  const timer = window.setTimeout(async () => {
    showWebNotification(item.title, item.body, item.id);
    webTimerIds.delete(item.id);
    const left = await readPendingWeb();
    await writePendingWeb(left.filter((p) => p.id !== item.id));

    // Re-arm daily reminders for the next day
    if (item.id.startsWith("daily-") && item.kind === "daily") {
      const prefs = await getReminderPrefs();
      await syncDailyHealthReminders(prefs, { silent: true });
    }
  }, delay);
  webTimerIds.set(item.id, timer);
}

function nextDailyAt(hour: number, minute = 0): Date {
  const when = new Date();
  when.setSeconds(0, 0);
  when.setHours(hour, minute, 0, 0);
  if (when.getTime() <= Date.now()) when.setDate(when.getDate() + 1);
  return when;
}

async function scheduleNativeAt(
  title: string,
  body: string,
  when: Date,
  identifier: string,
) {
  if (!Notifications) return null;
  if (when.getTime() <= Date.now() + 2000) return null;

  try {
    return await Notifications.scheduleNotificationAsync({
      content: { title, body, sound: true },
      trigger: {
        type: Notifications.SchedulableTriggerInputTypes?.DATE ?? "date",
        date: when,
      },
      identifier,
    });
  } catch {
    const seconds = Math.max(1, Math.floor((when.getTime() - Date.now()) / 1000));
    return Notifications.scheduleNotificationAsync({
      content: { title, body, sound: true },
      trigger: {
        type: Notifications.SchedulableTriggerInputTypes?.TIME_INTERVAL ?? "timeInterval",
        seconds,
      },
      identifier,
    });
  }
}

async function cancelNativeByPrefix(prefix: string) {
  if (!Notifications) return;
  try {
    const scheduled = await Notifications.getAllScheduledNotificationsAsync();
    for (const n of scheduled) {
      const id = String(n.identifier || "");
      if (id.startsWith(prefix)) {
        await Notifications.cancelScheduledNotificationAsync(id);
      }
    }
  } catch {
    // ignore
  }
}

export async function cancelAppointmentReminders(appointmentId: string) {
  const pending = await readPendingWeb();
  const keep = pending.filter(
    (p) => p.appointmentId !== appointmentId && !p.id.includes(appointmentId),
  );
  for (const p of pending) {
    if (p.appointmentId === appointmentId || p.id.includes(appointmentId)) {
      clearWebTimer(p.id);
    }
  }
  await writePendingWeb(keep);

  if (Notifications) {
    for (const suffix of ["day", "hour", "at"]) {
      try {
        await Notifications.cancelScheduledNotificationAsync(`appt-${suffix}-${appointmentId}`);
      } catch {
        // ignore
      }
    }
  }
}

/** Schedule real appointment alerts: 24h before + 1h before + at time. */
export async function scheduleAppointmentReminders(appt: {
  id: string;
  title: string;
  date: string | Date;
  type?: string;
}): Promise<{ scheduled: number }> {
  const when = new Date(appt.date);
  if (Number.isNaN(when.getTime()) || when.getTime() <= Date.now()) {
    return { scheduled: 0 };
  }

  const allowed = await ensureNotificationPermission();
  if (!allowed) return { scheduled: 0 };

  // Replace any previous schedule for this appointment
  await cancelAppointmentReminders(appt.id);

  const title = "تذكير موعد — تسعة أشهر بأمان";
  const slots = [
    {
      id: `appt-day-${appt.id}`,
      at: new Date(when.getTime() - 24 * 60 * 60 * 1000),
      body: `غدًا لديكِ موعد: ${appt.title}`,
      label: `قبل الموعد بيوم · ${appt.title}`,
    },
    {
      id: `appt-hour-${appt.id}`,
      at: new Date(when.getTime() - 60 * 60 * 1000),
      body: `بعد ساعة: ${appt.title}`,
      label: `قبل الموعد بساعة · ${appt.title}`,
    },
    {
      id: `appt-at-${appt.id}`,
      at: when,
      body: `حان موعدكِ: ${appt.title}`,
      label: `عند الموعد · ${appt.title}`,
    },
  ];

  let scheduled = 0;
  for (const slot of slots) {
    if (slot.at.getTime() <= Date.now() + 1000) continue;

    if (Platform.OS === "web") {
      await queueWebNotification({
        id: slot.id,
        title,
        body: slot.body,
        at: slot.at.getTime(),
        kind: "appointment",
        appointmentId: appt.id,
        label: slot.label,
      });
      scheduled += 1;
    } else {
      const ok = await scheduleNativeAt(title, slot.body, slot.at, slot.id);
      if (ok) scheduled += 1;
    }
  }

  return { scheduled };
}

/** Re-schedule reminders for all upcoming incomplete appointments. */
export async function resyncAppointmentReminders(
  appointments: { id: string; title: string; date: string | Date; completed?: boolean }[],
): Promise<number> {
  const allowed = await ensureNotificationPermission();
  if (!allowed) return 0;

  // Clear all appointment timers first
  await removePendingByPrefix("appt-");
  await cancelNativeByPrefix("appt-");

  let total = 0;
  const upcoming = appointments.filter(
    (a) => !a.completed && new Date(a.date).getTime() > Date.now(),
  );

  for (const appt of upcoming) {
    const result = await scheduleAppointmentReminders(appt);
    total += result.scheduled;
  }
  return total;
}

/** Daily health reminder notifications based on prefs. */
export async function syncDailyHealthReminders(
  prefs: ReminderPrefs,
  options?: { silent?: boolean },
): Promise<number> {
  const allowed = await ensureNotificationPermission();
  if (!allowed) return 0;

  await removePendingByPrefix("daily-");
  await cancelNativeByPrefix("daily-");

  let count = 0;

  if (Platform.OS === "web") {
    for (const job of DAILY_REMINDER_JOBS) {
      if (!prefs[job.key]) continue;
      const at = nextDailyAt(job.hour, job.minute);
      await queueWebNotification({
        id: `daily-${job.key}`,
        title: job.title,
        body: job.body,
        at: at.getTime(),
        kind: "daily",
        label: job.label,
      });
      count += 1;
    }
    return count;
  }

  if (!Notifications) return 0;

  for (const job of DAILY_REMINDER_JOBS) {
    if (!prefs[job.key]) continue;
    try {
      await Notifications.scheduleNotificationAsync({
        content: { title: job.title, body: job.body, sound: true },
        trigger: {
          type: Notifications.SchedulableTriggerInputTypes?.DAILY ?? "daily",
          hour: job.hour,
          minute: job.minute,
          repeats: true,
        },
        identifier: `daily-${job.key}`,
      });
      count += 1;
    } catch {
      const when = nextDailyAt(job.hour, job.minute);
      await scheduleNativeAt(job.title, job.body, when, `daily-${job.key}`);
      count += 1;
    }
  }

  return count;
}

/** List currently scheduled reminders for UI. */
export async function listScheduledReminders(): Promise<ScheduledReminderInfo[]> {
  if (Platform.OS === "web") {
    const pending = await readPendingWeb();
    return pending
      .filter((p) => p.at > Date.now())
      .sort((a, b) => a.at - b.at)
      .map((p) => ({
        id: p.id,
        kind: p.kind || (p.id.startsWith("daily-") ? "daily" : "appointment"),
        title: p.title,
        body: p.body,
        at: p.at,
        appointmentId: p.appointmentId,
        label: p.label || p.body,
      }));
  }

  if (!Notifications) return [];
  try {
    const scheduled = await Notifications.getAllScheduledNotificationsAsync();
    const out: ScheduledReminderInfo[] = [];
    for (const n of scheduled) {
      const id = String(n.identifier || "");
      const content = n.content || {};
      let at = Date.now();
      const trigger = n.trigger;
      if (trigger?.date) {
        at = new Date(trigger.date).getTime();
      } else if (trigger?.type === "daily" || trigger?.hour != null) {
        at = nextDailyAt(trigger.hour ?? 8, trigger.minute ?? 0).getTime();
      } else if (trigger?.seconds) {
        at = Date.now() + trigger.seconds * 1000;
      }
      out.push({
        id,
        kind: id.startsWith("daily-") ? "daily" : "appointment",
        title: content.title || "تذكير — تسعة أشهر بأمان",
        body: content.body || "",
        at,
        label: content.body || content.title || id,
      });
    }
    return out.sort((a, b) => a.at - b.at);
  } catch {
    return [];
  }
}

/**
 * Full sync on app start / login:
 * - restore web timers
 * - re-apply daily prefs
 * - optionally re-apply appointment list
 */
export async function hydratePendingNotifications(
  appointments?: { id: string; title: string; date: string | Date; completed?: boolean }[],
) {
  const prefs = await getReminderPrefs();
  await syncDailyHealthReminders(prefs, { silent: true });

  if (appointments) {
    await resyncAppointmentReminders(appointments);
    return;
  }

  if (Platform.OS === "web" && typeof window !== "undefined") {
    const pending = await readPendingWeb();
    const now = Date.now();
    const keep: PendingWebNotif[] = [];
    for (const item of pending) {
      if (item.at <= now) {
        if (item.at > now - 2 * 60 * 1000 && Notification.permission === "granted") {
          showWebNotification(item.title, item.body, item.id);
        }
        continue;
      }
      keep.push(item);
      await queueWebNotification(item);
    }
    await writePendingWeb(keep);
  }
}

export function notifyNow(title: string, body: string) {
  if (Platform.OS === "web") {
    showWebNotification(title, body);
    return;
  }
  if (!Notifications) return;
  Notifications.scheduleNotificationAsync({
    content: { title, body, sound: true },
    trigger: null,
  }).catch(() => undefined);
}
