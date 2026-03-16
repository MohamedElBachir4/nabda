import { useState, useEffect } from "react";
import { supabase } from "../lib/supabase";
import { useAuth } from "./useAuth";

export interface NursingSession {
  id: string;
  user_id: string;
  started_at: string;
  duration_minutes: number;
  side: "left" | "right" | "both";
  created_at: string;
}

export function useNursingLog() {
  const { session } = useAuth();
  const [logs, setLogs] = useState<NursingSession[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchLogs = async () => {
    if (!session?.user.id) return;
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from("nursing_sessions")
        .select("*")
        .eq("user_id", session.user.id)
        .order("started_at", { ascending: false });

      if (error) throw error;
      setLogs(data || []);
    } catch (error) {
      console.error("Error fetching nursing logs:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLogs();
  }, [session?.user.id]);

  const addLog = async (started_at: Date, duration_minutes: number, side: "left" | "right" | "both") => {
    if (!session?.user.id) return;
    try {
      const { data, error } = await supabase
        .from("nursing_sessions")
        .insert([
          {
            user_id: session.user.id,
            started_at: started_at.toISOString(),
            duration_minutes,
            side,
          },
        ])
        .select();

      if (error) throw error;
      if (data) {
        setLogs((prev) => [data[0], ...prev]);
      }
      return data[0];
    } catch (error) {
      console.error("Error adding nursing log:", error);
      throw error;
    }
  };

  const deleteLog = async (id: string) => {
    try {
      const { error } = await supabase.from("nursing_sessions").delete().eq("id", id);
      if (error) throw error;
      setLogs((prev) => prev.filter((log) => log.id !== id));
    } catch (error) {
      console.error("Error deleting nursing log:", error);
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
