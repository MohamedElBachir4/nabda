import { useState, useEffect, useCallback } from "react";
import { api, getToken, setToken } from "../lib/api";
import type { AuthSession, AuthUser } from "../types/auth";

type SharedAuth = { token: string; user: AuthUser } | null;

// Module-level store so every useAuth() instance (navigator, shell, screens) stays in sync.
let sharedAuth: SharedAuth = null;
const listeners = new Set<(s: SharedAuth) => void>();

function publish(next: SharedAuth) {
  if (
    next &&
    sharedAuth &&
    sharedAuth.token === next.token &&
    sharedAuth.user.id === next.user.id
  ) {
    return;
  }
  sharedAuth = next;
  listeners.forEach((l) => l(next));
}

function toSession(s: SharedAuth): AuthSession | null {
  return s ? { access_token: s.token, user: s.user } : null;
}

export function useAuth() {
  const [session, setSession] = useState<AuthSession | null>(toSession(sharedAuth));
  const [user, setUser] = useState<AuthUser | null>(sharedAuth?.user ?? null);
  const [loading, setLoading] = useState(!sharedAuth);

  useEffect(() => {
    const listener = (s: SharedAuth) => {
      setSession(toSession(s));
      setUser(s?.user ?? null);
      setLoading(false);
    };
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  }, []);

  useEffect(() => {
    let cancelled = false;

    (async () => {
      try {
        if (sharedAuth) return;
        const token = await getToken();
        if (!token) return;
        const data = await api<{ user: AuthUser }>("/auth/me");
        if (cancelled) return;
        publish({ token, user: data.user });
      } catch (err: any) {
        console.warn("Auth restore failed:", err?.message || err);
        await setToken(null);
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  const signIn = useCallback(async (email: string, password: string) => {
    const data = await api<{ token: string; user: AuthUser }>("/auth/login", {
      method: "POST",
      auth: false,
      body: JSON.stringify({ email, password }),
    });
    await setToken(data.token);
    publish({ token: data.token, user: data.user });
    return data;
  }, []);

  const signUp = useCallback(async (email: string, password: string, name?: string) => {
    const data = await api<{ token: string; user: AuthUser }>("/auth/register", {
      method: "POST",
      auth: false,
      body: JSON.stringify({ email, password, name }),
    });
    await setToken(data.token);
    publish({ token: data.token, user: data.user });
    return data;
  }, []);

  const signOut = useCallback(async () => {
    await setToken(null);
    publish(null);
  }, []);

  const updateProfile = async (
    fields: Partial<{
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
    }>,
  ) => {
    if (!user) throw new Error("Not authenticated");
    await api("/profile", {
      method: "PUT",
      body: JSON.stringify(fields),
    });
  };

  return { session, user, loading, signIn, signUp, signOut, updateProfile };
}
