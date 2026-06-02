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
            Dictionary with user profile and health data matching the thesis structure.
        """
        context = {
            "profile": None,
            "recentCycles": [],
            "moodHistory": [],
            "symptomHistory": [],
            "pregnancyStatus": None,
            "periodLogs": []
        }
        
        # 1. Profile
        prof = self.supabase.get_profile(user_id)
        if prof:
            context["profile"] = {
                "name": prof.get("full_name") or prof.get("name"),
                "avgCycleLength": prof.get("avg_cycle_length"),
                "avgPeriodLength": prof.get("avg_period_length")
            }
            # For backward compatibility with legacy keys
            context.update({
                "name": prof.get("full_name") or prof.get("name"),
                "avg_cycle_length": prof.get("avg_cycle_length"),
                "avg_period_length": prof.get("avg_period_length")
            })
            if "current_week" in prof:
                context["current_week"] = prof["current_week"]
            if "edd" in prof:
                context["edd"] = prof["edd"]
            if "lmp_date" in prof:
                context["lmp_date"] = prof["lmp_date"]
            
        # 2. Recent Cycles
        cycles = self.supabase.get_recent_cycles(user_id)
        for c in cycles:
            context["recentCycles"].append({
                "startDate": c.get("cycle_start"),
                "endDate": c.get("cycle_end"),
                "length": c.get("cycle_length")
            })
            
        # 3. Mood History
        moods = self.supabase.get_mood_history(user_id)
        for m in moods:
            context["moodHistory"].append({
                "date": m.get("date"),
                "type": m.get("mood_type"),
                "intensity": m.get("intensity")
            })
            
        # 4. Symptom History
        symptoms = self.supabase.get_symptom_history(user_id)
        for s in symptoms:
            context["symptomHistory"].append({
                "date": s.get("date"),
                "type": s.get("symptom_type"),
                "severity": s.get("severity")
            })
            
        # 5. Pregnancy Status
        preg = self.supabase.get_active_pregnancy(user_id)
        if preg:
            week = preg.get("current_week", 1)
            context["pregnancyStatus"] = {
                "isActive": preg.get("is_active", True),
                "dueDate": preg.get("due_date"),
                "currentWeek": week,
                "trimester": self._get_trimester(week)
            }
            # Also keep flat fields for backward compatibility
            context.update({
                "current_week": week,
                "edd": preg.get("due_date"),
            })
            
        # 6. Period Logs
        logs = self.supabase.get_period_logs(user_id)
        for l in logs:
            context["periodLogs"].append({
                "date": l.get("date"),
                "flowIntensity": l.get("flow_intensity")
            })
            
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
        
        current_week = 1
        preg = context.get("pregnancyStatus")
        if preg:
            current_week = preg.get("currentWeek", 1)
        elif "current_week" in context:
            current_week = context["current_week"]
            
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
            return "First"
        elif week <= 26:
            return "Second"
        else:
            return "Third"
