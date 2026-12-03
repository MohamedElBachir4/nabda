import { useEffect, useRef } from "react";
import { AppState, Platform } from "react-native";
import { useAuth } from "../hooks/useAuth";
import { api } from "../lib/api";
import {
  hydratePendingNotifications,
  getReminderPrefs,
  syncDailyHealthReminders,
  resyncAppointmentReminders,
} from "../utils/notifications";

type Appt = {
  id: string;
  title: string;
  date: string;
  completed?: boolean;
};

/**
 * Keeps real reminder schedules in sync with saved appointments + daily prefs.
 * Mount once inside the authenticated app tree.
 */
export function ReminderBootstrap() {
  const { user } = useAuth();
  const lastUserId = useRef<string | null>(null);

  useEffect(() => {
    if (!user) {
      lastUserId.current = null;
      return;
    }

    let cancelled = false;

    const sync = async () => {
      try {
        const prefs = await getReminderPrefs();
        await syncDailyHealthReminders(prefs, { silent: true });
        const list = await api<Appt[]>("/appointments");
        if (cancelled) return;
        await resyncAppointmentReminders(Array.isArray(list) ? list : []);
      } catch {
        // ignore — app should stay usable even if reminder sync fails
      }
    };

    // Full hydrate on first mount / user change
    if (lastUserId.current !== user.id) {
      lastUserId.current = user.id;
      hydratePendingNotifications().catch(() => undefined);
    }
    sync();

    const sub = AppState.addEventListener("change", (state) => {
      if (state === "active") sync();
    });

    let visibilityHandler: (() => void) | null = null;
    if (Platform.OS === "web" && typeof document !== "undefined") {
      visibilityHandler = () => {
        if (document.visibilityState === "visible") sync();
      };
      document.addEventListener("visibilitychange", visibilityHandler);
    }

    // Re-check every minute so near-term web timers stay accurate after long idle
    const interval = setInterval(() => {
      if (Platform.OS === "web") sync();
    }, 60_000);

    return () => {
      cancelled = true;
      sub.remove();
      clearInterval(interval);
      if (visibilityHandler) {
        document.removeEventListener("visibilitychange", visibilityHandler);
      }
    };
  }, [user]);

  return null;
}
