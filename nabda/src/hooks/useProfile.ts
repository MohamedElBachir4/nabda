import { useState, useEffect, useCallback } from "react";
import { api } from "../lib/api";
import type { AuthUser } from "../types/auth";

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

// Shared across hook instances so a save in one screen updates the shell/dashboard instantly.
const profileListeners = new Set<(p: Profile | null) => void>();
let sharedProfile: Profile | null = null;
let sharedProfileUserId: string | null = null;

function publishProfile(p: Profile | null) {
  sharedProfile = p;
  profileListeners.forEach((l) => l(p));
}

export function useProfile(user: AuthUser | null) {
  const initial =
    user && sharedProfile && sharedProfileUserId === user.id ? sharedProfile : null;
  const [profile, setProfile] = useState<Profile | null>(initial);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const listener = (p: Profile | null) => setProfile(p);
    profileListeners.add(listener);
    return () => {
      profileListeners.delete(listener);
    };
  }, []);

  const fetchProfile = useCallback(async () => {
    if (!user) {
      sharedProfileUserId = null;
      publishProfile(null);
      return;
    }
    setLoading(true);
    try {
      const data = await api<Profile>("/profile");
      sharedProfileUserId = user.id;
      publishProfile(data);
    } catch (error: any) {
      if (error?.status !== 404) {
        console.error("Profile Fetch Error:", error);
      }
      sharedProfileUserId = user.id;
      publishProfile(null);
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    fetchProfile();
  }, [fetchProfile]);

  const updateProfile = async (fields: Partial<Omit<Profile, "id">>) => {
    if (!user) return;
    const data = await api<Profile>("/profile", {
      method: "PUT",
      body: JSON.stringify(fields),
    });
    sharedProfileUserId = user.id;
    publishProfile(data);
  };

  return { profile, loading, updateProfile, refetch: fetchProfile };
}
