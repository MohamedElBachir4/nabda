import { useState, useEffect } from "react";
import { api } from "../lib/api";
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
  const { user } = useAuth();
  const [logs, setLogs] = useState<NursingSession[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchLogs = async () => {
    if (!user?.id) return;
    try {
      setLoading(true);
      const data = await api<NursingSession[]>("/nursing");
      setLogs(data || []);
    } catch (error) {
      console.error("Error fetching nursing logs:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLogs();
  }, [user?.id]);

  const addLog = async (
    started_at: Date,
    duration_minutes: number,
    side: "left" | "right" | "both",
  ) => {
    if (!user?.id) return;
    const data = await api<NursingSession>("/nursing", {
      method: "POST",
      body: JSON.stringify({
        started_at: started_at.toISOString(),
        duration_minutes,
        side,
      }),
    });
    setLogs((prev) => [data, ...prev]);
    return data;
  };

  const deleteLog = async (id: string) => {
    await api(`/nursing/${id}`, { method: "DELETE" });
    setLogs((prev) => prev.filter((log) => log.id !== id));
  };

  return {
    logs,
    loading,
    addLog,
    deleteLog,
    refreshLogs: fetchLogs,
  };
}
