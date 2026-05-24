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
        """Get user profile with RLS applied."""
        response = (
            self.client.table("user_profiles").select("*").eq("user_id", user_id).execute()
        )
        if not response.data:
            return None
        return cast("dict[str, Any]", response.data[0])

    def get_medical_records(self, user_id: str) -> list[dict[str, Any]]:
        """Get medical records for a user with RLS applied."""
        response = (
            self.client.table("medical_records").select("*").eq("user_id", user_id).execute()
        )
        return cast("list[dict[str, Any]]", response.data or [])

    def get_current_symptoms(self, user_id: str) -> list[str]:
        """Get current symptoms for a user."""
        response = self.client.table("symptoms").select("name").eq("user_id", user_id).execute()
        records = cast("list[dict[str, Any]]", response.data or [])
        return [str(record["name"]) for record in records]

    def update_profile(self, user_id: str, data: dict[str, Any]) -> bool:
        """Update user profile with RLS validation."""
        response = (
            self.client.table("user_profiles").update(data).eq("user_id", user_id).execute()
        )
        return bool(response.data)
