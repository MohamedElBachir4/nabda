import { useState, useEffect } from "react";
import { api } from "../lib/api";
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
  const { user } = useAuth();
  const [logs, setLogs] = useState<BabyCareLog[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchLogs = async () => {
    if (!user?.id) return;
    try {
      setLoading(true);
      const data = await api<BabyCareLog[]>("/baby-care");
      setLogs(data || []);
    } catch (error) {
      console.error("Error fetching baby care logs:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLogs();
  }, [user?.id]);

  const addLog = async (
    type: "diaper" | "bath" | "sleep" | "other",
    note: string = "",
    occurred_at: Date = new Date(),
  ) => {
    if (!user?.id) return;
    const data = await api<BabyCareLog>("/baby-care", {
      method: "POST",
      body: JSON.stringify({
        type,
        note,
        occurred_at: occurred_at.toISOString(),
      }),
    });
    setLogs((prev) => [data, ...prev]);
    return data;
  };

  const deleteLog = async (id: string) => {
    await api(`/baby-care/${id}`, { method: "DELETE" });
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
