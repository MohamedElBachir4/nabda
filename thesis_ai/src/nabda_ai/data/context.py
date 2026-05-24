"""
Context Aggregator
Aggregates user context from profile data and medical records for context injection.
"""

from typing import Dict, Optional
from .supabase import SupabaseClient


class ContextAggregator:
    """Aggregates user context for personalized health informatics."""
    
    def __init__(self, supabase_client: Optional[SupabaseClient] = None):
        self.supabase = supabase_client or SupabaseClient()
    
    def get_user_context(self, user_id: str) -> Dict:
        """
        Retrieve and aggregate user context.
        
        Args:
            user_id: User identifier
            
        Returns:
            Dictionary with user profile and health data
        """
        context = {}
        
        # Get user profile
        profile = self.supabase.get_profile(user_id)
        if profile:
            context.update({
                "current_week": profile.get("current_week"),
                "edd": profile.get("edd"),
                "lmp_date": profile.get("lmp_date"),
                "name": profile.get("name"),
            })
        
        # Get medical records
        medical_records = self.supabase.get_medical_records(user_id)
        if medical_records:
            context["medical_history"] = medical_records
        
        # Get current symptoms
        symptoms = self.supabase.get_current_symptoms(user_id)
        if symptoms:
            context["symptoms"] = symptoms
        
        return context
    
    def get_pregnancy_context(self, user_id: str) -> Dict:
        """
        Get pregnancy-specific context for week-based recommendations.
        
        Args:
            user_id: User identifier
            
        Returns:
            Dictionary with pregnancy week and related data
        """
        context = self.get_user_context(user_id)
        current_week = context.get("current_week", 1)
        
        # Add week-specific data
        from ..data.pregnancy_data import get_week_data
        week_data = get_week_data(current_week)
        
        context.update({
            "week_data": week_data,
            "trimester": self._get_trimester(current_week),
        })
        
        return context
    
    def _get_trimester(self, week: int) -> str:
        """Determine trimester based on pregnancy week."""
        if week <= 13:
            return "first"
        elif week <= 26:
            return "second"
        else:
            return "third"
