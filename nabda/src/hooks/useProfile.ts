import { useState, useEffect, useCallback } from "react";
import { supabase } from "../lib/supabase";
import type { User } from "@supabase/supabase-js";

export interface Profile {
  id: string;
  name: string | null;
  lmp_date: string;
  edd: string;
  current_week: number;
  is_first_pregnancy: boolean;
  previous_pregnancies: number;
  weight: number | null;
  height: number | null;
  medical_conditions: string[];
  onboarding_completed: boolean;
}

export function useProfile(user: User | null) {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(false);

  const fetchProfile = useCallback(async () => {
    if (!user) {
      setProfile(null);
      return;
    }
    setLoading(true);
    const { data, error } = await supabase
      .from("user_profiles")
      .select("id, name, onboarding_completed, lmp_date, edd, current_week, is_first_pregnancy, previous_pregnancies, weight, height, medical_conditions")
      .eq("id", user.id)
      .single();
    if (error) {
      // PGRST116 means no row found — this is expected for new users!
      if (error.code !== "PGRST116") {
        console.error("Profile Fetch Error:", error);
      }
    } else if (data) {
      setProfile(data as Profile);
    }
    setLoading(false);
  }, [user]);

  useEffect(() => {
    fetchProfile();

    // Subscribe to profile changes
    if (user?.id) {
      const channel = supabase
        .channel(`profile:${user.id}`)
        .on(
          "postgres_changes",
          {
            event: "*",
            schema: "public",
            table: "user_profiles",
            filter: `id=eq.${user.id}`,
          },
          (payload) => setProfile(payload.new as Profile),
        )
        .subscribe();

      return () => {
        supabase.removeChannel(channel);
      };
    }
  }, [fetchProfile, user?.id]);

  const updateProfile = async (fields: Partial<Omit<Profile, "id">>) => {
    if (!user) return;
    const { data, error } = await supabase
      .from("user_profiles")
      .upsert({ id: user.id, ...fields })
      .select()
      .single();
    if (!error && data) setProfile(data as Profile);
  };

  return { profile, loading, updateProfile, refetch: fetchProfile };
}
