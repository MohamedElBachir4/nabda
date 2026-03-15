import { useState, useEffect, useCallback } from "react";
import { supabase } from "../lib/supabase";
import type { User } from "@supabase/supabase-js";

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

export function useAppointments(user: User | null) {
  const [appointments, setAppointments] = useState<SupabaseAppointment[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchAppointments = useCallback(async () => {
    if (!user) return;
    setLoading(true);
    const { data, error } = await supabase
      .from("appointments")
      .select("*")
      .eq("user_id", user.id)
      .order("date", { ascending: true });
    
    if (!error && data) {
      setAppointments(data as SupabaseAppointment[]);
    }
    setLoading(false);
  }, [user]);

  useEffect(() => {
    fetchAppointments();
  }, [fetchAppointments]);

  const addAppointment = async (appt: Omit<SupabaseAppointment, "id" | "user_id" | "created_at">) => {
    if (!user) return;
    const { data, error } = await supabase
      .from("appointments")
      .insert({ ...appt, user_id: user.id })
      .select()
      .single();
    
    if (!error && data) {
      setAppointments((prev) => [...prev, data as SupabaseAppointment].sort((a,b) => new Date(a.date).getTime() - new Date(b.date).getTime()));
    }
  };

  const toggleAppointment = async (id: string, completed: boolean) => {
    const { error } = await supabase
      .from("appointments")
      .update({ completed })
      .eq("id", id);
    
    if (!error) {
      setAppointments((prev) => prev.map(a => a.id === id ? { ...a, completed } : a));
    }
  };

  const deleteAppointment = async (id: string) => {
    const { error } = await supabase.from("appointments").delete().eq("id", id);
    if (!error) {
      setAppointments((prev) => prev.filter(a => a.id !== id));
    }
  };

  return { appointments, loading, addAppointment, toggleAppointment, deleteAppointment, refetch: fetchAppointments };
}
