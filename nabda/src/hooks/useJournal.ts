import { useState, useEffect, useCallback } from "react";
import { api } from "../lib/api";
import type { AuthUser } from "../types/auth";

export interface SupabaseJournalEntry {
  id: string;
  date: string;
  week: number;
  text: string;
  mood: "happy" | "sad" | "tired" | "anxious" | "loved" | null;
  image_url?: string | null;
  voice_url?: string | null;
}

export interface SupabaseBabyLetter {
  id: string;
  date: string;
  week: number;
  message: string;
  voice_url?: string | null;
  image_url?: string | null;
}

async function uriToDataUrl(uri: string): Promise<string> {
  if (!uri) return uri;
  if (uri.startsWith("data:")) return uri;
  // Already a remote URL
  if (/^https?:\/\//i.test(uri)) return uri;

  const res = await fetch(uri);
  const blob = await res.blob();
  return await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => resolve(String(reader.result || ""));
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
}

export function useJournal(user: AuthUser | null) {
  const [entries, setEntries] = useState<SupabaseJournalEntry[]>([]);
  const [letters, setLetters] = useState<SupabaseBabyLetter[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchAll = useCallback(async () => {
    if (!user) {
      setEntries([]);
      setLetters([]);
      return;
    }
    setLoading(true);
    try {
      const [e, l] = await Promise.all([
        api<SupabaseJournalEntry[]>("/journal/entries"),
        api<SupabaseBabyLetter[]>("/journal/letters"),
      ]);
      setEntries(Array.isArray(e) ? e : []);
      setLetters(Array.isArray(l) ? l : []);
    } catch (error) {
      console.error("Error fetching journal data:", error);
      throw error;
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    fetchAll().catch(() => undefined);
  }, [fetchAll]);

  /** Persist local/blob media as data URL so it survives in Neon. */
  const uploadFile = async (_bucket: string, uri: string, _fileName: string) => {
    try {
      return await uriToDataUrl(uri);
    } catch (e) {
      console.warn("Media encode failed, saving without media:", e);
      return null;
    }
  };

  const addEntry = async (entry: Omit<SupabaseJournalEntry, "id">) => {
    if (!user) throw new Error("يجب تسجيل الدخول أولًا");
    const data = await api<SupabaseJournalEntry>("/journal/entries", {
      method: "POST",
      body: JSON.stringify(entry),
    });
    setEntries((prev) => [data, ...prev]);
    return data;
  };

  const deleteEntry = async (id: string) => {
    if (!user) throw new Error("يجب تسجيل الدخول أولًا");
    await api(`/journal/entries/${id}`, { method: "DELETE" });
    setEntries((prev) => prev.filter((e) => e.id !== id));
  };

  const addLetter = async (letter: Omit<SupabaseBabyLetter, "id">) => {
    if (!user) throw new Error("يجب تسجيل الدخول أولًا");
    const data = await api<SupabaseBabyLetter>("/journal/letters", {
      method: "POST",
      body: JSON.stringify(letter),
    });
    setLetters((prev) => [data, ...prev]);
    return data;
  };

  const deleteLetter = async (id: string) => {
    if (!user) throw new Error("يجب تسجيل الدخول أولًا");
    await api(`/journal/letters/${id}`, { method: "DELETE" });
    setLetters((prev) => prev.filter((l) => l.id !== id));
  };

  return {
    entries,
    letters,
    loading,
    addEntry,
    deleteEntry,
    addLetter,
    deleteLetter,
    uploadFile,
    refetch: fetchAll,
  };
}
