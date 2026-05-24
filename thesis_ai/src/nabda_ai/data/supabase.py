"""
Supabase Client
Secure database client with Row-Level Security (RLS) integration.
"""

from typing import Dict, List, Optional
from supabase import create_client, Client


class SupabaseClient:
    """Supabase client with RLS support for secure data access."""
    
    def __init__(
        self,
        url: Optional[str] = None,
        key: Optional[str] = None,
    ):
        """
        Initialize Supabase client.
        
        Args:
            url: Supabase project URL
            key: Supabase API key
        """
        from dotenv import load_dotenv
        load_dotenv()
        
        import os
        self.url = url or os.getenv("SUPABASE_URL")
        self.key = key or os.getenv("SUPABASE_KEY")
        
        if not self.url or not self.key:
            raise ValueError("SUPABASE_URL and SUPABASE_KEY must be set")
        
        self.client: Client = create_client(self.url, self.key)
    
    def get_profile(self, user_id: str) -> Optional[Dict]:
        """Get user profile with RLS applied."""
        response = self.client.table("user_profiles").select("*").eq("user_id", user_id).execute()
        return response.data[0] if response.data else None
    
    def get_medical_records(self, user_id: str) -> List[Dict]:
        """Get medical records for a user with RLS applied."""
        response = self.client.table("medical_records").select("*").eq("user_id", user_id).execute()
        return response.data
    
    def get_current_symptoms(self, user_id: str) -> List[str]:
        """Get current symptoms for a user."""
        response = self.client.table("symptoms").select("name").eq("user_id", user_id).execute()
        return [record["name"] for record in response.data]
    
    def update_profile(self, user_id: str, data: Dict) -> bool:
        """Update user profile with RLS validation."""
        response = self.client.table("user_profiles").update(data).eq("user_id", user_id).execute()
        return len(response.data) > 0
