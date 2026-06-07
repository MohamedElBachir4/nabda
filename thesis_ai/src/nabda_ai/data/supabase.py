"""Supabase client with Row-Level Security (RLS) support."""

from __future__ import annotations

from typing import Any, cast

from supabase import Client, create_client

from ..config import get_settings


class SupabaseClient:
    """Supabase client with RLS support for secure data access."""

    def __init__(self, url: str | None = None, key: str | None = None) -> None:
        """Initialize Supabase client.

        Args:
            url: Supabase project URL (defaults to settings).
            key: Supabase API key (defaults to settings).

        Raises:
            ValueError: If url or key are missing.
        """
        settings = get_settings()
        self.url = url or settings.database.supabase_url
        self.key = key or settings.database.supabase_key.get_secret_value()

        if not self.url or not self.key:
            raise ValueError("SUPABASE_URL and SUPABASE_KEY must be set")

        self.client: Client = create_client(self.url, self.key)

    def get_profile(self, user_id: str) -> dict[str, Any] | None:
        """Get user profile from the 'profiles' table with RLS applied."""
        response = None
        try:
            response = (
                self.client.table("profiles").select("*").eq("id", user_id).execute()
            )
        except Exception:
            pass

        if not response or not response.data:
            # Fallback to legacy user_profiles if needed
            try:
                response = (
                    self.client.table("user_profiles")
                    .select("*")
                    .eq("user_id", user_id)
                    .execute()
                )
            except Exception:
                pass
                
        if not response or not response.data:
            return None
        return cast("dict[str, Any]", response.data[0])

    def get_recent_cycles(self, user_id: str) -> list[dict[str, Any]]:
        """Get last 6 cycles from cycle_stats table ordered by start date."""
        try:
            response = (
                self.client.table("cycle_stats")
                .select("*")
                .eq("user_id", user_id)
                .order("cycle_start", desc=True)
                .limit(6)
                .execute()
            )
            return cast("list[dict[str, Any]]", response.data or [])
        except Exception:
            return []

    def get_mood_history(self, user_id: str) -> list[dict[str, Any]]:
        """Get last 30 mood entries from mood_entries table."""
        try:
            response = (
                self.client.table("mood_entries")
                .select("*")
                .eq("user_id", user_id)
                .order("date", desc=True)
                .limit(30)
                .execute()
            )
            return cast("list[dict[str, Any]]", response.data or [])
        except Exception:
            return []

    def get_symptom_history(self, user_id: str) -> list[dict[str, Any]]:
        """Get last 30 symptom entries from symptom_entries table."""
        try:
            response = (
                self.client.table("symptom_entries")
                .select("*")
                .eq("user_id", user_id)
                .order("date", desc=True)
                .limit(30)
                .execute()
            )
            return cast("list[dict[str, Any]]", response.data or [])
        except Exception:
            return []

    def get_active_pregnancy(self, user_id: str) -> dict[str, Any] | None:
        """Get active pregnancy from pregnancies table."""
        try:
            response = (
                self.client.table("pregnancies")
                .select("*")
                .eq("user_id", user_id)
                .eq("is_active", True)
                .limit(1)
                .execute()
            )
            if not response.data:
                return None
            return cast("dict[str, Any]", response.data[0])
        except Exception:
            return None

    def get_period_logs(self, user_id: str) -> list[dict[str, Any]]:
        """Get last 14 flow records from period_logs table."""
        try:
            response = (
                self.client.table("period_logs")
                .select("*")
                .eq("user_id", user_id)
                .order("date", desc=True)
                .limit(14)
                .execute()
            )
            return cast("list[dict[str, Any]]", response.data or [])
        except Exception:
            return []

    def get_medical_records(self, user_id: str) -> list[dict[str, Any]]:
        """Legacy helper for medical records."""
        try:
            response = (
                self.client.table("medical_records").select("*").eq("user_id", user_id).execute()
            )
            return cast("list[dict[str, Any]]", response.data or [])
        except Exception:
            return []

    def get_current_symptoms(self, user_id: str) -> list[str]:
        """Legacy helper for current symptoms."""
        try:
            response = self.client.table("symptoms").select("name").eq("user_id", user_id).execute()
            records = cast("list[dict[str, Any]]", response.data or [])
            return [str(record["name"]) for record in records]
        except Exception:
            return []

    def update_profile(self, user_id: str, data: dict[str, Any]) -> bool:
        """Update user profile with RLS validation."""
        try:
            response = (
                self.client.table("profiles").update(data).eq("id", user_id).execute()
            )
            return bool(response.data)
        except Exception:
            return False
