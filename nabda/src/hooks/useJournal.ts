import { useState, useEffect, useCallback } from "react";
import { supabase } from "../lib/supabase";
import type { User } from "@supabase/supabase-js";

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
}

export function useJournal(user: User | null) {
  const [entries, setEntries] = useState<SupabaseJournalEntry[]>([]);
  const [letters, setLetters] = useState<SupabaseBabyLetter[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchAll = useCallback(async () => {
    if (!user) return;
    setLoading(true);
    try {
      const [{ data: e }, { data: l }] = await Promise.all([
        supabase
          .from("journal_entries")
          .select("*")
          .eq("user_id", user.id)
          .order("date", { ascending: false }),
        supabase
          .from("baby_letters")
          .select("*")
          .eq("user_id", user.id)
          .order("date", { ascending: false }),
      ]);
      if (e) setEntries(e as SupabaseJournalEntry[]);
      if (l) setLetters(l as SupabaseBabyLetter[]);
    } catch (error) {
      console.error("Error fetching journal data:", error);
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => { fetchAll(); }, [fetchAll]);

  const uploadFile = async (bucket: string, uri: string, fileName: string) => {
    if (!user) return null;
    try {
      const formData = new FormData();
      const fileData = {
        uri,
        name: fileName,
        type: uri.endsWith(".jpg") || uri.endsWith(".jpeg") ? "image/jpeg" : uri.endsWith(".png") ? "image/png" : "audio/m4a",
      };
      formData.append("file", fileData as any);

      // Note: In a real environment with direct supabase-js, we use supabase.storage.from().upload()
      // But react-native often requires blob or base64. 
      // For this implementation, we'll assume a standard upload flow.
      const fileExt = fileName.split(".").pop();
      const path = `${user.id}/${Date.now()}.${fileExt}`;

      const { data, error } = await supabase.storage.from(bucket).upload(path, (fileData as any), {
        cacheControl: "3600",
        upsert: false
      });

      if (error) throw error;
      const { data: { publicUrl } } = supabase.storage.from(bucket).getPublicUrl(path);
      return publicUrl;
    } catch (e) {
      console.error("Upload error:", e);
      return null;
    }
  };

  const addEntry = async (entry: Omit<SupabaseJournalEntry, "id">) => {
    if (!user) return;
    const { data, error } = await supabase
      .from("journal_entries")
      .insert({ ...entry, user_id: user.id })
      .select()
      .single();
    if (!error && data) setEntries((prev) => [data as SupabaseJournalEntry, ...prev]);
    return { data, error };
  };

  const deleteEntry = async (id: string) => {
    const { error } = await supabase.from("journal_entries").delete().eq("id", id);
    if (!error) setEntries((prev) => prev.filter((e) => e.id !== id));
  };

  const addLetter = async (letter: Omit<SupabaseBabyLetter, "id">) => {
    if (!user) return;
    const { data, error } = await supabase
      .from("baby_letters")
      .insert({ ...letter, user_id: user.id })
      .select()
      .single();
    if (!error && data) setLetters((prev) => [data as SupabaseBabyLetter, ...prev]);
    return { data, error };
  };

  const deleteLetter = async (id: string) => {
    const { error } = await supabase.from("baby_letters").delete().eq("id", id);
    if (!error) setLetters((prev) => prev.filter((l) => l.id !== id));
  };

  return { entries, letters, loading, addEntry, deleteEntry, addLetter, deleteLetter, uploadFile, refetch: fetchAll };
}
