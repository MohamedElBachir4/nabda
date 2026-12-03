import { useState, useEffect, useCallback } from "react";
import { api } from "../lib/api";
import type { AuthUser } from "../types/auth";
import {
  scheduleAppointmentReminders,
  cancelAppointmentReminders,
  resyncAppointmentReminders,
} from "../utils/notifications";

export interface SupabaseAppointment {
  id: string;
  user_id: string;
  title: string;
  type: "visit" | "test" | "medication" | "vaccine";
  date: string;
  description: string | null;
  completed: boolean;
  created_at: string;
}

export function useAppointments(user: AuthUser | null) {
  const [appointments, setAppointments] = useState<SupabaseAppointment[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchAppointments = useCallback(async () => {
    if (!user) {
      setAppointments([]);
      return [];
    }
    setLoading(true);
    try {
      const data = await api<SupabaseAppointment[]>("/appointments");
      const list = Array.isArray(data) ? data : [];
      setAppointments(list);
      return list;
    } catch (error) {
      console.error("Error fetching appointments:", error);
      return [];
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    fetchAppointments();
  }, [fetchAppointments]);

  const addAppointment = async (
    appt: Omit<SupabaseAppointment, "id" | "user_id" | "created_at">,
    options?: { scheduleReminder?: boolean },
  ) => {
    if (!user) throw new Error("يجب تسجيل الدخول أولًا");

    const data = await api<SupabaseAppointment>("/appointments", {
      method: "POST",
      body: JSON.stringify(appt),
    });

    setAppointments((prev) =>
      [...prev, data].sort(
        (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime(),
      ),
    );

    let reminderCount = 0;
    if (options?.scheduleReminder !== false) {
      try {
        const result = await scheduleAppointmentReminders(data);
        reminderCount = result.scheduled;
      } catch (e) {
        console.warn("Failed to schedule reminder:", e);
      }
    }

    return { ...data, reminderCount };
  };

  const toggleAppointment = async (id: string, completed: boolean) => {
    if (!user) throw new Error("يجب تسجيل الدخول أولًا");
    await api(`/appointments/${id}`, {
      method: "PATCH",
      body: JSON.stringify({ completed }),
    });
    setAppointments((prev) =>
      prev.map((a) => (a.id === id ? { ...a, completed } : a)),
    );
    if (completed) {
      await cancelAppointmentReminders(id);
    } else {
      const appt = appointments.find((a) => a.id === id);
      if (appt) {
        await scheduleAppointmentReminders({
          id: appt.id,
          title: appt.title,
          date: appt.date,
          type: appt.type,
        });
      }
    }
  };

  const deleteAppointment = async (id: string) => {
    if (!user) throw new Error("يجب تسجيل الدخول أولًا");
    await api(`/appointments/${id}`, { method: "DELETE" });
    setAppointments((prev) => prev.filter((a) => a.id !== id));
    await cancelAppointmentReminders(id);
  };

  const syncReminders = useCallback(async () => {
    const list = appointments.length ? appointments : await fetchAppointments();
    return resyncAppointmentReminders(list);
  }, [appointments, fetchAppointments]);

  return {
    appointments,
    loading,
    addAppointment,
    toggleAppointment,
    deleteAppointment,
    refetch: fetchAppointments,
    syncReminders,
  };
}
