import { useState, useEffect } from "react";
import { supabase } from "../lib/supabase";
import { User } from "@supabase/supabase-js";

export function useWellness(user: User | null) {
  const [favoriteNames, setFavoriteNames] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      fetchFavorites();
    }
  }, [user]);

  async function fetchFavorites() {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from("favorite_names")
        .select("name_id")
        .eq("user_id", user?.id);

      if (error) throw error;
      setFavoriteNames((data || []).map((item: any) => item.name_id));
    } catch (e) {
      console.error("Error fetching favorite names:", e);
    } finally {
      setLoading(false);
    }
  }

  async function toggleFavoriteName(nameId: string) {
    if (!user) return;
    const isFav = favoriteNames.includes(nameId);
    try {
      if (isFav) {
        const { error } = await supabase
          .from("favorite_names")
          .delete()
          .eq("user_id", user.id)
          .eq("name_id", nameId);
        if (error) throw error;
        setFavoriteNames((prev) => prev.filter((id) => id !== nameId));
      } else {
        const { error } = await supabase
          .from("favorite_names")
          .insert({ user_id: user.id, name_id: nameId });
        if (error) throw error;
        setFavoriteNames((prev) => [...prev, nameId]);
      }
    } catch (e) {
      console.error("Error toggling favorite name:", e);
    }
  }

  return { favoriteNames, toggleFavoriteName, loading, refresh: fetchFavorites };
}
