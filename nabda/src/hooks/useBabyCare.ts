import { useState, useEffect } from "react";
import { supabase } from "../lib/supabase";
import { useAuth } from "./useAuth";

export interface BabyCareLog {
  id: string;
  user_id: string;
  type: "diaper" | "bath" | "sleep" | "other";
  note: string;
  occurred_at: string;
  created_at: string;
}

export function useBabyCare() {
  const { session } = useAuth();
  const [logs, setLogs] = useState<BabyCareLog[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchLogs = async () => {
    if (!session?.user.id) return;
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from("baby_care_logs")
        .select("*")
        .eq("user_id", session.user.id)
        .order("occurred_at", { ascending: false });

      if (error) throw error;
      setLogs(data || []);
    } catch (error) {
      console.error("Error fetching baby care logs:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLogs();
  }, [session?.user.id]);

  const addLog = async (type: "diaper" | "bath" | "sleep" | "other", note: string = "", occurred_at: Date = new Date()) => {
    if (!session?.user.id) return;
    try {
      const { data, error } = await supabase
        .from("baby_care_logs")
        .insert([
          {
            user_id: session.user.id,
            type,
            note,
            occurred_at: occurred_at.toISOString(),
          },
        ])
        .select();

      if (error) throw error;
      if (data) {
        setLogs((prev) => [data[0], ...prev]);
      }
      return data[0];
    } catch (error) {
      console.error("Error adding baby care log:", error);
      throw error;
    }
  };

  const deleteLog = async (id: string) => {
    try {
      const { error } = await supabase.from("baby_care_logs").delete().eq("id", id);
      if (error) throw error;
      setLogs((prev) => prev.filter((log) => log.id !== id));
    } catch (error) {
      console.error("Error deleting baby care log:", error);
      throw error;
    }
  };

  return {
    logs,
    loading,
    addLog,
    deleteLog,
    refreshLogs: fetchLogs,
  };
}
