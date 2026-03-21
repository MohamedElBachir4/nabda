import { useState, useEffect } from "react";
import { supabase } from "../lib/supabase";
import type { Session, User } from "@supabase/supabase-js";

export function useAuth() {
  const [session, setSession] = useState<Session | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Get initial session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setUser(session?.user ?? null);
      setLoading(false);
    });

    // Listen for auth state changes
    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      setUser(session?.user ?? null);
    });

    return () => listener.subscription.unsubscribe();
  }, []);

  const signInWithGoogle = async () => {
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: window.location.origin, // For web
      },
    });
    if (error) throw error;
  };

  const signOut = async () => {
    await supabase.auth.signOut();
  };

  const updateProfile = async (fields: Partial<{
    name: string;
    lmp_date: string;
    edd: string;
    current_week: number;
    weight: number;
    height: number;
    medical_conditions: string[];
    is_first_pregnancy: boolean;
    previous_pregnancies: number;
    onboarding_completed: boolean;
  }>) => {
    if (!user) throw new Error("Not authenticated");
    const { error } = await supabase.from("user_profiles").upsert({ id: user.id, ...fields });
    if (error) throw error;
  };

  return { session, user, loading, signInWithGoogle, signOut, updateProfile };
}
