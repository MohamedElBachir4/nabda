import { useState, useEffect } from "react";
import { api } from "../lib/api";
import type { AuthUser } from "../types/auth";

export function useWellness(user: AuthUser | null) {
  const [favoriteNames, setFavoriteNames] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) fetchFavorites();
    else {
      setFavoriteNames([]);
      setLoading(false);
    }
  }, [user]);

  async function fetchFavorites() {
    try {
      setLoading(true);
      const data = await api<{ item_id: string }[]>("/wellness/favorites?item_type=name");
      setFavoriteNames((data || []).map((item) => item.item_id));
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
        await api(`/wellness/favorites?item_id=${encodeURIComponent(nameId)}&item_type=name`, {
          method: "DELETE",
        });
        setFavoriteNames((prev) => prev.filter((id) => id !== nameId));
      } else {
        await api("/wellness/favorites", {
          method: "POST",
          body: JSON.stringify({ item_id: nameId, item_type: "name" }),
        });
        setFavoriteNames((prev) => [...prev, nameId]);
      }
    } catch (e) {
      console.error("Error toggling favorite name:", e);
    }
  }

  return { favoriteNames, toggleFavoriteName, loading, refresh: fetchFavorites };
}
