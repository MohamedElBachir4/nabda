import { useState, useEffect, useCallback } from "react";
import { supabase } from "../lib/supabase";
import type { User } from "@supabase/supabase-js";

export interface SupabaseJournalEntry {
  id: string;
  date: string;
  week: number;
  text: string;
  mood: "happy" | "sad" | "tired" | "anxious" | "loved" | null;
}

export interface SupabaseBabyLetter {
  id: string;
  date: string;
  week: number;
  message: string;
}

export function useJournal(user: User | null) {
  const [entries, setEntries] = useState<SupabaseJournalEntry[]>([]);
  const [letters, setLetters] = useState<SupabaseBabyLetter[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchAll = useCallback(async () => {
    if (!user) return;
    setLoading(true);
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
    setLoading(false);
  }, [user]);

  useEffect(() => { fetchAll(); }, [fetchAll]);

  const addEntry = async (entry: Omit<SupabaseJournalEntry, "id">) => {
    if (!user) return;
    const { data, error } = await supabase
      .from("journal_entries")
      .insert({ ...entry, user_id: user.id })
      .select()
      .single();
    if (!error && data) setEntries((prev) => [data as SupabaseJournalEntry, ...prev]);
  };

  const deleteEntry = async (id: string) => {
    await supabase.from("journal_entries").delete().eq("id", id);
    setEntries((prev) => prev.filter((e) => e.id !== id));
  };

  const addLetter = async (letter: Omit<SupabaseBabyLetter, "id">) => {
    if (!user) return;
    const { data, error } = await supabase
      .from("baby_letters")
      .insert({ ...letter, user_id: user.id })
      .select()
      .single();
    if (!error && data) setLetters((prev) => [data as SupabaseBabyLetter, ...prev]);
  };

  const deleteLetter = async (id: string) => {
    await supabase.from("baby_letters").delete().eq("id", id);
    setLetters((prev) => prev.filter((l) => l.id !== id));
  };

  return { entries, letters, loading, addEntry, deleteEntry, addLetter, deleteLetter, refetch: fetchAll };
}
