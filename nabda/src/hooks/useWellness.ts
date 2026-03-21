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
        .from("wellness_favorites")
        .select("item_id")
        .eq("user_id", user?.id)
        .eq("item_type", "name");

      if (error) throw error;
      setFavoriteNames((data || []).map((item: any) => item.item_id));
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
          .from("wellness_favorites")
          .delete()
          .eq("user_id", user.id)
          .eq("item_id", nameId)
          .eq("item_type", "name");
        if (error) throw error;
        setFavoriteNames((prev) => prev.filter((id) => id !== nameId));
      } else {
        const { error } = await supabase
          .from("wellness_favorites")
          .insert({ user_id: user.id, item_id: nameId, item_type: "name" });
        if (error) throw error;
        setFavoriteNames((prev) => [...prev, nameId]);
      }
    } catch (e) {
      console.error("Error toggling favorite name:", e);
    }
  }

  return { favoriteNames, toggleFavoriteName, loading, refresh: fetchFavorites };
}
